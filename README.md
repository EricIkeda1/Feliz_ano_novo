# 🎆 Feliz Ano Novo

Uma pequena API desenvolvida com **Node.js, Express e TypeScript** para celebrar a chegada de um novo ano. O projeto funciona exclusivamente no backend, sem interface gráfica.

## Tecnologias utilizadas

- Node.js
- TypeScript
- Express
- tsx

## Requisitos

- Node.js 20 ou superior
- npm

## Instalação

```bash
npm install
```

## Executar em desenvolvimento

```bash
npm run dev
```

A API ficará disponível em `http://localhost:3000`.

## Rotas disponíveis

| Método | Rota | Descrição |
| --- | --- | --- |
| GET | `/` | Informações da API |
| GET | `/api/new-year` | Mensagem de Ano Novo |
| GET | `/api/new-year/countdown` | Contagem regressiva |
| GET | `/api/new-year/quotes` | Frases aleatórias |
| GET | `/api/new-year/quotes?limit=3` | Retorna até três frases |
| GET | `/api/new-year/stats` | Estatísticas da virada |

## Compilação e execução

```bash
npm run build
npm start
```

## Verificar os tipos

```bash
npm run typecheck
```

## Fuso horário

A contagem regressiva considera o horário de Brasília (`America/Sao_Paulo`).

---

Desenvolvido para celebrar novos começos. 
