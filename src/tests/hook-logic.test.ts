import { describe, expect, it } from 'vitest';
import { determineBreakMode } from '../hooks/usePomodoroTimer';

describe('mode transition logic', () => {
  it('returns long break every 4th pomodoro', () => {
    expect(determineBreakMode(1)).toBe('shortBreak');
    expect(determineBreakMode(4)).toBe('longBreak');
  });

  it('skip-result equivalent path still picks next mode', () => {
    expect(determineBreakMode(2)).toBe('shortBreak');
  });
});
