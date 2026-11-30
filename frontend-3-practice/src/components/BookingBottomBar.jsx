import React from 'react';
import { DAYS_OF_WEEK, MONTHS_GENITIVE } from '../data/date';

export function BookingBottomBar({ selectedDate, selectedTime, onConfirm }) {
  let summaryText = 'Дата и время не выбраны';

  if (selectedDate) {
    const weekday = DAYS_OF_WEEK[selectedDate.getDay()];
    const day = selectedDate.getDate();
    const month = MONTHS_GENITIVE[selectedDate.getMonth()];
    const year = selectedDate.getFullYear();

    summaryText = selectedTime
      ? `${weekday}, ${day} ${month} ${year} • ${selectedTime}`
      : `${weekday}, ${day} ${month} ${year} • выберите время`;
  }

  return (
    <footer className="bottom-bar">
      <div className="container bottom-bar-inner">
        <div className="summary-info">
          <span className="summary-label">Выбранное время:</span>
          <strong>{summaryText}</strong>
        </div>
        <button
          type="button"
          className="primary-btn"
          disabled={!selectedDate || !selectedTime}
          onClick={onConfirm}
        >
          Далее
        </button>
      </div>
    </footer>
  );
}
