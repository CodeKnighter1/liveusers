import { Dashboard } from './pages/Dashboard';
import { ErrorBoundary } from '@/components/states/ErrorBoundary';

function App() {
  return (
    <ErrorBoundary>
      <Dashboard />
    </ErrorBoundary>
  );
}

export default App;