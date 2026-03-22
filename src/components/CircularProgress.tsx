import { useTimerContext } from '../contexts/TimerContext';
import { formatTime } from '../utils/timeUtils';

interface CircularProgressProps {
  timeLeft: number;
  totalTime: number;
}

const CircularProgress: React.FC<CircularProgressProps> = ({
  timeLeft,
  totalTime,
}) => {
  const { globalSettings } = useTimerContext();
  const radius = 110;
  const circumference = 2 * Math.PI * radius;
  const FIFTEEN_MINUTES = 15 * 60;
  const isWarning = timeLeft <= FIFTEEN_MINUTES; // under 15 minutes
  const isCritical = timeLeft <= 10 && timeLeft > 0; // under 10 seconds

  // above 15 minutes: progress spans the full period (totalTime) from 0-100%
  // under 15 minutes: resets and spans from 15 minutes down to 0 seconds at 0-100%
  // under 10 seconds: full circumference each second, animated via CSS
  const progress = isCritical
    ? circumference
    : (isWarning
      ? Math.min(((FIFTEEN_MINUTES - timeLeft) / FIFTEEN_MINUTES), 1) * circumference
      : Math.min(((totalTime - timeLeft) / totalTime), 1) * circumference);

  const strokeColor = isCritical ? "#ff0000" : (isWarning ? "#ff9800" : "#00bcd4"); // red under 10s, orange under 15min, cyan otherwise
  const baseStrokeColor = globalSettings.theme === 'dark' ? '#ffffff22' : '#00000022'; // semi-transparent white/black for base circle

  const displayText = isCritical
    ? String(timeLeft) // seconds only, no leading zero
    : (isWarning
      ? formatTime(timeLeft) // MM:SS
      : `${Math.floor(timeLeft / 3600)}:${String(Math.floor((timeLeft % 3600) / 60)).padStart(2, '0')}`); // HH:MM

  return (
    <div className="flex flex-col items-center">
      <style>
        {`
          @keyframes pulse-red {
            0% { stroke-dashoffset: ${circumference}; }
            100% { stroke-dashoffset: 0; }
          }
          .critical-progress {
            animation: pulse-red 1s linear infinite;
          }
        `}
      </style>
      <svg width="300" height="300" viewBox="0 0 300 300">
        <circle cx="150" cy="150" r={radius} fill="none" stroke={baseStrokeColor} strokeWidth="16" />
        <circle
          cx="150"
          cy="150"
          r={radius}
          fill="none"
          stroke={strokeColor}
          strokeWidth="20"
          strokeDasharray={circumference}
          strokeDashoffset={isCritical ? undefined : circumference - progress}
          className={isCritical ? "critical-progress" : ""}
          strokeLinecap="round"
          transform="rotate(-90 150 150)"
        />
        <text
          className={`${isCritical ? 'text-7xl' : 'text-[2.6rem]'} font-Michroma`}
          x="150"
          y="150"
          fill={strokeColor}
          stroke={strokeColor}
          strokeWidth="2"
          textAnchor="middle"
          dominantBaseline="middle"
        >
          {displayText}
        </text>
      </svg>
    </div>
  );
};

export default CircularProgress;