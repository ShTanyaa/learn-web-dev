// === 1. ДАННЫЕ И КОНСТАНТЫ ===
const MONTHS_NOMINATIVE = [
    'Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь',
    'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'
];

const MONTHS_GENITIVE = [
    'января', 'февраля', 'марта', 'апреля', 'мая', 'июня',
    'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'
];

const DAYS_OF_WEEK = [
    'Воскресенье', 'Понедельник', 'Вторник', 'Среда', 'Четверг', 'Пятница', 'Суббота'
];

const DEFAULT_SLOTS = ['10:00', '11:30', '13:00', '14:30', '16:00', '17:30', '19:00', '20:30'];

const TODAY = new Date();
TODAY.setHours(0, 0, 0, 0);

// === 2. СОСТОЯНИЕ ПРИЛОЖЕНИЯ ===
const state = {
    currentMonth: TODAY.getMonth(),
    currentYear: TODAY.getFullYear(),
    selectedDate: new Date(TODAY),
    selectedTime: null,
    slots: DEFAULT_SLOTS
};

// === 3. ЧИСТЫЕ ФУНКЦИИ ===
function compareDates(date1, date2) {
    const d1 = new Date(date1.getFullYear(), date1.getMonth(), date1.getDate());
    const d2 = new Date(date2.getFullYear(), date2.getMonth(), date2.getDate());
    if (d1.getTime() < d2.getTime()) return -1;
    if (d1.getTime() > d2.getTime()) return 1;
    return 0;
}

function isDateSelectable(day, month, year, today) {
    const candidate = new Date(year, month, day);
    return compareDates(candidate, today) >= 0;
}

function buildCalendarGrid(year, month) {
    const firstDayOfMonth = new Date(year, month, 1);
    const daysInMonth = new Date(year, month + 1, 0).getDate();
    let startWeekday = firstDayOfMonth.getDay() - 1;
    if (startWeekday < 0) startWeekday = 6;

    const cells = [];
    for (let i = 0; i < startWeekday; i++) {
        cells.push(null);
    }
    for (let day = 1; day <= daysInMonth; day++) {
        cells.push(day);
    }
    return cells;
}

function getSlotsForDay(day) {
    if (day % 2 === 0) {
        return ['10:00', '12:00', '14:30', '16:00', '18:30', '20:00'];
    }
    return DEFAULT_SLOTS;
}

// === 4. РЕНДЕР ===
function renderCalendar() {
    const monthLabel = document.getElementById('month-year-label');
    const daysContainer = document.getElementById('calendar-days');

    monthLabel.textContent = `${MONTHS_NOMINATIVE[state.currentMonth]} ${state.currentYear}`;
    const cells = buildCalendarGrid(state.currentYear, state.currentMonth);

    let html = '';
    cells.forEach(day => {
        if (day === null) {
            html += `<div class="day-cell empty"></div>`;
            return;
        }

        const selectable = isDateSelectable(day, state.currentMonth, state.currentYear, TODAY);
        const cellDate = new Date(state.currentYear, state.currentMonth, day);
        const isSelected = state.selectedDate && compareDates(cellDate, state.selectedDate) === 0;

        const classes = ['day-cell'];
        if (!selectable) classes.push('disabled');
        if (isSelected) classes.push('selected');

        html += `<button type="button" class="${classes.join(' ')}" data-day="${day}" ${!selectable ? 'disabled' : ''}>${day}</button>`;
    });

    daysContainer.innerHTML = html;

    daysContainer.querySelectorAll('.day-cell:not(.disabled):not(.empty)').forEach(btn => {
        btn.addEventListener('click', onDayClick);
    });
}

function renderTimeSlots() {
    const slotsContainer = document.getElementById('time-slots');
    const hintEl = document.getElementById('slots-date-hint');

    if (!state.selectedDate) {
        hintEl.textContent = 'Выберите дату в календаре';
        slotsContainer.innerHTML = '';
        return;
    }

    const day = state.selectedDate.getDate();
    const monthName = MONTHS_GENITIVE[state.selectedDate.getMonth()];
    hintEl.textContent = `Свободные окна на ${day} ${monthName}:`;

    let html = '';
    state.slots.forEach(time => {
        const isSelected = state.selectedTime === time;
        html += `<button type="button" class="slot-btn ${isSelected ? 'selected' : ''}" data-time="${time}">${time}</button>`;
    });

    slotsContainer.innerHTML = html;

    slotsContainer.querySelectorAll('.slot-btn').forEach(btn => {
        btn.addEventListener('click', onTimeSlotClick);
    });
}

function updateBottomBar() {
    const summaryEl = document.getElementById('bottom-summary');
    const nextBtn = document.getElementById('next-step-btn');

    if (!state.selectedDate) {
        summaryEl.textContent = 'Дата и время не выбраны';
        nextBtn.disabled = true;
        return;
    }

    const weekday = DAYS_OF_WEEK[state.selectedDate.getDay()];
    const day = state.selectedDate.getDate();
    const month = MONTHS_GENITIVE[state.selectedDate.getMonth()];
    const year = state.selectedDate.getFullYear();

    if (state.selectedTime) {
        summaryEl.textContent = `${weekday}, ${day} ${month} ${year} • ${state.selectedTime}`;
        nextBtn.disabled = false;
    } else {
        summaryEl.textContent = `${weekday}, ${day} ${month} ${year} • выберите время`;
        nextBtn.disabled = true;
    }
}

// === 5. ОБРАБОТЧИКИ СОБЫТИЙ ===
function onDayClick(event) {
    const day = Number(event.currentTarget.dataset.day);
    state.selectedDate = new Date(state.currentYear, state.currentMonth, day);
    state.selectedTime = null;
    state.slots = getSlotsForDay(day);

    renderCalendar();
    renderTimeSlots();
    updateBottomBar();
}

function onTimeSlotClick(event) {
    state.selectedTime = event.currentTarget.dataset.time;
    renderTimeSlots();
    updateBottomBar();
}

function setupMonthNavigation() {
    document.getElementById('prev-month').addEventListener('click', () => {
        if (state.currentMonth === 0) {
            state.currentMonth = 11;
            state.currentYear -= 1;
        } else {
            state.currentMonth -= 1;
        }
        renderCalendar();
    });

    document.getElementById('next-month').addEventListener('click', () => {
        if (state.currentMonth === 11) {
            state.currentMonth = 0;
            state.currentYear += 1;
        } else {
            state.currentMonth += 1;
        }
        renderCalendar();
    });

    document.getElementById('next-step-btn').addEventListener('click', () => {
        const summary = document.getElementById('bottom-summary').textContent;
        alert(`Вы записаны в барбершоп «Бритва»!\nДетали: ${summary}`);
    });
}

// === 6. ИНИЦИАЛИЗАЦИЯ ===
function init() {
    state.slots = getSlotsForDay(state.selectedDate.getDate());
    renderCalendar();
    renderTimeSlots();
    updateBottomBar();
    setupMonthNavigation();
}

document.addEventListener('DOMContentLoaded', init);
