import { PomodoroSettings } from '../types/pomodoro';

export const SettingsPanel = ({ settings, onChange }: { settings: PomodoroSettings; onChange: (next: PomodoroSettings) => void }) => (
  <section className="panel">
    <h3>設定(分)</h3>
    <div className="row">
      <label>作業<input type="number" min={1} value={settings.workMinutes} onChange={(e) => onChange({ ...settings, workMinutes: Number(e.target.value) })} /></label>
      <label>短休憩<input type="number" min={1} value={settings.shortBreakMinutes} onChange={(e) => onChange({ ...settings, shortBreakMinutes: Number(e.target.value) })} /></label>
      <label>長休憩<input type="number" min={1} value={settings.longBreakMinutes} onChange={(e) => onChange({ ...settings, longBreakMinutes: Number(e.target.value) })} /></label>
    </div>
  </section>
);
