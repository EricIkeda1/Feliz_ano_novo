const BRAZIL_TIMEZONE = "America/Sao_Paulo";

export function getBrazilDateParts(date = new Date()) {
  const parts = new Intl.DateTimeFormat("en-CA", {
    timeZone: BRAZIL_TIMEZONE,
    year: "numeric",
    month: "2-digit",
    day: "2-digit"
  }).formatToParts(date);

  const values = Object.fromEntries(parts.map(({ type, value }) => [type, value]));

  return {
    year: Number(values.year),
    month: Number(values.month),
    day: Number(values.day)
  };
}

export function getNewYearCountdown(now = new Date()) {
  const { year } = getBrazilDateParts(now);
  const nextYear = year + 1;

  // Brasília está no fuso UTC-03:00. Assim, o cálculo não depende do fuso da máquina.
  const target = new Date(Date.UTC(nextYear, 0, 1, 3, 0, 0));
  const remainingMs = Math.max(0, target.getTime() - now.getTime());
  const totalSeconds = Math.floor(remainingMs / 1000);

  return {
    year: nextYear,
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3_600),
    minutes: Math.floor((totalSeconds % 3_600) / 60),
    seconds: totalSeconds % 60,
    timezone: BRAZIL_TIMEZONE,
    reached: remainingMs === 0
  };
}