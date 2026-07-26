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

  const getNavButtonClass = (view: string) => {
    const baseClass =
      'p-2 border rounded border-cyber-grape-300 dark:border-cyber-grape-300 transition-colors';

    if (currentView === view) {
      return `${baseClass} text-amber-300 bg-cyber-grape-200 dark:bg-cyber-grape-300`;
    }

    return `${baseClass} text-slate-600 dark:text-white bg-transparent hover:bg-cyber-grape-200 dark:hover:bg-cyber-grape-500`;
  };

  return (
    <div className="min-h-screen flex flex-col justify-start text-color bg-color-invert">
      <header className="flex justify-between items-center p-2 md:p-4 bg-white/90 dark:bg-black/90 border-b border-gray-300 dark:border-gray-700">
        <h1 className="text-lg md:text-2xl font-bold">LR Timer</h1>
        <button
          onClick={toggleTheme}
          className="p-2 bg-indigo-400 hover:bg-indigo-600 text-sky-600 dark:bg-slate-800 dark:hover:bg-slate-700 dark:text-yellow-400 rounded"
          aria-label={`Switch to ${globalSettings.theme === 'dark' ? 'light' : 'dark'} theme`}
        >
          {globalSettings.theme === 'dark' ? '☀️' : '🌙'}
        </button>
      </header>
      <main className="flex-1 mx-auto w-full md:w-[800px] flex flex-col">
        <nav className="flex justify-around p-2 bg-cyber-grape-100 dark:bg-cyber-grape-700">
          <button
            onClick={() => setCurrentView('clock')}
            className={getNavButtonClass('clock')}
            aria-label="Clock"
          >
            <svg fill="currentColor" className="w-6 h-6" aria-hidden="true" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
              <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
              <g id="SVGRepo_iconCarrier">
                <path d="M12,1A11,11,0,1,0,23,12,11.013,11.013,0,0,0,12,1Zm0,20a9,9,0,1,1,9-9A9.01,9.01,0,0,1,12,21Zm6-9a1,1,0,0,1-1,1H12a1,1,0,0,1-1-1V6a1,1,0,0,1,2,0v5h4A1,1,0,0,1,18,12Z"></path>
              </g>
            </svg>
          </button>
          <button
            onClick={() => setCurrentView('timeline')}
            className={getNavButtonClass('timeline')}
            aria-label="Timeline"
          >
            <svg fill="currentColor" className="w-6 h-6" aria-hidden="true" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg">
              <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
              <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
              <g id="SVGRepo_iconCarrier">
                <path d="M3,23a1,1,0,0,1-1-1V2A1,1,0,0,1,4,2V3H8A1,1,0,0,1,8,5H4v6h8a1,1,0,0,1,0,2H4v6H6a1,1,0,0,1,0,2H4v1A1,1,0,0,1,3,23ZM21,3H13V2a1,1,0,0,0-2,0V4h0V6a1,1,0,0,0,2,0V5h8a1,1,0,0,0,0-2Zm0,8H17V10a1,1,0,0,0-2,0v2h0v2a1,1,0,0,0,2,0V13h4a1,1,0,0,0,0-2Zm0,8H11V18a1,1,0,0,0-2,0v2H9v2a1,1,0,0,0,2,0V21H21a1,1,0,0,0,0-2Z"></path>
              </g>
            </svg>
          </button>
          <button
            onClick={() => setCurrentView('boss-timer')}
            className={getNavButtonClass('boss-timer')}
            aria-label="Countdown"
          >
            <svg fill="currentColor" stroke="currentColor" stroke-width="1.5" className="w-6 h-6" aria-hidden="true" viewBox="0 0 32 32" version="1.1" xmlns="http://www.w3.org/2000/svg">
              <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
              <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
              <g id="SVGRepo_iconCarrier">
                <path d="M14.686 16.925c0.021 0.026 0.050 0.048 0.073 0.073 0.294 0.364 0.737 0.602 1.241 0.602 0.883 0 1.599-0.715 1.599-1.599 0-0.47-0.206-0.887-0.527-1.18-0.042-0.047-0.080-0.095-0.142-0.142l-6.463-4.918c-0.188-0.145-0.459-0.152-0.656 0-0.235 0.181-0.279 0.519-0.098 0.754l4.972 6.41z"></path>
                <path d="M16 2.673c-0.175 0-0.346 0.020-0.519 0.026v0.553h-0.015v5.816h1.066v-5.302c6.514 0.282 11.729 5.653 11.729 12.234 0 6.761-5.5 12.261-12.262 12.261s-12.262-5.5-12.262-12.261c0-3.381 1.375-6.446 3.596-8.666l-0.758-0.758c-2.413 2.411-3.905 5.744-3.905 9.424 0 7.361 5.966 13.327 13.328 13.327s13.328-5.966 13.328-13.327c0-7.361-5.966-13.327-13.328-13.327z"></path>
              </g>
            </svg>
          </button>
          <button
            onClick={() => setCurrentView('settings')}
            className={getNavButtonClass('settings')}
            aria-label="Settings"
          >
            <svg fill="none" className="w-6 h-6" viewBox="0 0 32 32" xmlns="http://www.w3.org/2000/svg">
              <g id="SVGRepo_bgCarrier" stroke-width="0"></g>
              <g id="SVGRepo_tracerCarrier" stroke-linecap="round" stroke-linejoin="round"></g>
              <g id="SVGRepo_iconCarrier">
                <path stroke="currentColor" stroke-linejoin="round" stroke-width="2" d="M13.905 3.379A.5.5 0 0114.39 3h3.22a.5.5 0 01.485.379l.689 2.757a.515.515 0 00.341.362c.383.126.755.274 1.115.443a.515.515 0 00.449-.003l2.767-1.383a.5.5 0 01.577.093l2.319 2.319a.5.5 0 01.093.577l-1.383 2.767a.515.515 0 00-.003.449c.127.271.243.549.346.833.053.148.17.265.319.315l2.934.978a.5.5 0 01.342.474v3.28a.5.5 0 01-.342.474l-2.934.978a.515.515 0 00-.32.315 9.937 9.937 0 01-.345.833.515.515 0 00.003.449l1.383 2.767a.5.5 0 01-.093.577l-2.319 2.319a.5.5 0 01-.577.093l-2.767-1.383a.515.515 0 00-.449-.003c-.271.127-.549.243-.833.346a.515.515 0 00-.315.319l-.978 2.934a.5.5 0 01-.474.342h-3.28a.5.5 0 01-.474-.342l-.978-2.934a.515.515 0 00-.315-.32 9.95 9.95 0 01-1.101-.475.515.515 0 00-.498.014l-2.437 1.463a.5.5 0 01-.611-.075l-2.277-2.277a.5.5 0 01-.075-.61l1.463-2.438a.515.515 0 00.014-.498 9.938 9.938 0 01-.573-1.383.515.515 0 00-.362-.341l-2.757-.69A.5.5 0 013 17.61v-3.22a.5.5 0 01.379-.485l2.757-.689a.515.515 0 00.362-.341c.157-.478.35-.94.573-1.383a.515.515 0 00-.014-.498L5.594 8.557a.5.5 0 01.075-.611l2.277-2.277a.5.5 0 01.61-.075l2.438 1.463c.152.091.34.094.498.014a9.938 9.938 0 011.382-.573.515.515 0 00.342-.362l.69-2.757z"></path>
                <circle cx="16" cy="16" r="5" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round" stroke-width="2"></circle>
              </g>
            </svg>
          </button>
        </nav>
        <div className="flex-1 p-2 md:p-4 bg-white/90 dark:bg-black">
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
