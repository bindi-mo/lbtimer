// src/components/Clock.tsx
import React, { useEffect, useState } from 'react';
import { useTimerContext } from '../contexts/TimerContext';

const Clock: React.FC = () => {
  const [currentTime, setCurrentTime] = useState(new Date());
  const { globalSettings } = useTimerContext();

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);

  const hours = currentTime.getHours() % 12;
  const minutes = currentTime.getMinutes();
  const seconds = currentTime.getSeconds();

  const hourAngle = (hours * 30) + (minutes * 0.5);
  const minuteAngle = minutes * 6;
  const secondAngle = seconds * 6;

  const dateStr = currentTime.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric', year: 'numeric' });
  const digitalHours = currentTime.getHours().toString().padStart(2, '0');
  const digitalMinutes = currentTime.getMinutes().toString().padStart(2, '0');
  const colon = currentTime.getSeconds() % 2 === 0 ? ':' : ' ';

  // Theme-aware colors
  const isDark = globalSettings.theme === 'dark';
  const strokeColor = isDark ? '#777' : '#333';
  const handColor = isDark ? '#ddd' : '#333';
  const secondHandColor = isDark ? '#f00' : '#ff4444';

  return (
    <div className="flex flex-col items-center p-4">
      <div className="text-lg mb-4 text-primary/50 font-Outfit">{dateStr}</div>

      <svg width="220" height="220" viewBox="0 0 220 220" className="mb-4">
        <circle cx="110" cy="110" r="100" fill="none" stroke={strokeColor} strokeWidth="2" />
        {/* Minute markers */}
        {Array.from({ length: 60 }, (_, i) => {
          const angle = i * 6;
          return (
            <line
              key={i}
              x1="110"
              y1="10"
              x2="110"
              y2="13"
              stroke={strokeColor}
              strokeWidth="2"
              transform={`rotate(${angle} 110 110)`}
            />
          );
        })}
        {/* Hour markers and numbers */}
        {Array.from({ length: 12 }, (_, i) => {
          const angle = i * 30;
          const rad = (angle * Math.PI) / 180;
          let numberX = 110 + 88 * Math.sin(rad) - 0.1
          let numberY = 110 - 85 * Math.cos(rad) + 1.8;
          if (i === 11) {
            numberY += 2;
          } if (i === 10) {
            numberY += 3;
          } if (i === 9) {
            numberX -= 1;
          } if (i === 8 || i === 4) {
            numberY += 2;
          } if (i === 3) {
            numberX += 1;
          } if (i === 2) {
            numberY -= 3;
          } if (i === 1) {
            numberY += 1;
          }
          const number = i === 0 ? 12 : i;

          return (
            <g key={i}>
              <line
                x1="110"
                y1="10"
                x2="110"
                y2="14"
                stroke={strokeColor}
                strokeWidth="4"
                transform={`rotate(${angle} 110 110)`}
              />
              <text
                x={numberX}
                y={numberY}
                textAnchor="middle"
                dominantBaseline="middle"
                fill={handColor}
                fontSize="16"
                fontWeight="bold"
                fontFamily="Spline Sans Mono"
              >
                {number}
              </text>
            </g>
          );
        })}
        {/* Hour hand */}
        <line
          x1="110"
          y1="110"
          x2="110"
          y2="50"
          stroke={handColor}
          strokeWidth="5"
          transform={`rotate(${hourAngle} 110 110)`}
        />
        {/* Minute hand */}
        <line
          x1="110"
          y1="110"
          x2="110"
          y2="25"
          stroke={handColor}
          strokeWidth="3"
          transform={`rotate(${minuteAngle} 110 110)`}
        />
        {/* Second hand */}
        <line
          x1="110"
          y1="130"
          x2="110"
          y2="20"
          stroke={secondHandColor}
          strokeWidth="2"
          transform={`rotate(${secondAngle} 110 110)`}
        />
      </svg>
      <div className="text-xl font-Michroma">
        {digitalHours}
        <span className="inline-block w-2 text-center">{colon}</span>
        {digitalMinutes}
      </div>
    </div>
  );
};

export default Clock;