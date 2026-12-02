const express = require("express");
const cors = require("cors");
const propostasRoutes = require("./routes/propostas");

const app = express();
const PORTA = 3000;

app.use(cors());
app.use(express.json());

app.get("/api/saude", (req, res) => {
  res.json({ status: "ok" });
});

app.use("/api/propostas", propostasRoutes);

app.use((req, res) => {
  res.status(404).json({ erro: "Rota não encontrada." });
});

app.use((erro, req, res, next) => {
  console.error(erro);
  res.status(500).json({ erro: "Erro interno do servidor." });
});

app.listen(PORTA, () => {
  console.log(`Servidor rodando em http://localhost:${PORTA}`);
});