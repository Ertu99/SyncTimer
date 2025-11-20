import React, { useState, useEffect } from 'react';
import { getHistory, getDailyNotes, saveDailyNote } from '../services/tracker';

const HistoryModal = ({ isOpen, onClose }) => {
    const [history, setHistory] = useState({});
    const [notes, setNotes] = useState({});
    const [editingDate, setEditingDate] = useState(null);
    const [editNote, setEditNote] = useState('');

    useEffect(() => {
        if (isOpen) {
            loadData();
        }
    }, [isOpen]);

    const loadData = async () => {
        const historyData = await getHistory();
        const notesData = await getDailyNotes();
        setHistory(historyData);
        setNotes(notesData);
    };

    const handleSaveNote = async (dateKey) => {
        const success = await saveDailyNote(dateKey, editNote);
        if (success) {
            setNotes({ ...notes, [dateKey]: editNote });
            setEditingDate(null);
            setEditNote('');
        }
    };

    const handleEditClick = (dateKey) => {
        setEditingDate(dateKey);
        setEditNote(notes[dateKey] || '');
    };

    const formatDate = (dateKey) => {
        const [year, month, day] = dateKey.split('-');
        const months = ['Ocak', 'Şubat', 'Mart', 'Nisan', 'Mayıs', 'Haziran',
            'Temmuz', 'Ağustos', 'Eylül', 'Ekim', 'Kasım', 'Aralık'];
        return `${parseInt(day)} ${months[parseInt(month) - 1]}`;
    };

    if (!isOpen) return null;

    // Tarihleri sırala (en yeni en üstte)
    const sortedDates = Object.keys(history).sort((a, b) => b.localeCompare(a));

    return (
        <div className="modal-overlay" onClick={onClose}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
                <div className="modal-header">
                    <h2>Çalışma Geçmişi</h2>
                    <button className="close-btn" onClick={onClose}>×</button>
                </div>

                <div className="modal-body">
                    <table className="history-table">
                        <thead>
                            <tr>
                                <th>Tarih</th>
                                <th>Süre (dk)</th>
                                <th>Not</th>
                            </tr>
                        </thead>
                        <tbody>
                            {sortedDates.length === 0 ? (
                                <tr>
                                    <td colSpan="3" style={{ textAlign: 'center', opacity: 0.6 }}>
                                        Henüz kayıt yok
                                    </td>
                                </tr>
                            ) : (
                                sortedDates.map((dateKey) => (
                                    <tr key={dateKey}>
                                        <td>{formatDate(dateKey)}</td>
                                        <td>{history[dateKey]}</td>
                                        <td>
                                            {editingDate === dateKey ? (
                                                <div style={{ display: 'flex', gap: '8px' }}>
                                                    <input
                                                        type="text"
                                                        value={editNote}
                                                        onChange={(e) => setEditNote(e.target.value)}
                                                        placeholder="Not ekleyin..."
                                                        style={{ flex: 1, padding: '4px 8px' }}
                                                    />
                                                    <button onClick={() => handleSaveNote(dateKey)} className="save-btn">
                                                        Kaydet
                                                    </button>
                                                    <button onClick={() => setEditingDate(null)} className="cancel-btn">
                                                        İptal
                                                    </button>
                                                </div>
                                            ) : (
                                                <div
                                                    onClick={() => handleEditClick(dateKey)}
                                                    style={{ cursor: 'pointer', minHeight: '20px' }}
                                                >
                                                    {notes[dateKey] || '—'}
                                                </div>
                                            )}
                                        </td>
                                    </tr>
                                ))
                            )}
                        </tbody>
                    </table>
                </div>
            </div>
        </div>
    );
};

export default HistoryModal;
