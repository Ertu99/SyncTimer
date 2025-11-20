import { db } from '../firebase/config';
import { collection, addDoc, query, where, getDocs, Timestamp, setDoc, doc } from "firebase/firestore";

// Koleksiyon adı
const COLLECTION_NAME = 'work_logs';

// Çalışma süresini kaydet
export const saveWorkLog = async (minutes) => {
    try {
        // Tarih bilgisini gün bazında tutmak için (saat bilgisini sıfırla)
        const today = new Date();
        today.setHours(0, 0, 0, 0);

        // Veriyi hazırla
        const logData = {
            date: Timestamp.fromDate(today),
            duration: minutes,
            createdAt: Timestamp.now(),
            // İleride kullanıcı ID'si de eklenebilir: userId: '...'
        };

        // Firestore'a ekle
        const docRef = await addDoc(collection(db, COLLECTION_NAME), logData);
        console.log("Kayıt eklendi ID: ", docRef.id);
        return true;
    } catch (e) {
        console.error("Kayıt hatası: ", e);
        alert("Veri kaydedilemedi! Lütfen Firebase kurallarını kontrol edin.\n\nHata: " + e.message);
        return false;
    }
};

// Belirli bir tarihteki toplam çalışma süresini getir
export const getDailyTotal = async (date = new Date()) => {
    try {
        const startOfDay = new Date(date);
        startOfDay.setHours(0, 0, 0, 0);

        const endOfDay = new Date(date);
        endOfDay.setHours(23, 59, 59, 999);

        // Sorgu oluştur
        console.log("Veri çekiliyor...", startOfDay, endOfDay);
        const q = query(
            collection(db, COLLECTION_NAME),
            where("createdAt", ">=", Timestamp.fromDate(startOfDay)),
            where("createdAt", "<=", Timestamp.fromDate(endOfDay))
        );

        const querySnapshot = await getDocs(q);
        console.log("Veri çekildi, döküman sayısı:", querySnapshot.size);

        let totalMinutes = 0;
        querySnapshot.forEach((doc) => {
            console.log("Döküman verisi:", doc.data());
            totalMinutes += doc.data().duration;
        });

        console.log("Hesaplanan toplam:", totalMinutes);
        return totalMinutes;
    } catch (e) {
        console.error("Veri çekme hatası: ", e);
        return 0;
    }
};

// Son 30 günün geçmişini getir
export const getHistory = async () => {
    try {
        const endDate = new Date();
        const startDate = new Date();
        startDate.setDate(startDate.getDate() - 30); // Son 30 gün

        const q = query(
            collection(db, COLLECTION_NAME),
            where("createdAt", ">=", Timestamp.fromDate(startDate)),
            where("createdAt", "<=", Timestamp.fromDate(endDate))
        );

        const querySnapshot = await getDocs(q);
        const historyMap = {};

        querySnapshot.forEach((doc) => {
            const data = doc.data();
            // Tarihi lokal saate çevir
            const localDate = data.date.toDate();

            // YYYY-MM-DD formatını lokal saate göre al
            const year = localDate.getFullYear();
            const month = String(localDate.getMonth() + 1).padStart(2, '0');
            const day = String(localDate.getDate()).padStart(2, '0');
            const dateKey = `${year}-${month}-${day}`;

            if (!historyMap[dateKey]) {
                historyMap[dateKey] = 0;
            }
            historyMap[dateKey] += data.duration;
        });

        return historyMap;
    } catch (e) {
        console.error("Geçmiş verisi çekme hatası:", e);
        return {};
    }
};

// Notları getir
export const getDailyNotes = async () => {
    try {
        const querySnapshot = await getDocs(collection(db, 'daily_notes'));
        const notesMap = {};
        querySnapshot.forEach((doc) => {
            notesMap[doc.id] = doc.data().note;
        });
        return notesMap;
    } catch (e) {
        console.error("Notları çekme hatası:", e);
        return {};
    }
};

// Not kaydet
export const saveDailyNote = async (dateKey, note) => {
    try {
        // dateKey: "2023-11-20" formatında olmalı
        await setDoc(doc(db, 'daily_notes', dateKey), {
            note: note,
            updatedAt: Timestamp.now()
        });
        return true;
    } catch (e) {
        console.error("Not kaydetme hatası:", e);
        alert("Not kaydedilemedi: " + e.message);
        return false;
    }
};
