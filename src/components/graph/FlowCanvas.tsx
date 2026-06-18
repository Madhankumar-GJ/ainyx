import { useEffect, useMemo, useCallback } from 'react';
import { 
  ReactFlow, 
  Background, 
  BackgroundVariant, 
  Controls, 
  useNodesState, 
  useEdgesState,
  addEdge,
  type Node, 
  type Edge,
  type Connection
} from '@xyflow/react'; 
import '@xyflow/react/dist/style.css'; 

import { useAppStore } from '../../store/useAppStore';
import CloudNode from './CloudNode'; 

interface FlowCanvasProps {
  initialNodes: Node[];
  initialEdges: Edge[];
}

export default function FlowCanvas({ initialNodes, initialEdges }: FlowCanvasProps) {
  const [nodes, setNodes, onNodesChange] = useNodesState<Node>(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>(initialEdges);
  const setSelectedNodeId = useAppStore((state) => state.setSelectedNodeId);

  const nodeTypes = useMemo(() => ({
    cloudNode: CloudNode
  }), []);

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge({ 
      ...params, 
      animated: true, 
      style: { stroke: '#06b6d4', strokeWidth: 2 } 
    }, eds)),
    [setEdges]
  );

  useEffect(() => {
    setNodes(initialNodes);
    setEdges(initialEdges);
  }, [initialNodes, initialEdges, setNodes, setEdges]);

  return (
    <div className="h-full w-full relative bg-zinc-50 dark:bg-zinc-900 transition-colors duration-200">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        nodeTypes={nodeTypes} 
        onNodeClick={(_, node) => setSelectedNodeId(node.id)}
        onPaneClick={() => setSelectedNodeId(null)}
        fitView
        deleteKeyCode={["Backspace", "Delete"]}
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} />
        <Controls className="bg-white dark:bg-zinc-950 border border-zinc-200 dark:border-zinc-800 text-zinc-600 dark:text-zinc-400 rounded shadow-md" />
      </ReactFlow>
    </div>
  );
}