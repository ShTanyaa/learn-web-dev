import React, { useState, useEffect } from 'react';
import { fetchToday, fetchSlots } from './api';
import { CalendarHeader } from './components/CalendarHeader';
import { CalendarGrid } from './components/CalendarGrid';
import { TimeSlots } from './components/TimeSlots';
import { BookingBottomBar } from './components/BookingBottomBar';
import { DAYS_OF_WEEK, MONTHS_GENITIVE } from './data/date';

export default function App() {
  // Состояние загрузки "сегодня"
  const [todayDate, setTodayDate] = useState(null);
  const [todayLoading, setTodayLoading] = useState(true);
  const [todayError, setTodayError] = useState(null);

  // Состояние календаря
  const [currentMonth, setCurrentMonth] = useState(0);
  const [currentYear, setCurrentYear] = useState(2026);
  const [selectedDate, setSelectedDate] = useState(null);
  const [selectedTime, setSelectedTime] = useState(null);

  // Состояние загрузки слотов
  const [slots, setSlots] = useState([]);
  const [slotsLoading, setSlotsLoading] = useState(false);
  const [slotsError, setSlotsError] = useState(null);

  // Шаг 1. Загружаем "сегодня" при открытии страницы
  useEffect(() => {
    let isCancelled = false;

    async function loadToday() {
      setTodayLoading(true);
      setTodayError(null);
      try {
        const data = await fetchToday();
        if (isCancelled) return;

        const serverToday = new Date(data.year, data.month, data.day);
        setTodayDate(serverToday);
        setCurrentMonth(data.month);
        setCurrentYear(data.year);
        setSelectedDate(serverToday);
      } catch (err) {
        if (!isCancelled) {
          setTodayError(err.message || 'Ошибка при загрузке календаря');
        }
      } finally {
        if (!isCancelled) {
          setTodayLoading(false);
        }
      }
    }

    loadToday();
    return () => {
      isCancelled = true;
    };
  }, []);

  // Шаг 2. Загружаем слоты при смене выбранного дня (с защитой от гонок запросов)
  useEffect(() => {
    if (!selectedDate) return;

    let isCurrentRequest = true;
    const targetDay = selectedDate.getDate();
    const targetMonth = selectedDate.getMonth();
    const targetYear = selectedDate.getFullYear();

    async function loadSlots() {
      setSlotsLoading(true);
      setSlotsError(null);
      try {
        const data = await fetchSlots({
          day: targetDay,
          month: targetMonth,
          year: targetYear
        });

        // Защита от гонок: проверяем, что ответ пришёл именно для текущего выбранного дня
        if (
          !isCurrentRequest ||
          data.date.day !== targetDay ||
          data.date.month !== targetMonth ||
          data.date.year !== targetYear
        ) {
          return;
        }

        setSlots(data.slots);
      } catch (err) {
        if (isCurrentRequest) {
          setSlotsError(err.message || 'Ошибка загрузки слотов');
          setSlots([]);
        }
      } finally {
        if (isCurrentRequest) {
          setSlotsLoading(false);
        }
      }
    }

    loadSlots();
    return () => {
      isCurrentRequest = false;
    };
  }, [selectedDate]);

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
    setSelectedTime(null);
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

        {todayLoading && <div className="status-box">Загрузка…</div>}
        {todayError && !todayLoading && <div className="status-box error">{todayError}</div>}

        {!todayLoading && !todayError && todayDate && (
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
                todayDate={todayDate}
                onSelectDay={handleSelectDay}
              />
            </section>

            <TimeSlots
              selectedDate={selectedDate}
              slots={slots}
              loading={slotsLoading}
              error={slotsError}
              selectedTime={selectedTime}
              onSelectTime={setSelectedTime}
            />
          </div>
        )}
      </main>

      <BookingBottomBar
        selectedDate={selectedDate}
        selectedTime={selectedTime}
        onConfirm={handleConfirm}
      />
    </>
  );
}
