import React from 'react';
import { MONTHS_NOMINATIVE } from '../data/date';

export function CalendarHeader({ currentMonth, currentYear, onPrevMonth, onNextMonth }) {
  return (
    <div className="calendar-header">
      <button type="button" className="nav-btn" onClick={onPrevMonth} aria-label="Предыдущий месяц">
        ‹
      </button>
      <h2>{MONTHS_NOMINATIVE[currentMonth]} {currentYear}</h2>
      <button type="button" className="nav-btn" onClick={onNextMonth} aria-label="Следующий месяц">
        ›
      </button>
    </div>
  );
}
