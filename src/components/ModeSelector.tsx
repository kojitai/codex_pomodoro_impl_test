import { TimerMode } from '../types/pomodoro';

export const ModeSelector = ({ mode, onChange }: { mode: TimerMode; onChange: (mode: TimerMode) => void }) => (
  <section className="panel row">
    <button disabled={mode === 'work'} onClick={() => onChange('work')}>作業</button>
    <button disabled={mode === 'shortBreak'} onClick={() => onChange('shortBreak')}>短い休憩</button>
    <button disabled={mode === 'longBreak'} onClick={() => onChange('longBreak')}>長い休憩</button>
  </section>
);
