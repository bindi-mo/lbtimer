// src/components/Timeline.tsx
import React, { useMemo } from 'react';
import { useTimerContext } from '../contexts/TimerContext';
import { calculateSpawnTimes, formatTime } from '../utils/timeUtils';

const periods = [4, 6, 8, 12]; // hours

const Timeline: React.FC = () => {
  const { globalSettings } = useTimerContext();
  const spawnTimes = useMemo(() => periods.map(p => {
    // 8h uses raw base time; other periods apply offset
    const base = p === 8
      ? globalSettings.spawnBaseTime
      : (globalSettings.spawnBaseTime + globalSettings.spawnOffset + 24 * 3600) % (24 * 3600);
    return calculateSpawnTimes(base, p);
  }), [globalSettings.spawnBaseTime, globalSettings.spawnOffset]);

  const allTimes = useMemo(() => {
    const allTimes: { time: number; period: number }[] = [];
    spawnTimes.forEach((times, idx) => {
      times.forEach(time => {
        allTimes.push({ time, period: periods[idx] });
      });
    });
    return allTimes.sort((a, b) => a.time - b.time);
  }, [spawnTimes]);

  return (
    <div className="p-4">
      <ul className="list-disc list-inside">
        {allTimes.map((item, idx) => (
          <li key={idx} className="mb-1">
            {formatTime(item.time)} ({item.period}h周期)
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Timeline;