import { QueryClient, QueryClientProvider } from '@tanstack/react-query';
import { CanvasPage } from './pages/CanvasPage';
import './App.css';

// Initialize the TanStack Query Client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      refetchOnWindowFocus: false, // Prevent query refetch on window switching
      staleTime: 60 * 1000, // Cache results for 1 minute
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <CanvasPage />
    </QueryClientProvider>
  );
}

export default App;
