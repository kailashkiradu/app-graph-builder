import React, { useEffect, useMemo } from 'react';
import {
  ReactFlow,
  Background,
  Controls,
  BackgroundVariant,
  useNodesState,
  useEdgesState,
  useReactFlow,
} from '@xyflow/react';
import type { OnNodesChange, OnEdgesChange, Node, Edge } from '@xyflow/react';
import '@xyflow/react/dist/style.css';

import { useGraph } from '../../hooks/useGraph';
import { useAppStore } from '../../store/useAppStore';
import { CustomNode } from './CustomNode';
import { updateNodeDataInMock } from '../../api/mockApi';
import type { CustomNodeData } from '../../types/graph';

export const GraphCanvas: React.FC = () => {
  const selectedAppId = useAppStore((state) => state.selectedAppId);
  const selectedNodeId = useAppStore((state) => state.selectedNodeId);
  const setSelectedNodeId = useAppStore((state) => state.setSelectedNodeId);
  
  const { data: graphData, removeNode } = useGraph();
  const { fitView } = useReactFlow();

  const [nodes, setNodes, onNodesChange] = useNodesState<Node<CustomNodeData>>([]);
  const [edges, setEdges, onEdgesChange] = useEdgesState<Edge>([]);

  // Register custom node types
  const nodeTypes = useMemo(() => ({
    serviceNode: CustomNode,
    dbNode: CustomNode,
  }), []);

  // Sync React Query data to ReactFlow local states
  useEffect(() => {
    if (graphData) {
      setNodes(graphData.nodes);
      setEdges(graphData.edges);
      
      // Auto-fit view on initial graph load
      setTimeout(() => {
        fitView({ padding: 0.2, duration: 400 });
      }, 50);
    }
  }, [graphData, setNodes, setEdges, fitView]);

  // Sync position changes back to the in-memory mock database on drag stop
  const handleNodeDragStop = (_event: MouseEvent | TouchEvent, node: Node<CustomNodeData>) => {
    // Update local position in the mock db directly so it doesn't jump on queries refetches
    updateNodeDataInMock(selectedAppId, node.id, {});
    const graphNode = graphData?.nodes.find((n) => n.id === node.id);
    if (graphNode) {
      graphNode.position = node.position;
    }
  };

  // Sync ReactFlow local node deletions back to mock API
  const handleNodesDelete = (nodesToDelete: Node<CustomNodeData>[]) => {
    nodesToDelete.forEach((node) => {
      removeNode(node.id);
      if (selectedNodeId === node.id) {
        setSelectedNodeId(null);
      }
    });
  };

  const handlePaneClick = () => {
    setSelectedNodeId(null);
  };

  return (
    <div className="w-full h-full bg-zinc-950 flex-1 relative">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange as OnNodesChange}
        onEdgesChange={onEdgesChange as OnEdgesChange}
        nodeTypes={nodeTypes}
        onNodeDragStop={handleNodeDragStop}
        onNodesDelete={handleNodesDelete}
        onPaneClick={handlePaneClick}
        fitView
        className="text-white"
        minZoom={0.2}
        maxZoom={1.5}
      >
        <Background
          color="#18181b"
          variant={BackgroundVariant.Dots}
          gap={18}
          size={1.5}
          className="opacity-60"
        />
        <Controls className="bg-zinc-900 border border-zinc-800 text-zinc-100 fill-zinc-100 [&_button]:border-zinc-800 hover:[&_button]:bg-zinc-800" />
      </ReactFlow>
    </div>
  );
};
