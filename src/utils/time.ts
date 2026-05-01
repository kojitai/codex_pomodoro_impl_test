export const toSeconds = (minutes: number): number => Math.max(0, Math.floor(minutes * 60));

export const formatSeconds = (seconds: number): string => {
  const safe = Math.max(0, Math.floor(seconds));
  const mm = String(Math.floor(safe / 60)).padStart(2, '0');
  const ss = String(safe % 60).padStart(2, '0');
  return `${mm}:${ss}`;
};

export const createId = (): string => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
