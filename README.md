# 🏆 Quiz dos Escudos de Futebol

## 📌 Descrição
Aplicação multiplayer em tempo real construída com **Node.js + Express.js + Socket.IO**.  
O jogo exibe escudos de times de futebol aleatórios e os jogadores devem adivinhar o nome correto.  
A cada rodada, um novo escudo é sorteado e o ranking é atualizado em tempo real.

---

## 🎯 Regras do Jogo
1. Um escudo aparece na tela a cada **N segundos** (padrão: 10s).  
2. O jogador deve digitar o **nome correto do time** e enviar.  
3. Se a resposta corresponder ao `"nome"` ou alguma das `"alternativas"`, o jogador ganha **+1 ponto**.  
4. O **ranking global** é exibido para todos os jogadores em tempo real.  
5. Vence quem acumular mais pontos.  
