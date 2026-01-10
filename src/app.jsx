import { useState } from 'preact/hooks';
import { isAuthenticated } from './auth';
import { Login } from './pages/Login';
import { Dashboard } from './pages/Dashboard';
import { Comparisons } from './pages/Comparisons';
import { ComparisonDetail } from './pages/ComparisonDetail';
import { Layout } from './components/Layout';
import './index.css';

export function App() {
  const [authenticated, setAuthenticated] = useState(isAuthenticated.value);
  const [currentPage, setCurrentPage] = useState('dashboard');
  const [selectedComparisonId, setSelectedComparisonId] = useState(null);

  const handleLogin = () => {
    setAuthenticated(true);
  };

  const handleLogout = () => {
    setAuthenticated(false);
    setCurrentPage('dashboard');
    setSelectedComparisonId(null);
  };

  const handleNavigate = (page) => {
    setCurrentPage(page);
    setSelectedComparisonId(null);
  };

  const handleSelectComparison = (comparisonId) => {
    setSelectedComparisonId(comparisonId);
    setCurrentPage('detail');
  };

  const handleBackToComparisons = () => {
    setSelectedComparisonId(null);
    setCurrentPage('comparisons');
  };

  if (!authenticated) {
    return <Login onLogin={handleLogin} />;
  }

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'comparisons':
        return <Comparisons onSelectComparison={handleSelectComparison} />;
      case 'detail':
        return (
          <ComparisonDetail
            comparisonId={selectedComparisonId}
            onBack={handleBackToComparisons}
          />
        );
      default:
        return <Dashboard />;
    }
  };

  return (
    <Layout
      currentPage={currentPage}
      onNavigate={handleNavigate}
      onLogout={handleLogout}
    >
      {renderPage()}
    </Layout>
  );
}
