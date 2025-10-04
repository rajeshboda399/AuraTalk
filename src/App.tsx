import { useState } from 'react';
import { User } from './types';
import Onboarding from './components/Onboarding';
import Dashboard from './components/Dashboard';
import MemeGenerator from './components/MemeGenerator';
import Squads from './components/Squads';

function App() {
  const [user, setUser] = useState<User | null>(null);
  const [currentPage, setCurrentPage] = useState<string>('dashboard');

  const handleOnboardingComplete = (newUser: User) => {
    setUser(newUser);
    setCurrentPage('dashboard');
  };

  if (!user) {
    return <Onboarding onComplete={handleOnboardingComplete} />;
  }

  return (
    <>
      {currentPage === 'dashboard' && (
        <Dashboard user={user} onNavigate={setCurrentPage} />
      )}
      {currentPage === 'memes' && (
        <MemeGenerator user={user} onNavigate={setCurrentPage} />
      )}
      {currentPage === 'squads' && (
        <Squads user={user} onNavigate={setCurrentPage} />
      )}
    </>
  );
}

export default App;
