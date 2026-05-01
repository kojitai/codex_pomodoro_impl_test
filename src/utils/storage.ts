import { PomodoroHistoryItem, PomodoroSettings } from '../types/pomodoro';

const SETTINGS_KEY = 'pomodoro-settings';
const HISTORY_KEY = 'pomodoro-history';

export const defaultSettings: PomodoroSettings = {
  workMinutes: 25,
  shortBreakMinutes: 5,
  longBreakMinutes: 15,
};

const safeParse = <T>(text: string, fallback: T): T => {
  try {
    return JSON.parse(text) as T;
  } catch {
    return fallback;
  }
};

export const loadSettings = (): PomodoroSettings => {
  try {
    const raw = localStorage.getItem(SETTINGS_KEY);
    if (!raw) return defaultSettings;
    const parsed = safeParse<Partial<PomodoroSettings>>(raw, {});
    return {
      workMinutes: Number(parsed.workMinutes) > 0 ? Number(parsed.workMinutes) : defaultSettings.workMinutes,
      shortBreakMinutes: Number(parsed.shortBreakMinutes) > 0 ? Number(parsed.shortBreakMinutes) : defaultSettings.shortBreakMinutes,
      longBreakMinutes: Number(parsed.longBreakMinutes) > 0 ? Number(parsed.longBreakMinutes) : defaultSettings.longBreakMinutes,
    };
  } catch {
    return defaultSettings;
  }
};

export const saveSettings = (settings: PomodoroSettings): void => {
  localStorage.setItem(SETTINGS_KEY, JSON.stringify(settings));
};

export const loadHistory = (): PomodoroHistoryItem[] => {
  try {
    const raw = localStorage.getItem(HISTORY_KEY);
    if (!raw) return [];
    const parsed = safeParse<PomodoroHistoryItem[]>(raw, []);
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
};

export const saveHistory = (history: PomodoroHistoryItem[]): void => {
  localStorage.setItem(HISTORY_KEY, JSON.stringify(history));
};
