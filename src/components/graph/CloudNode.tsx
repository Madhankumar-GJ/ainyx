import { Handle, Position, type NodeProps } from '@xyflow/react';
import { Settings, Database, Layers, HardDrive, Cpu, CheckCircle2, AlertTriangle, GitBranch, Globe } from 'lucide-react';
import { useState, useEffect } from 'react';
import { Input } from '../ui/input';

interface CustomCloudNodeData {
  name: string;
  icon: string;
  cpu: number;
  memory: number;
  disk: number;
  region: string;
  price: string;
  value: number;
  statusType?: 'success' | 'warning';
  statusText?: string;
  vendor?: 'AWS' | 'GitHub';
}

type CloudNodeProps = NodeProps & {
  data: CustomCloudNodeData;
};

export default function CloudNode({ data }: CloudNodeProps) {
  const [val, setVal] = useState<number>(data.value || 50);
  const [isDark, setIsDark] = useState(true);

  // Monitors your theme status continuously to balance text colors on the fly
  useEffect(() => {
    const checkTheme = () => {
      const hasDark = window.document.documentElement.classList.contains('dark');
      setIsDark(hasDark);
    };
    checkTheme();
    
    const observer = new MutationObserver(checkTheme);
    observer.observe(window.document.documentElement, { attributes: true, attributeFilter: ['class'] });
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    setVal(data.value);
  }, [data.value]);

  const handleUpdate = (newVal: number) => {
    const bounded = Math.max(0, Math.min(100, Number(newVal) || 0));
    setVal(bounded);
    data.value = bounded;
  };

  // Color-balanced icons based on light vs dark active mode settings
  const renderIcon = () => {
    const baseClass = "h-4 w-4";
    const iconColor = isDark ? '#ffffff' : '#09090b';
    switch (data.icon?.toLowerCase() || data.name.toLowerCase()) {
      case 'database': return <Database className={baseClass} style={{ color: iconColor }} />;
      case 'github': return <GitBranch className={baseClass} style={{ color: iconColor }} />;
      case 'mongodb': return <Layers className={baseClass} style={{ color: iconColor }} />;
      case 'redis': return <HardDrive className={baseClass} style={{ color: iconColor }} />;
      default: return <Database className={baseClass} style={{ color: iconColor }} />;
    }
  };

  // Theme variable bindings
  const nodeBg = isDark ? '#09090b' : '#f4f4f5'; 
  const nodeBorder = isDark ? '#27272a' : '#d4d4d8';
  const elementBoxBg = isDark ? '#1c1c1e' : '#e4e4e7';
  const elementBoxBorder = isDark ? '#2c2c2e' : '#d4d4d8';
  const textPrimary = isDark ? '#ffffff' : '#09090b';
  const textSecondary = isDark ? '#a1a1aa' : '#52525b';

  return (
    <div 
      className="w-[360px] rounded-2xl border shadow-2xl font-sans text-left transition-all select-none flex flex-col"
      style={{ 
        backgroundColor: nodeBg, 
        borderColor: nodeBorder, 
        color: textPrimary,
        padding: '24px', // Force precise 24px padding on all 4 sides
        gap: '20px'      // Clean element layout separation margins
      }}
    >
      <Handle 
        type="target" 
        position={Position.Left} 
        style={{ backgroundColor: '#71717a', width: '10px', height: '10px', border: `2px solid ${nodeBg}` }} 
      />
      
      {/* SECTION 1 & 2: HEADER LAYOUT */}
      <div className="flex items-center justify-between pb-3.5 border-b" style={{ borderColor: isDark ? '#18181b' : '#e4e4e7' }}>
        <div className="flex items-center gap-3">
          {/* Squircle logo wrapper box component */}
          <div 
            className="p-4 rounded-xl border flex items-center justify-center shadow-inner"
            style={{ backgroundColor: elementBoxBg, borderColor: elementBoxBorder }}
          >
            {renderIcon()}
          </div>
          <span className="text-xs font-bold tracking-tight" style={{ color: textPrimary }}>{data.name}</span>
        </div>
        
        <div className="flex items-center gap-2.5">
          {/* Green pricing badge with text and custom border transparency matrix scales */}
          <span 
            className="font-mono text-[10px] font-bold px-2 py-2 rounded-md shadow-sm"
            style={{ 
              color: isDark ? '#34d399' : '#059669', 
              backgroundColor: isDark ? 'rgba(6, 78, 59, 0.4)' : 'rgba(209, 250, 229, 0.8)', 
              border: isDark ? '1px solid rgba(52, 211, 153, 0.4)' : '1px solid rgba(5, 150, 105, 0.4)' 
            }}
          >
              ${data.price}/hr  
          </span>
          {/* Squircle settings configuration option box */}
          <div 
            className="p-8 rounded-md border cursor-pointer transition-colors"
            style={{ backgroundColor: elementBoxBg, borderColor: elementBoxBorder, color: textSecondary }}
          >
            <Settings className="h-4 w-4" />
          </div>
        </div>
      </div>

      {/* SECTION 3: SYSTEM RESOURCE MATRIX (4 Columns with gray backgrounds) */}
      <div className="flex flex-col gap-2.5">
        <div className="grid grid-cols-4 gap-2 text-center font-mono text-[10px] font-black">
          <div style={{ color: textPrimary }}>{data.cpu}%</div>
          <div style={{ color: textPrimary }}>{data.memory}%</div>
          <div style={{ color: textPrimary }}>{data.disk}%</div>
          <div className="overflow-hidden text-ellipsis whitespace-nowrap" style={{ color: textSecondary }}>{data.region}</div>
        </div>

        <div className="grid grid-cols-4 gap-2">
          <div className="flex flex-col items-center justify-center border rounded-md p-3 shadow-sm" style={{ backgroundColor: 'white', borderColor: elementBoxBorder }}>
            <Cpu className="h-3.5 w-3.5 mb-1.5" style={{ color: 'black' }} />
            <span className="text-[9px] font-bold tracking-tight uppercase" style={{ color: 'black' }}>CPU</span>
          </div>
          <div className="flex flex-col items-center justify-center border rounded-md p-3 shadow-sm" style={{ backgroundColor: elementBoxBg, borderColor: elementBoxBorder }}>
            <Layers className="h-3.5 w-3.5 mb-1.5" style={{ color: textPrimary }} />
            <span className="text-[9px] font-bold tracking-tight uppercase" style={{ color: textPrimary }}>RAM</span>
          </div>
          <div className="flex flex-col items-center justify-center border rounded-md p-3 shadow-sm" style={{ backgroundColor: elementBoxBg, borderColor: elementBoxBorder }}>
            <HardDrive className="h-3.5 w-3.5 mb-1.5" style={{ color: textPrimary }} />
            <span className="text-[9px] font-bold tracking-tight uppercase" style={{ color: textPrimary }}>DISK</span>
          </div>
          <div className="flex flex-col items-center justify-center border rounded-md p-3 shadow-sm" style={{ backgroundColor: elementBoxBg, borderColor: elementBoxBorder }}>
            <Globe className="h-3.5 w-3.5 mb-1.5" style={{ color: textPrimary }} />
            <span className="text-[9px] font-bold tracking-tight uppercase" style={{ color: textPrimary }}>ZONE</span>
          </div>
        </div>
      </div>

      {/* SECTION 4: ALLOCATION CONTROLLER (Blue to Green to Red Slider) */}
      <div className="flex flex-col gap-2.5 pt-1">
        <div className="flex items-center justify-between px-0.5">
          <span className="text-[9px] uppercase font-bold tracking-widest" style={{ color: textSecondary }}>Utilization Stream</span>
          <span className="text-[10px] font-mono font-bold" style={{ color: isDark ? '#22d3ee' : '#0891b2' }}>{val.toFixed(1)}%</span>
        </div>
        <div className="flex items-center gap-4">
          <div className="flex-1 relative flex items-center h-6">
            {/* Tricolor background track container layout */}
            <div 
              className="absolute left-0 right-0 h-2 rounded-full pointer-events-none shadow-inner" 
              style={{ background: 'linear-gradient(to right, #3b82f6 0%, #10b981 50%, #ef4444 100%)' }}
            />
            {/* Inline system styles injected on the input tag range selectors to prevent disappearing acts */}
            <input 
              type="range"
              min="0"
              max="100"
              step="0.1"
              value={val}
              onChange={(e) => handleUpdate(Number(e.target.value))}
              className="w-full h-2 appearance-none bg-transparent cursor-pointer relative z-10 outline-none"
              style={{
                WebkitAppearance: 'none',
                background: 'transparent'
              }}
            />
            {/* Scoped CSS Rule Injection block to force browser template rendering parameters */}
            <style>{`
              input[type="range"]::-webkit-slider-thumb {
                -webkit-appearance: none;
                appearance: none;
                width: 16px;
                height: 16px;
                border-radius: 50%;
                background: #ffffff !important;
                border: 2px solid #09090b !important;
                box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.3);
                cursor: pointer;
              }
              input[type="range"]::-moz-range-thumb {
                width: 16px;
                height: 16px;
                border-radius: 50%;
                background: #ffffff !important;
                border: 2px solid #09090b !important;
                box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.3);
                cursor: pointer;
              }
            `}</style>
          </div>
          {/* Decimal Input Box component configuration */}
          <Input 
            type="number" 
            step="0.1"
            value={val} 
            onChange={(e) => handleUpdate(Number(e.target.value))} 
            className="w-16 h-8 text-center text-[10px] px-1 font-bold font-mono rounded-lg focus-visible:ring-1 focus-visible:ring-cyan-500" 
            style={{ backgroundColor: elementBoxBg, borderColor: elementBoxBorder, color: textPrimary }}
          />
        </div>
      </div>

      {/* SECTION 5: FOOTER FLAG DATA STATUS (Success Green Tick vs Error Triangle Alert Indicators) */}
      <div className="flex items-center justify-between border-t pt-3.5 text-[10px]" style={{ borderColor: isDark ? '#18181b' : '#e4e4e7' }}>
        <div className="flex items-center gap-1.5">
          {data.statusType === 'warning' ? (
            <span className="flex items-center gap-1.5 font-bold tracking-tight" style={{ color: isDark ? '#f87171' : '#dc2626' }}>
              <AlertTriangle className="h-3.5 w-3.5" style={{ color: isDark ? '#ef4444' : '#dc2626' }} /> 
              {data.statusText || "Critical Error"}
            </span>
          ) : (
            <span className="flex items-center gap-1.5 font-bold tracking-tight" style={{ color: isDark ? '#34d399' : '#16a34a' }}>
              <CheckCircle2 className="h-3.5 w-3.5" style={{ color: isDark ? '#10b981' : '#16a34a' }} /> 
              {data.statusText || "Success"}
            </span>
          )}
        </div>
        
        {/* Vendor tag marker layout frame */}
        <div 
          className="flex items-center font-black tracking-tighter text-[9px] uppercase px-2.5 py-1 rounded-md border"
          style={{ 
            backgroundColor: elementBoxBg, 
            borderColor: elementBoxBorder, 
            color: textSecondary,
            padding:8, 
          }}
        >
          {data.vendor || 'AWS'}
        </div>
      </div>

      <Handle 
        type="source" 
        position={Position.Right} 
        style={{ backgroundColor: '#71717a', width: '10px', height: '10px', border: `2px solid ${nodeBg}` }} 
      />
    </div>
  );
}