// src/components/Timeline.tsx
import React, { useEffect, useMemo, useState } from 'react';
import { useTimerContext } from '../contexts/TimerContext';
import { calculateSpawnTimes, formatTimeFull, getCurrentTimeInSeconds } from '../utils/timeUtils';

const periods = [4, 6, 8, 12]; // hours
const DAY_SECONDS = 24 * 3600;

const formatTimeUntil = (diffSeconds: number): string => {
  const totalMinutes = Math.floor(diffSeconds / 60);
  const hours = Math.floor(totalMinutes / 60);
  const minutes = totalMinutes % 60;

  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}`;
};

const Timeline: React.FC = () => {
  const { globalSettings } = useTimerContext();
  const [currentTime, setCurrentTime] = useState<number>(() => getCurrentTimeInSeconds());

  useEffect(() => {
    const timerId = window.setInterval(() => {
      setCurrentTime(getCurrentTimeInSeconds());
    }, 1000);

    return () => window.clearInterval(timerId);
  }, []);

  const spawnTimes = useMemo(() => periods.map(p => {
    // 8h uses raw base time; other periods apply offset
    const base = p === 8
      ? globalSettings.spawnBaseTime
      : (globalSettings.spawnBaseTime + globalSettings.spawnOffset + 24 * 3600) % (24 * 3600);
    return calculateSpawnTimes(base, p);
  }), [globalSettings.spawnBaseTime, globalSettings.spawnOffset]);

  const groupedTimes = useMemo(() => {
    const aggregated = new Map<number, Map<number, number>>();

    spawnTimes.forEach((times, idx) => {
      times.forEach(time => {
        const period = periods[idx];
        const periodMap = aggregated.get(time) ?? new Map<number, number>();
        periodMap.set(period, (periodMap.get(period) ?? 0) + 1);
        aggregated.set(time, periodMap);
      });
    });

    return [...aggregated.entries()].map(([time, periodMap]) => ({
      time,
      periods: [...periodMap.entries()]
        .sort((a, b) => a[0] - b[0])
        .map(([period, count]) => ({ period, count })),
    })).sort((a, b) => {
      const aDiff = (a.time - currentTime + DAY_SECONDS) % DAY_SECONDS;
      const bDiff = (b.time - currentTime + DAY_SECONDS) % DAY_SECONDS;

      if (aDiff !== bDiff) return aDiff - bDiff;
      return a.time - b.time;
    });
  }, [spawnTimes, currentTime]);

  return (
    <div className="p-2 md:p-4">
      <div className="mb-2 px-3 text-xs text-muted-foreground flex items-center justify-between">
        <span>出現時刻</span>
        <span>残り</span>
      </div>
      <div className="space-y-2">
        {groupedTimes.map(item => (
          <div
            key={`${item.time}`}
            className="rounded-md border border-border px-3 py-2 flex items-center justify-between gap-3"
          >
            <div>
              <span className="font-medium">{formatTimeFull(item.time).slice(0, 5)}</span>{' '}
              <span className="text-muted-foreground">
                (
                {item.periods
                  .map(({ period, count }, idx, arr) => `${period}${idx === arr.length - 1 ? 'h' : ''}${count > 1 ? ` x${count}` : ''}`)
                  .join(', ')}
                )
              </span>
            </div>
            <span className="text-sm text-muted-foreground text-right whitespace-nowrap">
              あと {formatTimeUntil((item.time - currentTime + DAY_SECONDS) % DAY_SECONDS)}
            </span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Timeline;