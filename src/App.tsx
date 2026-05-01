import { ModeSelector } from './components/ModeSelector';
import { ObjectiveInput } from './components/ObjectiveInput';
import { PomodoroHistory } from './components/PomodoroHistory';
import { ResultForm } from './components/ResultForm';
import { SettingsPanel } from './components/SettingsPanel';
import { TimerControls } from './components/TimerControls';
import { TimerDisplay } from './components/TimerDisplay';
import { usePomodoroTimer } from './hooks/usePomodoroTimer';

function App() {
  const timer = usePomodoroTimer();

  return (
    <main className="container">
      <h1>Pomodoro Purpose Tracker</h1>
      <p>完了ポモドーロ: {timer.pomodoroCount}</p>
      <ModeSelector mode={timer.mode} onChange={timer.changeMode} />
      <TimerDisplay mode={timer.mode} timeLeftSeconds={timer.timeLeftSeconds} />
      <TimerControls isRunning={timer.isRunning} onStart={timer.start} onPause={timer.pause} onReset={timer.reset} />
      <ObjectiveInput objective={timer.currentSession.objective} onChange={timer.updateObjective} />
      {timer.isAwaitingResult && (
        <ResultForm
          result={timer.resultDraft}
          onChange={timer.setResultDraft}
          onSave={(goBreak) => timer.finishResult(timer.resultDraft, goBreak)}
          onSkip={timer.skipResult}
        />
      )}
      <SettingsPanel settings={timer.settings} onChange={timer.updateSettings} />
      <PomodoroHistory history={timer.history} onDelete={timer.removeHistoryItem} onClear={timer.clearHistory} />
    </main>
  );
}

export default App;
