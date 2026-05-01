export type TimerMode = 'work' | 'shortBreak' | 'longBreak';

export type PomodoroSettings = {
  workMinutes: number;
  shortBreakMinutes: number;
  longBreakMinutes: number;
};

export type CurrentPomodoroSession = {
  id: string;
  objective: string;
  startedAt: string | null;
};

export type PomodoroResult = {
  completedText: string;
  memo: string;
  rating: 1 | 2 | 3 | 4 | 5 | null;
};

export type PomodoroHistoryItem = {
  id: string;
  startedAt: string;
  endedAt: string;
  durationMinutes: number;
  objective: string;
  completedText: string;
  memo: string;
  rating: 1 | 2 | 3 | 4 | 5 | null;
};

export type TimerState = {
  mode: TimerMode;
  timeLeftSeconds: number;
  isRunning: boolean;
  pomodoroCount: number;
  isAwaitingResult: boolean;
};
