import React from 'react';
import 'bootstrap/dist/css/bootstrap.min.css';
import './App.css';
import Container from 'react-bootstrap/Container';
import { TopNav } from './components/layout/TopNav';
import { BottomNav } from './components/layout/BottomNav';
import { AppStateProvider, useAppState } from './context/AppStateContext';
import { HomePage } from './pages/HomePage';
import { RoutinePage } from './pages/RoutinePage';
import { AnalyzePage } from './pages/AnalyzePage';
import { ExplorePage } from './pages/ExplorePage';
import { ProfilePage } from './pages/ProfilePage';

const AppShell: React.FC = () => {
  const { activeTab } = useAppState();

  let content: React.ReactNode = null;
  if (activeTab === 'home') content = <HomePage />;
  if (activeTab === 'routine') content = <RoutinePage />;
  if (activeTab === 'analyze') content = <AnalyzePage />;
  if (activeTab === 'explore') content = <ExplorePage />;
  if (activeTab === 'profile') content = <ProfilePage />;

  return (
    <div className="App">
      <TopNav />
      <Container className="app-content">
        {content}
      </Container>
      <BottomNav />
    </div>
  );
};

const App: React.FC = () => {
  return (
    <AppStateProvider>
      <AppShell />
    </AppStateProvider>
  );
};

export default App;

