import { useQuery } from "@tanstack/react-query";
import { useState, useEffect } from "react";
import { Menu, Activity, Layers, Loader2, Search, Database, HardDrive, GitBranch, Sun, Moon } from "lucide-react";

import { Button } from "./components/ui/button";
import { Sheet, SheetContent, SheetHeader, SheetTitle } from "./components/ui/sheet";

import FlowCanvas from "./components/graph/FlowCanvas";
import { useAppStore } from "./store/useAppStore";

export default function App() {
  const { selectedAppId, isMobilePanelOpen, setSelectedAppId, setIsMobilePanelOpen } = useAppStore();

  const [isDarkMode, setIsDarkMode] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [showSuggestions, setShowSuggestions] = useState(false);
  
  useEffect(() => {
    const root = window.document.documentElement;
    if (isDarkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
  }, [isDarkMode]);

  const searchSuggestions = [
    "supertokens-java",
    "supertokens-golang",
    "supertokens-ruby",
    "supertokens-go",
    "supertokens-python"
  ];

  const filteredSuggestions = searchSuggestions.filter(item => 
    item.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const { data: apps = [] } = useQuery<Array<{ id: string; name: string }>>({
    queryKey: ['apps'],
    queryFn: () => fetch('/api/apps').then(res => res.json())
  });

  const { data: graphData, isLoading: loadingGraph } = useQuery({
    queryKey: ['graph', selectedAppId],
    queryFn: () => fetch(`/api/apps/${selectedAppId}/graph`).then(res => res.json()),
    enabled: !!selectedAppId
  });

  return (
    <div className="flex h-screen w-screen flex-col overflow-hidden bg-zinc-100 dark:bg-zinc-900 text-zinc-900 dark:text-zinc-100 antialiased font-sans transition-colors duration-200">
      
      {/* HEADER TOP STRIP */}
      <header className="flex h-14 items-center justify-between border-b border-zinc-200 dark:border-zinc-800 px-4 bg-white dark:bg-zinc-950 z-30">
        <div className="flex items-center gap-2">
          <Activity className="h-5 w-5 text-cyan-500 dark:text-cyan-400 animate-pulse" />
          <span className="font-bold text-sm tracking-wider uppercase text-zinc-800 dark:text-zinc-200">Ainyx Architecture Studio</span>
        </div>
        
        <div className="flex items-center gap-3">
          {apps.map((app) => (
            <Button 
              key={app.id} 
              variant={selectedAppId === app.id ? "default" : "outline"} 
              size="sm"
              className={selectedAppId === app.id ? "bg-cyan-600 text-white border-cyan-600 text-xs h-8" : "border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900 text-xs h-8"}
              onClick={() => setSelectedAppId(app.id)}
            >
              {app.name}
            </Button>
          ))}

          <Button
            variant="outline"
            size="icon"
            className="h-8 w-8 border-zinc-200 dark:border-zinc-800 text-zinc-500 dark:text-zinc-400 hover:bg-zinc-100 dark:hover:bg-zinc-900"
            onClick={() => setIsDarkMode(!isDarkMode)}
            title={isDarkMode ? "Switch to Light Mode" : "Switch to Dark Mode"}
          >
            {isDarkMode ? (
              <Sun className="h-4 w-4 text-amber-400 transition-all" />
            ) : (
              <Moon className="h-4 w-4 text-indigo-500 transition-all" />
            )}
          </Button>

          <Button variant="ghost" size="icon" className="md:hidden border border-zinc-200 dark:border-zinc-800" onClick={() => setIsMobilePanelOpen(true)}>
            <Menu className="h-4 w-4" />
          </Button>
        </div>
      </header>

      {/* CORE FRAME CONTAINER */}
      <div className="flex flex-1 overflow-hidden relative">
        <main className="relative flex-1 overflow-hidden">
          
          {/* FLOATING SEARCH BAR */}
          <div className="absolute top-4 left-1/2 -translate-x-1/2 w-[340px] z-20">
            <div className="relative flex items-center bg-white/90 dark:bg-zinc-950/90 backdrop-blur border border-zinc-200 dark:border-zinc-800 rounded-lg shadow-2xl px-2.5 py-1.5">
              <Search className="h-4 w-4 text-zinc-400 dark:text-zinc-500 mr-2" />
              <input 
                type="text" 
                placeholder="Search deployment context..." 
                value={searchQuery}
                onChange={(e) => { setSearchQuery(e.target.value); setShowSuggestions(true); }}
                onFocus={() => setShowSuggestions(true)}
                onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                className="w-full bg-transparent text-xs text-zinc-800 dark:text-zinc-200 outline-none placeholder-zinc-400 dark:placeholder-zinc-600"
              />
            </div>
            
            {showSuggestions && filteredSuggestions.length > 0 && (
              <div className="absolute top-11 left-0 w-full bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 rounded-lg shadow-2xl overflow-hidden py-1 z-50">
                {filteredSuggestions.map((suggestion) => (
                  <div 
                    key={suggestion}
                    onClick={() => { setSearchQuery(suggestion); setShowSuggestions(false); }}
                    className="px-3 py-2 text-[11px] text-zinc-600 dark:text-zinc-400 hover:bg-zinc-50 dark:hover:bg-zinc-900 hover:text-cyan-600 dark:hover:text-cyan-400 cursor-pointer transition-colors"
                  >
                    {suggestion}
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* FLOATING VERTICAL MENU STACK */}
          <div className="absolute top-16 left-4 z-20 flex flex-col gap-2 bg-white/85 dark:bg-zinc-950/85 backdrop-blur border border-zinc-200 dark:border-zinc-800/80 p-2 rounded-sm shadow-2xl">
            <div className="p-2 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-blue-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"><Database className="h-4 w-4" /></div>
            <div className="p-2 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-neutral-200 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"><GitBranch className="h-4 w-4" /></div>
            <div className="p-2 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-emerald-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"><Layers className="h-4 w-4" /></div>
            <div className="p-2 rounded-lg bg-zinc-50 dark:bg-zinc-900 border border-zinc-200 dark:border-zinc-800 text-red-500 hover:bg-zinc-100 dark:hover:bg-zinc-800 cursor-pointer"><HardDrive className="h-4 w-4" /></div>
          </div>

          {/* CANVAS ENGINE */}
          {loadingGraph ? (
            <div className="absolute inset-0 flex items-center justify-center bg-zinc-100/60 dark:bg-zinc-900/60 z-10">
              <Loader2 className="h-6 w-6 animate-spin text-cyan-500" />
            </div>
          ) : graphData ? (
            (() => {
              const combinedNodes = [
                ...graphData.nodes,
                {
                  id: "node-github-pipeline",
                  type: "cloudNode",
                  position: { x: 400, y: 500 }, // Balanced vertical separation placement coordinates
                  data: {
                    name: "GitHub Sync Pipeline",
                    icon: "github",
                    cpu: 14,
                    memory: 42,
                    disk: 8,
                    region: "global-edge",
                    price: "0.002",
                    value: 85.0,
                    statusType: "success",
                    statusText: "Sync Complete",
                    vendor: "GitHub"
                  }
                }
              ];
              return <FlowCanvas initialNodes={combinedNodes} initialEdges={graphData.edges} />;
            })()
          ) : null}
        </main>
      </div>

      {/* MOBILE CONTAINER PANEL */}
      <Sheet open={isMobilePanelOpen} onOpenChange={setIsMobilePanelOpen}>
        <SheetContent side="right" className="w-80 bg-white dark:bg-zinc-950 border-zinc-200 dark:border-zinc-800 text-zinc-800 dark:text-zinc-200 p-4">
          <SheetHeader><SheetTitle className="text-zinc-700 dark:text-zinc-300 text-sm">Components Stack</SheetTitle></SheetHeader>
          <div className="space-y-4 mt-6">
            <p className="text-xs text-zinc-400 dark:text-zinc-500">Workspace status indicator sidebar.</p>
          </div>
        </SheetContent>
      </Sheet>

    </div>
  );
}