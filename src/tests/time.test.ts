import { describe, expect, it } from 'vitest';
import { formatSeconds } from '../utils/time';

describe('formatSeconds', () => {
  it('formats mm:ss', () => {
    expect(formatSeconds(65)).toBe('01:05');
  });
});
