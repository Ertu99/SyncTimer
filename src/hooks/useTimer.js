import { useState, useEffect, useRef, useCallback } from 'react';
import { saveWorkLog } from '../services/tracker';

const useTimer = (initialWorkMinutes = 25, initialRestMinutes = 5) => {
    const [workMinutes, setWorkMinutes] = useState(initialWorkMinutes);
    const [restMinutes, setRestMinutes] = useState(initialRestMinutes);

    const [timeLeft, setTimeLeft] = useState(initialWorkMinutes * 60);
    const [status, setStatus] = useState('work'); // 'work' | 'rest'
    const [isRunning, setIsRunning] = useState(false);

    // Veri kaydedildiğinde App.jsx'i haberdar etmek için
    const [saveTrigger, setSaveTrigger] = useState(0);

    const timerRef = useRef(null);

    // Timer tamamlandığında çalışacak fonksiyon
    const handleTimerComplete = useCallback(() => {
        clearInterval(timerRef.current);
        setIsRunning(false);

        // Ses çal
        new Audio('https://actions.google.com/sounds/v1/alarms/beep_short.ogg').play().catch(e => console.log("Ses hatası:", e));

        if (status === 'work') {
            // Çalışma bitti, tam süreyi kaydet
            saveWorkLog(workMinutes).then(() => {
                setSaveTrigger(prev => prev + 1);
            });

            // Hemen dinlenmeye geç
            setStatus('rest');
        } else {
            // Dinlenme bitti, çalışmaya geç
            setStatus('work');
        }
    }, [status, workMinutes]);

    // 1. Timer Mantığı
    useEffect(() => {
        if (isRunning && timeLeft > 0) {
            timerRef.current = setInterval(() => {
                setTimeLeft((prev) => prev - 1);
            }, 1000);
        } else if (timeLeft === 0 && isRunning) {
            handleTimerComplete();
        }

        return () => clearInterval(timerRef.current);
    }, [isRunning, timeLeft, handleTimerComplete]);

    // 2. Durum Değiştiğinde Süreyi Sıfırla
    useEffect(() => {
        if (status === 'work') {
            setTimeLeft(workMinutes * 60);
        } else {
            setTimeLeft(restMinutes * 60);
        }
    }, [status, workMinutes, restMinutes]);

    // 3. Ayarlar Değiştiğinde Süreyi Güncelle (Sadece çalışmıyorken)
    useEffect(() => {
        if (status === 'work' && !isRunning) {
            setTimeLeft(workMinutes * 60);
        }
    }, [workMinutes]);

    useEffect(() => {
        if (status === 'rest' && !isRunning) {
            setTimeLeft(restMinutes * 60);
        }
    }, [restMinutes]);

    const startTimer = () => setIsRunning(true);
    const pauseTimer = () => setIsRunning(false);

    const resetTimer = () => {
        setIsRunning(false);

        // Eğer çalışma modundaysak ve süre ilerlediyse, geçen süreyi kaydet
        if (status === 'work') {
            const totalSeconds = workMinutes * 60;
            const elapsedSeconds = totalSeconds - timeLeft;

            // En az 1 dakika (60 saniye) geçtiyse kaydet
            if (elapsedSeconds >= 60) {
                const elapsedMinutes = Math.floor(elapsedSeconds / 60);
                saveWorkLog(elapsedMinutes).then(() => {
                    setSaveTrigger(prev => prev + 1);
                });
            }
        }

        // Süreyi başa sar
        if (status === 'work') {
            setTimeLeft(workMinutes * 60);
        } else {
            setTimeLeft(restMinutes * 60);
        }
    };

    const toggleStatus = () => {
        setIsRunning(false);
        const newStatus = status === 'work' ? 'rest' : 'work';
        setStatus(newStatus);
    };

    return {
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
    };
};

export default useTimer;
