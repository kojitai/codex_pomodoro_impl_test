import { useEffect, useMemo, useRef, useState } from 'react';
import {
  CurrentPomodoroSession,
  PomodoroHistoryItem,
  PomodoroResult,
  PomodoroSettings,
  TimerMode,
} from '../types/pomodoro';
import { createId, toSeconds } from '../utils/time';
import { defaultSettings, loadHistory, loadSettings, saveHistory, saveSettings } from '../utils/storage';

export const determineBreakMode = (nextCount: number): TimerMode => (nextCount % 4 === 0 ? 'longBreak' : 'shortBreak');

const createSession = (): CurrentPomodoroSession => ({ id: createId(), objective: '', startedAt: null });
const emptyResult: PomodoroResult = { completedText: '', memo: '', rating: null };

export const usePomodoroTimer = () => {
  const [settings, setSettings] = useState<PomodoroSettings>(() => loadSettings());
  const [history, setHistory] = useState<PomodoroHistoryItem[]>(() => loadHistory());
  const [mode, setMode] = useState<TimerMode>('work');
  const [isRunning, setIsRunning] = useState(false);
  const [timeLeftSeconds, setTimeLeftSeconds] = useState<number>(() => toSeconds(loadSettings().workMinutes));
  const [pomodoroCount, setPomodoroCount] = useState(0);
  const [currentSession, setCurrentSession] = useState<CurrentPomodoroSession>(() => createSession());
  const [isAwaitingResult, setIsAwaitingResult] = useState(false);
  const [resultDraft, setResultDraft] = useState<PomodoroResult>(emptyResult);
  const endedAtRef = useRef<string | null>(null);

  const modeSeconds = useMemo(() => ({
    work: toSeconds(settings.workMinutes),
    shortBreak: toSeconds(settings.shortBreakMinutes),
    longBreak: toSeconds(settings.longBreakMinutes),
  }), [settings]);

  useEffect(() => saveSettings(settings), [settings]);
  useEffect(() => saveHistory(history), [history]);

  useEffect(() => {
    if (!isRunning || isAwaitingResult) return;
    const id = window.setInterval(() => {
      setTimeLeftSeconds((prev) => (prev > 0 ? prev - 1 : 0));
    }, 1000);
    return () => window.clearInterval(id);
  }, [isRunning, isAwaitingResult]);

  useEffect(() => {
    if (timeLeftSeconds > 0) return;
    if (!isRunning) return;
    setIsRunning(false);

    if (mode === 'work') {
      endedAtRef.current = new Date().toISOString();
      setIsAwaitingResult(true);
      return;
    }

    setMode('work');
    setTimeLeftSeconds(modeSeconds.work);
  }, [timeLeftSeconds, isRunning, mode, modeSeconds.work]);

  const start = () => {
    if (mode === 'work' && !currentSession.startedAt) {
      setCurrentSession((prev) => ({ ...prev, startedAt: new Date().toISOString() }));
    }
    setIsRunning(true);
  };

  const pause = () => setIsRunning(false);

  const reset = (keepObjective: boolean) => {
    setIsRunning(false);
    setTimeLeftSeconds(modeSeconds[mode]);
    if (!keepObjective) {
      setCurrentSession((prev) => ({ ...prev, objective: '' }));
    }
    setCurrentSession((prev) => ({ ...prev, startedAt: null }));
  };

  const changeMode = (next: TimerMode) => {
    if (isAwaitingResult) return;
    setMode(next);
    setIsRunning(false);
    setTimeLeftSeconds(modeSeconds[next]);
  };

  const updateObjective = (objective: string) => setCurrentSession((prev) => ({ ...prev, objective }));

  const updateSettings = (next: PomodoroSettings) => {
    setSettings({
      workMinutes: Math.max(1, Math.floor(next.workMinutes || defaultSettings.workMinutes)),
      shortBreakMinutes: Math.max(1, Math.floor(next.shortBreakMinutes || defaultSettings.shortBreakMinutes)),
      longBreakMinutes: Math.max(1, Math.floor(next.longBreakMinutes || defaultSettings.longBreakMinutes)),
    });
  };

  const finishResult = (result: PomodoroResult, goNextBreak: boolean) => {
    const startedAt = currentSession.startedAt ?? new Date().toISOString();
    const endedAt = endedAtRef.current ?? new Date().toISOString();
    const item: PomodoroHistoryItem = {
      id: createId(), startedAt, endedAt, durationMinutes: settings.workMinutes,
      objective: currentSession.objective, completedText: result.completedText, memo: result.memo, rating: result.rating,
    };
    setHistory((prev) => [item, ...prev]);
    const nextCount = pomodoroCount + 1;
    setPomodoroCount(nextCount);
    setResultDraft(emptyResult);
    setIsAwaitingResult(false);
    setCurrentSession(createSession());
    endedAtRef.current = null;

    if (goNextBreak) {
      const breakMode = determineBreakMode(nextCount);
      setMode(breakMode);
      setTimeLeftSeconds(modeSeconds[breakMode]);
    } else {
      setMode('work');
      setTimeLeftSeconds(modeSeconds.work);
    }
  };

  const skipResult = (goNextBreak: boolean) => finishResult(emptyResult, goNextBreak);

  return {
    settings, history, mode, isRunning, timeLeftSeconds, pomodoroCount, currentSession,
    isAwaitingResult, resultDraft, start, pause, reset, changeMode, updateObjective,
    setResultDraft, finishResult, skipResult, updateSettings,
    removeHistoryItem: (id: string) => setHistory((prev) => prev.filter((x) => x.id !== id)),
    clearHistory: () => setHistory([]),
  };
};
