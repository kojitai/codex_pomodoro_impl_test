import { beforeEach, describe, expect, it } from 'vitest';
import { loadHistory, loadSettings, saveHistory, saveSettings } from '../utils/storage';

describe('storage', () => {
  beforeEach(() => localStorage.clear());

  it('saves/loads settings', () => {
    saveSettings({ workMinutes: 20, shortBreakMinutes: 4, longBreakMinutes: 10 });
    expect(loadSettings().workMinutes).toBe(20);
  });

  it('broken localStorage data fallback', () => {
    localStorage.setItem('pomodoro-settings', '{broken');
    localStorage.setItem('pomodoro-history', '{broken');
    expect(loadSettings().workMinutes).toBeGreaterThan(0);
    expect(loadHistory()).toEqual([]);
  });

  it('saves/loads history', () => {
    saveHistory([{ id:'1', startedAt:'a', endedAt:'b', durationMinutes:25, objective:'o', completedText:'c', memo:'m', rating:null }]);
    expect(loadHistory()).toHaveLength(1);
  });
});
