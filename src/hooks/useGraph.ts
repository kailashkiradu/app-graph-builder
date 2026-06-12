import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import { fetchGraph, updateNodeDataInMock, addNodeToMock, removeNodeFromMock } from '../api/mockApi';
import { useAppStore } from '../store/useAppStore';
import type { CustomNodeData, GraphNode } from '../types/graph';

export const useGraph = () => {
  const selectedAppId = useAppStore((state) => state.selectedAppId);
  const isErrorSimulated = useAppStore((state) => state.isErrorSimulated);
  const queryClient = useQueryClient();

  const query = useQuery({
    queryKey: ['graph', selectedAppId, isErrorSimulated],
    queryFn: () => fetchGraph(selectedAppId),
    enabled: !!selectedAppId,
    retry: false,
    staleTime: 60 * 1000,
  });

  const updateNodeMutation = useMutation({
    mutationFn: async ({ nodeId, data }: { nodeId: string; data: Partial<CustomNodeData> }) => {
      return updateNodeDataInMock(selectedAppId, nodeId, data);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['graph', selectedAppId] });
    },
  });

  const addNodeMutation = useMutation({
    mutationFn: async (newNode: GraphNode) => {
      addNodeToMock(selectedAppId, newNode);
      return newNode;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['graph', selectedAppId] });
    },
  });

  const removeNodeMutation = useMutation({
    mutationFn: async (nodeId: string) => {
      removeNodeFromMock(selectedAppId, nodeId);
      return nodeId;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['graph', selectedAppId] });
    },
  });

  return {
    ...query,
    updateNode: updateNodeMutation.mutate,
    addNode: addNodeMutation.mutate,
    removeNode: removeNodeMutation.mutate,
  };
};
