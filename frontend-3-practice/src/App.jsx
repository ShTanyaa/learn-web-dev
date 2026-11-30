import React, { useState } from 'react';
import { CalendarHeader } from './components/CalendarHeader';
import { CalendarGrid } from './components/CalendarGrid';
import { TimeSlots } from './components/TimeSlots';
import { BookingBottomBar } from './components/BookingBottomBar';
import { getSlotsForDay, DAYS_OF_WEEK, MONTHS_GENITIVE } from './data/date';

const TODAY = new Date();
TODAY.setHours(0, 0, 0, 0);

export default function App() {
  const [currentMonth, setCurrentMonth] = useState(TODAY.getMonth());
  const [currentYear, setCurrentYear] = useState(TODAY.getFullYear());
  const [selectedDate, setSelectedDate] = useState(TODAY);
  const [selectedTime, setSelectedTime] = useState(null);
  const [slots, setSlots] = useState(() => getSlotsForDay(TODAY.getDate()));

  const handlePrevMonth = () => {
    if (currentMonth === 0) {
      setCurrentMonth(11);
      setCurrentYear((prev) => prev - 1);
    } else {
      setCurrentMonth((prev) => prev - 1);
    }
  };

  const handleNextMonth = () => {
    if (currentMonth === 11) {
      setCurrentMonth(0);
      setCurrentYear((prev) => prev + 1);
    } else {
      setCurrentMonth((prev) => prev + 1);
    }
  };

  const handleSelectDay = (day) => {
    const nextDate = new Date(currentYear, currentMonth, day);
    setSelectedDate(nextDate);
    setSelectedTime(null); // Сбрасываем выбранное время при смене дня
    setSlots(getSlotsForDay(day));
  };

  const handleConfirm = () => {
    const weekday = DAYS_OF_WEEK[selectedDate.getDay()];
    const day = selectedDate.getDate();
    const month = MONTHS_GENITIVE[selectedDate.getMonth()];
    const year = selectedDate.getFullYear();
    alert(`Вы записаны в барбершоп «Бритва»!\nДетали: ${weekday}, ${day} ${month} ${year} • ${selectedTime}`);
  };

  return (
    <>
      <header className="header">
        <div className="container header-inner">
          <div className="logo">БРИТВА • Барбершоп</div>
          <div className="steps">Шаг 3 из 4: Дата и время</div>
        </div>
      </header>

      <main className="container main-content">
        <h1>Выберите дату и время визита</h1>
        <p className="subtitle">Мастер: Дмитрий • Мужская стрижка (1 500 ₽)</p>

        <div className="booking-grid">
          <section className="card calendar-card">
            <CalendarHeader
              currentMonth={currentMonth}
              currentYear={currentYear}
              onPrevMonth={handlePrevMonth}
              onNextMonth={handleNextMonth}
            />
            <CalendarGrid
              currentMonth={currentMonth}
              currentYear={currentYear}
              selectedDate={selectedDate}
              today={TODAY}
              onSelectDay={handleSelectDay}
            />
          </section>

          <TimeSlots
            selectedDate={selectedDate}
            slots={slots}
            selectedTime={selectedTime}
            onSelectTime={setSelectedTime}
          />
        </div>
      </main>

      <BookingBottomBar
        selectedDate={selectedDate}
        selectedTime={selectedTime}
        onConfirm={handleConfirm}
      />
    </>
  );
}
