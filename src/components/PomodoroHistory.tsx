import { PomodoroHistoryItem } from '../types/pomodoro';

export const PomodoroHistory = ({ history, onDelete, onClear }: { history: PomodoroHistoryItem[]; onDelete: (id: string) => void; onClear: () => void }) => (
  <section className="panel">
    <h3>履歴</h3>
    <button onClick={onClear}>全削除</button>
    {history.map((item) => (
      <article key={item.id} className="historyItem">
        <p>{item.startedAt} - {item.endedAt} ({item.durationMinutes}分)</p>
        <p>目的: {item.objective || 'なし'}</p>
        <p>結果: {item.completedText || 'なし'}</p>
        <p>メモ: {item.memo || 'なし'} / 評価: {item.rating ?? '-'}</p>
        <button onClick={() => onDelete(item.id)}>削除</button>
      </article>
    ))}
  </section>
);
