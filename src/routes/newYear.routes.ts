import { Router } from "express";
import { quotes } from "../data/quotes.js";
import { getBrazilDateParts, getNewYearCountdown } from "../utils/time.js";

export const newYearRouter = Router();

newYearRouter.get("/", (_request, response) => {
  const { year } = getBrazilDateParts();
  const countdown = getNewYearCountdown();

  response.json({
    success: true,
    data: {
      currentYear: year,
      nextYear: countdown.year,
      message: countdown.reached
        ? `Feliz Ano Novo! Que ${year} seja incrível! 🎆`
        : `A contagem para ${countdown.year} já começou! 🎇`
    }
  });
});

newYearRouter.get("/countdown", (_request, response) => {
  const countdown = getNewYearCountdown();

  response.json({
    success: true,
    data: {
      ...countdown,
      message: countdown.reached
        ? "Feliz Ano Novo! 🎆"
        : "A virada está chegando!"
    }
  });
});

newYearRouter.get("/quotes", (request, response) => {
  const requestedLimit = Number(request.query.limit ?? 1);
  const limit = Number.isFinite(requestedLimit)
    ? Math.min(Math.max(Math.trunc(requestedLimit), 1), quotes.length)
    : 1;

  const shuffled = [...quotes].sort(() => Math.random() - 0.5);

  response.json({
    success: true,
    data: shuffled.slice(0, limit)
  });
});

newYearRouter.get("/stats", (_request, response) => {
  const { year, month, day } = getBrazilDateParts();
  const countdown = getNewYearCountdown();

  response.json({
    success: true,
    data: {
      currentYear: year,
      nextYear: countdown.year,
      isNewYear: month === 1 && day === 1,
      daysUntilNewYear: countdown.days,
      timezone: countdown.timezone
    }
  });
});