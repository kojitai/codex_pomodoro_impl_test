import { PomodoroResult } from '../types/pomodoro';

export const ResultForm = ({ result, onChange, onSave, onSkip }: { result: PomodoroResult; onChange: (r: PomodoroResult) => void; onSave: (goBreak: boolean) => void; onSkip: (goBreak: boolean) => void }) => (
  <section className="panel highlight">
    <h3>作業終了: 結果記録</h3>
    <textarea value={result.completedText} onChange={(e) => onChange({ ...result, completedText: e.target.value })} placeholder="実際にできたこと" />
    <textarea value={result.memo} onChange={(e) => onChange({ ...result, memo: e.target.value })} placeholder="メモ" />
    <label>自己評価
      <select value={result.rating ?? ''} onChange={(e) => onChange({ ...result, rating: e.target.value ? Number(e.target.value) as 1|2|3|4|5 : null })}>
        <option value="">未選択</option><option value="1">1</option><option value="2">2</option><option value="3">3</option><option value="4">4</option><option value="5">5</option>
      </select>
    </label>
    <div className="row">
      <button onClick={() => onSave(true)}>保存して休憩へ</button>
      <button onClick={() => onSave(false)}>保存して作業へ</button>
      <button onClick={() => onSkip(true)}>スキップして休憩へ</button>
      <button onClick={() => onSkip(false)}>スキップして作業へ</button>
    </div>
  </section>
);
