export const TimerControls = ({ isRunning, onStart, onPause, onReset }: { isRunning: boolean; onStart: () => void; onPause: () => void; onReset: (keepObjective: boolean) => void }) => (
  <section className="panel row">
    <button onClick={onStart}>Start</button>
    <button onClick={onPause}>Pause</button>
    <button onClick={() => onReset(true)}>Reset(目的維持)</button>
    <button onClick={() => onReset(false)}>Reset(目的クリア)</button>
    <span>{isRunning ? '実行中' : '停止中'}</span>
  </section>
);
