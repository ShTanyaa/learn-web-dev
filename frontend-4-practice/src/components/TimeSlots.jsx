import React from 'react';
import { MONTHS_GENITIVE } from '../data/date';

export function TimeSlots({ selectedDate, slots, loading, error, selectedTime, onSelectTime }) {
  return (
    <section className="card slots-card">
      <h2>Доступное время</h2>
      <p className="slots-hint">
        {selectedDate
          ? `Свободные окна на ${selectedDate.getDate()} ${MONTHS_GENITIVE[selectedDate.getMonth()]}:`
          : 'Выберите дату в календаре'}
      </p>

      {loading && <div className="slots-state">Загрузка слотов…</div>}
      {error && !loading && <div className="slots-state error">{error}</div>}

      {!loading && !error && (
        <div className="slots-grid">
          {slots.map((slot) => (
            <button
              key={slot.time}
              type="button"
              disabled={!slot.available}
              className={`slot-btn ${!slot.available ? 'busy' : ''} ${
                selectedTime === slot.time ? 'selected' : ''
              }`}
              onClick={() => onSelectTime(slot.time)}
            >
              {slot.time}
            </button>
          ))}
        </div>
      )}
    </section>
  );
}
