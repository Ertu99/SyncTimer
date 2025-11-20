import React from 'react';

const Controls = ({
    isRunning,
    onStart,
    onPause,
    onReset,
    workTime,
    restTime,
    onWorkTimeChange,
    onRestTimeChange
}) => {
    return (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '1.5rem', width: '100%' }}>

            {/* Butonlar */}
            <div className="controls">
                {!isRunning ? (
                    <button className="primary" onClick={onStart}>
                        ▶ Başlat
                    </button>
                ) : (
                    <button className="primary" onClick={onPause}>
                        ⏸ Duraklat
                    </button>
                )}
                <button onClick={onReset}>
                    ↺ Sıfırla
                </button>
            </div>

            {/* Ayarlar */}
            <div className="settings">
                <div className="input-group">
                    <label>Çalışma (dk)</label>
                    <input
                        type="number"
                        value={workTime}
                        onChange={(e) => onWorkTimeChange(Number(e.target.value))}
                        disabled={isRunning}
                        min="1"
                    />
                </div>
                <div className="input-group">
                    <label>Dinlenme (dk)</label>
                    <input
                        type="number"
                        value={restTime}
                        onChange={(e) => onRestTimeChange(Number(e.target.value))}
                        disabled={isRunning}
                        min="1"
                    />
                </div>
            </div>

        </div>
    );
};

export default Controls;
