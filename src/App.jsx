import React from 'react';
import './App.css';
import TimerDisplay from './components/TimerDisplay';
import Controls from './components/Controls';
import HistoryModal from './components/HistoryModal';
import useTimer from './hooks/useTimer';
import { getDailyTotal } from './services/tracker';
import { useEffect, useState } from 'react';

function App() {
  const {
    timeLeft,
    status,
    isRunning,
    workMinutes,
    restMinutes,
    setWorkMinutes,
    setRestMinutes,
    startTimer,
    pauseTimer,
    resetTimer,
    toggleStatus,
    saveTrigger
  } = useTimer(25, 5);

  const [dailyTotal, setDailyTotal] = useState(0);
  const [showHistory, setShowHistory] = useState(false);

  // Uygulama açıldığında ve veri kaydedildiğinde (saveTrigger) toplamı güncelle
  useEffect(() => {
    console.log("App.jsx: Veri güncelleniyor...");
    getDailyTotal().then(total => {
      console.log("App.jsx: Yeni toplam:", total);
      setDailyTotal(total);
    });
  }, [saveTrigger, status]); // saveTrigger değişince de güncelle

  return (
    <div className="container">
      <h1>Pomodoro</h1>
      <div style={{ display: 'flex', gap: '1rem', alignItems: 'center', marginBottom: '1rem' }}>
        <div style={{ fontSize: '0.9rem', opacity: 0.7 }}>
          Bugün Toplam: {dailyTotal} dk
        </div>
        <button onClick={() => setShowHistory(true)} className="history-btn">
          Geçmiş
        </button>
      </div>

      <TimerDisplay
        timeLeft={timeLeft}
        totalTime={status === 'work' ? workMinutes * 60 : restMinutes * 60}
        status={status}
        onToggleStatus={toggleStatus}
      />

      <Controls
        isRunning={isRunning}
        onStart={startTimer}
        onPause={pauseTimer}
        onReset={resetTimer}
        workTime={workMinutes}
        restTime={restMinutes}
        onWorkTimeChange={setWorkMinutes}
        onRestTimeChange={setRestMinutes}
      />

      <HistoryModal
        isOpen={showHistory}
        onClose={() => setShowHistory(false)}
      />
    </div>
  );
}

export default App;
