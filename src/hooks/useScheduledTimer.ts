import { useEffect, useState } from 'react';
import { calculateTimeLeft } from '../utils/timeUtils';

interface UseScheduledTimerReturn {
  scheduledTimeLeft: number[];
  isRunning: boolean;
  isAchieved: boolean[];
  startTimer: () => void;
  stopTimer: () => void;
  resetTimer: () => void;
}

export const useScheduledTimer = (targets: number[], _alarmType: string = 'phone'): UseScheduledTimerReturn => {
  const [scheduledTimeLeft, setScheduledTimeLeft] = useState(() => {
    const now = new Date();
    const timeInSeconds = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    return targets.map(target => calculateTimeLeft(target, timeInSeconds));
  });
  const [isRunning, setIsRunning] = useState(false);
  const [isAchieved, setIsAchieved] = useState(() => new Array(targets.length).fill(false));

  useEffect(() => {
    if (!isRunning) return;

    const interval = setInterval(() => {
      const now = new Date();
      const timeInSeconds = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
      setScheduledTimeLeft(targets.map(target => calculateTimeLeft(target, timeInSeconds)));
    }, 1000);

    return () => clearInterval(interval);
  }, [isRunning, targets]);

  const startTimer = () => setIsRunning(true);
  const stopTimer = () => setIsRunning(false);
  const resetTimer = () => {
    const now = new Date();
    const timeInSeconds = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
    setScheduledTimeLeft(targets.map(target => calculateTimeLeft(target, timeInSeconds)));
    setIsAchieved(new Array(targets.length).fill(false));
  };

  return {
    scheduledTimeLeft,
    isRunning,
    isAchieved,
    startTimer,
    stopTimer,
    resetTimer,
  };
};