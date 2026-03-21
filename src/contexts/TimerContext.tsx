import { createContext, useContext, useEffect, useState } from 'react';

// Timer configuration context
interface TimerSettings {
  defaultAlarmType: string;
  enableNotifications: boolean;
  theme: string;
  activePeriod: number | null;
  spawnBaseTime: number;
  spawnOffset: number;
  analogMode: boolean;
}

interface TimerContextType {
  globalSettings: TimerSettings;
  updateSettings: (settings: Partial<TimerSettings>) => void;
}

const TimerContext = createContext<TimerContextType | null>(null);

const DEFAULT_SETTINGS: TimerSettings = {
  defaultAlarmType: 'beep',
  enableNotifications: true,
  theme: 'dark',
  activePeriod: null,
  spawnBaseTime: 15 * 3600, // 15:00
  spawnOffset: 4 * 3600, // +4 hours
  analogMode: true
};

const STORAGE_KEY = 'lrtimer_settings';

// Custom hook to use TimerContext
// eslint-disable-next-line react-refresh/only-export-components
export const useTimerContext = (): TimerContextType => {
  const context = useContext(TimerContext);
  if (!context) {
    throw new Error('useTimerContext must be used within TimerProvider');
  }
  return context;
};

// Load settings from localStorage
const loadSettings = () => {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    if (stored) {
      const parsed = JSON.parse(stored);
      console.log('Loaded settings from localStorage:', parsed);
      // Merge with defaults to fill in any missing properties
      return { ...DEFAULT_SETTINGS, ...parsed };
    }
  } catch (error) {
    console.error('Failed to load settings from localStorage:', error);
  }
  console.log('Using default settings');
  return DEFAULT_SETTINGS;
};

// Context Provider component
export function TimerProvider({ children }: { children: React.ReactNode }) {
  const [globalSettings, setGlobalSettings] = useState(loadSettings());

  // Persist settings to localStorage whenever they change
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(globalSettings));
    } catch (error) {
      console.error('Failed to save settings to localStorage:', error);
    }
  }, [globalSettings]);

  const updateSettings = (newSettings: Partial<TimerSettings>) => {
    setGlobalSettings((prev: TimerSettings) => ({ ...prev, ...newSettings }));
  };

  const value = {
    globalSettings,
    updateSettings
  };

  return (
    <TimerContext.Provider value={value}>
      {children}
    </TimerContext.Provider>
  );
}