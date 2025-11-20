import React from 'react';

const TimerDisplay = ({ timeLeft, totalTime, status, onToggleStatus }) => {
    // Dakika ve saniyeyi hesapla
    const minutes = Math.floor(timeLeft / 60);
    const seconds = timeLeft % 60;

    // 00:00 formatı
    const formattedTime = `${minutes.toString().padStart(2, '0')}:${seconds.toString().padStart(2, '0')}`;

    // İlerleme çubuğu hesaplama (Tersi yönde azalacak)
    // Toplam süreye göre kalan sürenin oranı
    // Ancak CSS ile basit bir border-radius trick'i yerine SVG kullanmak daha doğru olurdu ama
    // şimdilik basit CSS ile idare edelim veya sadece metin gösterelim.
    // CSS'deki .timer-progress rotate mantığı biraz karmaşık olabilir,
    // basitlik adına şimdilik sadece metin ve statik daire yapalım.
    // İleride SVG circle ile dinamik progress bar ekleriz.

    return (
        <div className="timer-wrapper">
            <div className="timer-circle"></div>
            {/* Progress bar buraya eklenebilir (SVG) */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', zIndex: 2 }}>
                <div className="time-text">{formattedTime}</div>
                <div
                    className="status-text"
                    onClick={onToggleStatus}
                    style={{ cursor: 'pointer', textDecoration: 'underline', textUnderlineOffset: '4px' }}
                    title="Modu değiştirmek için tıklayın"
                >
                    {status === 'work' ? 'Çalışma' : 'Dinlenme'}
                </div>
            </div>
        </div>
    );
};

export default TimerDisplay;
