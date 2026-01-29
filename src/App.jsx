import { useState } from 'react';
import { AppProvider } from './contexts/AppContext';

// Components
import Navigation from './components/Navigation';

// Pages
import Home from './pages/Home';
import Templates from './pages/Templates';
import History from './pages/History';
import Favorites from './pages/Favorites';
import Settings from './pages/Settings';

function AppContent() {
  const [activeTab, setActiveTab] = useState('home');
  const [navParams, setNavParams] = useState(null);

  const handleTemplateSelect = (scenario) => {
    setNavParams({ initialScenario: scenario });
    setActiveTab('home');
  };

  const renderPage = () => {
    switch (activeTab) {
      case 'home':
        return <Home key={navParams?.initialScenario?.id} initialScenario={navParams?.initialScenario} />;
      case 'templates':
        return <Templates onSelect={handleTemplateSelect} />;
      case 'history': return <History />;
      case 'favorites': return <Favorites />;
      case 'settings': return <Settings />;
      default: return <Home />;
    }
  };

  return (
    <div className="container">
      <header style={{ marginBottom: '1.5rem', textAlign: 'center', paddingTop: '1rem' }}>
        <h1 style={{ fontSize: '1.8rem', fontWeight: '800', background: 'linear-gradient(135deg, var(--primary), var(--primary-light))', WebkitBackgroundClip: 'text', WebkitTextFillColor: 'transparent' }}>Rakusuru Keigo</h1>
        <p style={{ color: 'var(--text-muted)', fontSize: '0.9rem' }}>Easy Polite Japanese Generator</p>
      </header>

      <main style={{ paddingBottom: '80px' }}>
        {renderPage()}
      </main>

      <Navigation activeTab={activeTab} onTabChange={(tab) => { setActiveTab(tab); setNavParams(null); }} />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
