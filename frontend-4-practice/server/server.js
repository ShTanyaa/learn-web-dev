import { TODAY_DATA, SLOTS_ODD_DAYS, SLOTS_EVEN_DAYS } from './database.js';

const DELAY_MS = 600; // Искусственная задержка сети для отображения состояния загрузки

function delay(ms) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function mockServerPlugin() {
  return {
    name: 'mock-booking-server',
    configureServer(server) {
      server.middlewares.use(async (req, res, next) => {
        if (!req.url.startsWith('/api/')) {
          return next();
        }

        await delay(DELAY_MS);
        const url = new URL(req.url, 'http://localhost');

        res.setHeader('Content-Type', 'application/json; charset=utf-8');

        // Эндпоинт 1: GET /api/booking/today
        if (url.pathname === '/api/booking/today') {
          res.statusCode = 200;
          res.end(JSON.stringify(TODAY_DATA));
          return;
        }

        // Эндпоинт 2: GET /api/slots?day=&month=&year=
        if (url.pathname === '/api/slots') {
          const day = Number(url.searchParams.get('day'));
          const month = Number(url.searchParams.get('month'));
          const year = Number(url.searchParams.get('year'));

          if (!day || Number.isNaN(month) || !year) {
            res.statusCode = 400;
            res.end(JSON.stringify({ message: 'Некорректные параметры даты' }));
            return;
          }

          const slots = day % 2 === 0 ? SLOTS_EVEN_DAYS : SLOTS_ODD_DAYS;
          res.statusCode = 200;
          res.end(
            JSON.stringify({
              date: { day, month, year },
              slots
            })
          );
          return;
        }

        res.statusCode = 404;
        res.end(JSON.stringify({ message: 'Эндпоинт не найден' }));
      });
    }
  };
}
