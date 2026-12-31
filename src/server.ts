import express from "express";
import { newYearRouter } from "./routes/newYear.routes.js";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.get("/", (_request, response) => {
  response.json({
    name: "New Year API",
    description: "Uma API simples para celebrar a chegada de um novo ano.",
    version: "1.0.0",
    endpoints: [
      "GET /api/new-year",
      "GET /api/new-year/countdown",
      "GET /api/new-year/quotes",
      "GET /api/new-year/stats"
    ]
  });
});

app.use("/api/new-year", newYearRouter);

app.use((_request, response) => {
  response.status(404).json({
    success: false,
    error: "Endpoint não encontrado."
  });
});

app.listen(PORT, () => {
  console.log(`🎆 New Year API rodando em http://localhost:${PORT}`);
});