import React from 'react';
import { buildCalendarGrid, compareDates, isDateSelectable } from '../data/date';

const WEEKDAYS = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];

export function CalendarGrid({ currentMonth, currentYear, selectedDate, todayDate, onSelectDay }) {
  const cells = buildCalendarGrid(currentYear, currentMonth);

  return (
    <>
      <div className="weekdays-grid">
        {WEEKDAYS.map((dayName) => (
          <div key={dayName}>{dayName}</div>
        ))}
      </div>
      <div className="days-grid">
        {cells.map((day, index) => {
          if (day === null) {
            return <div key={`empty-${index}`} className="day-cell empty" />;
          }

          const selectable = isDateSelectable(day, currentMonth, currentYear, todayDate);
          const cellDate = new Date(currentYear, currentMonth, day);
          const isSelected = selectedDate && compareDates(cellDate, selectedDate) === 0;

          const classNames = ['day-cell'];
          if (!selectable) classNames.push('disabled');
          if (isSelected) classNames.push('selected');

          return (
            <button
              key={`day-${day}`}
              type="button"
              className={classNames.join(' ')}
              disabled={!selectable}
              onClick={() => onSelectDay(day)}
            >
              {day}
            </button>
          );
        })}
      </div>
    </>
  );
}
