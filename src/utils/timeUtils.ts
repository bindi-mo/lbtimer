// Time-related utility functions
export const formatTime = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;

  // When showing hours and minutes (HH:MM) or minute-only (MM:00) we want to
  // display one minute more than the actual time. This is done by adding 60
  // seconds before computing the displayed hour/minute values.
  const needsMinuteRounding = hours > 0 || minutes >= 15;
  if (needsMinuteRounding) {
    const ADJ = (seconds + 60) % (24 * 3600);
    const adjHours = Math.floor(ADJ / 3600);
    const adjMinutes = Math.floor((ADJ % 3600) / 60);

    if (adjHours > 0) {
      return `${String(adjHours).padStart(2, '0')}:${String(adjMinutes).padStart(2, '0')}`;
    }

    // hours === 0, show minutes only as MM:00
    return `${String(adjMinutes).padStart(2, '0')}:00`;
  }

  // Less than 15 minutes (hours === 0): show MM:SS without rounding
  return `${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

export const calculateTargetTimeInSeconds = (hour: string | number, minute: string | number, second: string | number): number => {
  const hours = Math.max(0, Math.min(23, parseInt(String(hour)) || 0));
  const minutes = Math.max(0, Math.min(59, parseInt(String(minute)) || 0));
  const seconds = Math.max(0, Math.min(59, parseInt(String(second)) || 0));
  return hours * 3600 + minutes * 60 + seconds;
};

export const getCurrentTimeInSeconds = (): number => {
  const now = new Date();
  return now.getHours() * 3600 + now.getMinutes() * 60 + now.getSeconds();
};

// Calculate remaining time within the 12-hour cycle
export const calculateTimeLeft = (targetSeconds: number, currentSeconds: number): number => {
  const TWELVE_HOURS = 12 * 3600;

  // Normalize difference into (0, TWELVE_HOURS] so that an exact -12h difference
  // (e.g. target is 12 hours before current) results in TWELVE_HOURS instead
  // of 0 which would incorrectly indicate immediate completion.
  let secondsLeft = ((targetSeconds - currentSeconds) % TWELVE_HOURS + TWELVE_HOURS) % TWELVE_HOURS;

  // If modulo resulted in 0, the next occurrence is exactly TWELVE_HOURS away.
  if (secondsLeft === 0) secondsLeft = TWELVE_HOURS;

  return secondsLeft;
};

export const formatTimeFull = (seconds: number): string => {
  const hours = Math.floor(seconds / 3600);
  const minutes = Math.floor((seconds % 3600) / 60);
  const secs = seconds % 60;
  return `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(secs).padStart(2, '0')}`;
};

// Calculate spawn times for a single period (periodHours in hours)
export const calculateSpawnTimes = (baseTime: number, periodHours: number): number[] => {
  const times: number[] = [];
  for (let i = 0; i < 24; i += periodHours) {
    const time = (baseTime + i * 3600) % (24 * 3600);
    times.push(time);
  }
  return times.sort((a, b) => a - b);
};