import { useQuery } from '@tanstack/react-query';
import { fetchApps } from '../api/mockApi';
import { useAppStore } from '../store/useAppStore';

export const useApps = () => {
  const isErrorSimulated = useAppStore((state) => state.isErrorSimulated);

  return useQuery({
    queryKey: ['apps', isErrorSimulated],
    queryFn: fetchApps,
    retry: false, // Disable retries to make debugging and testing error states faster
    staleTime: 60 * 1000, // Cache results for 1 minute
  });
};
