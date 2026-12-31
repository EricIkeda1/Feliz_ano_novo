import express from "express";
import { newYearRouter } from "./routes/newYear.routes.js";

const app = express();
const PORT = Number(process.env.PORT) || 3000;

app.use(express.json());

app.get("/", (_request, response) => {
  response.json({
    nome: "API de Ano Novo",
    descricao: "Uma API simples para celebrar a chegada de um novo ano.",
    versao: "1.0.0",
    rotas: [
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
    sucesso: false,
    erro: "Rota não encontrada."
  });
});

app.listen(PORT, () => {
  console.log(`🎆 API de Ano Novo disponível em http://localhost:${PORT}`);
});