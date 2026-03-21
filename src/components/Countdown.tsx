// src/components/Countdown.tsx
import React, { useEffect, useState } from 'react';
import { useTimerContext } from '../contexts/TimerContext';
import { calculateSpawnTimes } from '../utils/timeUtils';
import CircularProgress from './CircularProgress';

const periods = [4, 6, 8, 12]; // hours

const Countdown: React.FC = () => {
  const { globalSettings } = useTimerContext();
  const [activeTab, setActiveTab] = useState(0); // default tab: 4h period
  const [timeLeft, setTimeLeft] = useState<number | null>(null);

  useEffect(() => {
    const updateTimeLeft = () => {
      const now = new Date();
      const nowSec = now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
      const periodHours = periods[activeTab];
      // 8h uses raw base time; other periods apply offset
      const base = periodHours === 8
        ? globalSettings.spawnBaseTime
        : (globalSettings.spawnBaseTime + globalSettings.spawnOffset + 24 * 3600) % (24 * 3600);
      const spawnTimes = calculateSpawnTimes(base, periodHours);

      // Find the next spawn time from the list
      let left: number | null = null;
      for (const t of spawnTimes) {
        if (t > nowSec) {
          left = t - nowSec;
          break;
        }
      }
      // If no future time found today, next is the first spawn time tomorrow
      if (left === null) {
        left = (24 * 3600 - nowSec) + spawnTimes[0];
      }

      setTimeLeft(left);
    };

    updateTimeLeft();
    const interval = setInterval(updateTimeLeft, 1000);
    return () => clearInterval(interval);
  }, [globalSettings.spawnBaseTime, globalSettings.spawnOffset, activeTab]);

  return (
    <div className="p-4">
      <div className="flex justify-center gap-2 mb-4">
        {periods.map((period, idx) => (
          <button
            key={period}
            onClick={() => setActiveTab(idx)}
            className={`w-[80px] h-[40px] flex items-center justify-center border rounded font-semibold ${activeTab === idx
              ? 'bg-link text-white'
              : 'bg-white text-black'}`}
          >
            {period}h
          </button>
        ))}
      </div>
      {timeLeft !== null && (
        <CircularProgress
          timeLeft={timeLeft}
          totalTime={periods[activeTab] * 3600}
        />
      )}
    </div>
  );
};

export default Countdown;