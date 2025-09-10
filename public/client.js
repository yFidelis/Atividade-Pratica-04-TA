const socket = io();
const img = document.getElementById("escudo");
const btn = document.getElementById("enviar");
const input = document.getElementById("resposta");
const feedback = document.getElementById("feedback");
const rankingUl = document.getElementById("ranking");
const timerEl = document.getElementById("timer");

// Novo escudo
socket.on("escudo", (data) => {
  img.src = data.url;
  input.value = "";
  input.focus();
  feedback.textContent = "";
  timerEl.textContent = data.tempo;
});

// Timer regressivo
socket.on("timer", (tempo) => {
  timerEl.textContent = tempo;
});

// Enviar resposta
function enviarResposta() {
  const resposta = input.value.trim();
  if (resposta) {
    socket.emit("resposta", resposta);
  }
}
btn.addEventListener("click", enviarResposta);
input.addEventListener("keyup", (e) => {
  if (e.key === "Enter") enviarResposta();
});

// Feedback
socket.on("feedback", (data) => {
  if (data.correto) {
    feedback.textContent = `✅ Correto! Era ${data.nome}`;
    feedback.className = "ok";
  } else {
    feedback.textContent = `❌ Errado! Era ${data.nome}`;
    feedback.className = "err";
  }
});

// Ranking
socket.on("ranking", (jogadores) => {
  rankingUl.innerHTML = "";
  jogadores
    .sort((a, b) => b.pontos - a.pontos)
    .forEach((j, i) => {
      const li = document.createElement("li");
      li.textContent = `${i + 1}º ${j.nome}: ${j.pontos} ponto(s)`;
      rankingUl.appendChild(li);
    });
});
