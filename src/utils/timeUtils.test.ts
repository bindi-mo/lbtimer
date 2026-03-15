import { describe, expect, it } from 'vitest';
import { formatTime } from './timeUtils.ts';

describe('timeUtils', () => {
  describe('formatTime', () => {
    it('should format time correctly', () => {
      const result = formatTime(3661);
      expect(result).toBe('01:02');
    });
  });
});
