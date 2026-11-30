import React from 'react';
import { MONTHS_GENITIVE } from '../data/date';

export function TimeSlots({ selectedDate, slots, selectedTime, onSelectTime }) {
  return (
    <section className="card slots-card">
      <h2>Доступное время</h2>
      <p className="slots-hint">
        {selectedDate
          ? `Свободные окна на ${selectedDate.getDate()} ${MONTHS_GENITIVE[selectedDate.getMonth()]}:`
          : 'Выберите дату в календаре'}
      </p>
      <div className="slots-grid">
        {slots.map((time) => (
          <button
            key={time}
            type="button"
            className={`slot-btn ${selectedTime === time ? 'selected' : ''}`}
            onClick={() => onSelectTime(time)}
          >
            {time}
          </button>
        ))}
      </div>
    </section>
  );
}
