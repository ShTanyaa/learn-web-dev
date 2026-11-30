export const TODAY_DATA = {
  day: 17,
  month: 9, // 0-индексный (9 = Октябрь)
  year: 2026
};

export const SLOTS_ODD_DAYS = [
  { time: '10:00', available: false },
  { time: '11:30', available: true },
  { time: '13:00', available: true },
  { time: '14:30', available: false },
  { time: '16:00', available: true },
  { time: '17:30', available: true },
  { time: '19:00', available: false },
  { time: '20:30', available: true }
];

export const SLOTS_EVEN_DAYS = [
  { time: '10:00', available: true },
  { time: '12:00', available: true },
  { time: '14:30', available: true },
  { time: '16:00', available: false },
  { time: '18:30', available: true },
  { time: '20:00', available: true }
];
