import { useEffect, useState } from 'react';
import Clock from './components/Clock';
import Countdown from './components/Countdown';
import Settings from './components/Settings';
import Timeline from './components/Timeline';
import { TimerProvider, useTimerContext } from './contexts/TimerContext';

function AppContent(): React.JSX.Element {
  const { globalSettings, updateSettings } = useTimerContext();
  const [currentView, setCurrentView] = useState('clock');

  // Apply theme class to document root
  useEffect(() => {
    const theme = globalSettings.theme || 'dark';
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [globalSettings.theme]);

  const toggleTheme = () => {
    const newTheme = globalSettings.theme === 'dark' ? 'light' : 'dark';
    updateSettings({ theme: newTheme });
  };

  const renderView = () => {
    switch (currentView) {
      case 'clock': return <Clock />;
      case 'timeline': return <Timeline />;
      case 'boss-timer': return <Countdown />;
      case 'settings': return <Settings />;
      default: return <Clock />;
    }
  };

  return (
    <div className="min-h-screen flex flex-col justify-start text-color bg-color-invert">
      <header className="flex justify-between items-center p-2 md:p-4 bg-white/90 dark:bg-black/90 border-b border-gray-300 dark:border-gray-700">
        <h1 className="text-lg md:text-2xl font-bold">LR Timer</h1>
        <button
          onClick={toggleTheme}
          className="p-2 bg-gray-300 hover:bg-gray-200 dark:bg-gray-700 dark:hover:bg-gray-600 rounded"
          aria-label={`Switch to ${globalSettings.theme === 'dark' ? 'light' : 'dark'} theme`}
        >
          {globalSettings.theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </header>
      <main className="flex-1 mx-auto w-full md:w-[800px] flex flex-col">
        <nav className="flex justify-around p-2 bg-cyber-grape-300 dark:bg-cyber-grape-700">
          <button onClick={() => setCurrentView('clock')} className="p-2 px-3 text-[0.78rem] text-sm text-white dark:text-white-800 bg-transparent hover:bg-cyber-grape-600 rounded border border-cyber-grape-200 dark:border-cyber-grape-400">&nbsp;Clock&nbsp;</button>
          <button onClick={() => setCurrentView('timeline')} className="p-2 text-[0.78rem] text-sm text-white dark:text-white-800 bg-transparent hover:bg-cyber-grape-600 border rounded border-cyber-grape-200 dark:border-cyber-grape-400">Timeline</button>
          <button onClick={() => setCurrentView('boss-timer')} className="py-2 px-1 text-[0.78rem] text-sm text-white dark:text-white-800 bg-transparent hover:bg-cyber-grape-600 border rounded border-cyber-grape-200 dark:border-cyber-grape-400">Countdown</button>
          <button onClick={() => setCurrentView('settings')} className="p-2 text-[0.78rem] text-sm text-white dark:text-white-800 bg-transparent hover:bg-cyber-grape-600 border rounded border-cyber-grape-200 dark:border-cyber-grape-400">Settings</button>
        </nav>
        <div className="flex-1 p-4 bg-white/90 dark:bg-black">
          {renderView()}
        </div>
      </main>
    </div>
  );
}

function AppWrapper(): React.JSX.Element {
  return (
    <TimerProvider>
      <AppContent />
    </TimerProvider>
  );
}

export default AppWrapper;
