import { TimerMode } from '../types/pomodoro';
import { formatSeconds } from '../utils/time';

const labels: Record<TimerMode, string> = { work: '作業', shortBreak: '短い休憩', longBreak: '長い休憩' };

export const TimerDisplay = ({ mode, timeLeftSeconds }: { mode: TimerMode; timeLeftSeconds: number }) => (
  <section className="panel">
    <h2>現在モード: {labels[mode]}</h2>
    <p className="time">{formatSeconds(timeLeftSeconds)}</p>
  </section>
);
