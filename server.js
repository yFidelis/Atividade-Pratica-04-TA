const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const fs = require("fs");

const app = express();
const server = http.createServer(app);
const io = new Server(server);

const escudos = JSON.parse(fs.readFileSync("data/escudos.json"));
app.use(express.static("public"));

// Estado
let jogadores = {}; 
let escudoAtual = null;
let tempoRestante = 0;

const INTERVALO = process.env.INTERVALO || 10000;

// Normaliza string (ignorar maiúsculas/acentos)
function normalizar(str) {
  return str
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");
}

// Sorteia escudo
function sortearEscudo() {
  escudoAtual = escudos[Math.floor(Math.random() * escudos.length)];
  tempoRestante = INTERVALO / 1000;
  io.emit("escudo", { url: escudoAtual.url, tempo: tempoRestante });
}

// Timer regressivo
setInterval(() => {
  if (tempoRestante > 0) {
    tempoRestante--;
    io.emit("timer", tempoRestante);
  }
}, 1000);

// Sorteio periódico
setInterval(sortearEscudo, INTERVALO);

io.on("connection", (socket) => {
  console.log("Novo cliente:", socket.id);

  jogadores[socket.id] = { nome: `Jogador-${socket.id.slice(0, 4)}`, pontos: 0 };

  sortearEscudo();
  io.emit("ranking", Object.values(jogadores));

  socket.on("resposta", (resposta) => {
    if (!escudoAtual) return;
    const respostaNorm = normalizar(resposta);
    const nomeNorm = normalizar(escudoAtual.nome);
    const alternativasNorm = escudoAtual.alternativas.map(normalizar);

    if (respostaNorm === nomeNorm || alternativasNorm.includes(respostaNorm)) {
      jogadores[socket.id].pontos += 1;
      socket.emit("feedback", { correto: true, nome: escudoAtual.nome });
      io.emit("ranking", Object.values(jogadores));
    } else {
      socket.emit("feedback", { correto: false, nome: escudoAtual.nome });
    }
  });

  socket.on("disconnect", () => {
    console.log("Jogador saiu:", socket.id);
    delete jogadores[socket.id];
    io.emit("ranking", Object.values(jogadores));
  });
});

server.listen(3000, () => {
  console.log("Servidor em http://localhost:3000");
});
