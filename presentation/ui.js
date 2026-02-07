import { GameService } from "../application/GameService.js";

const boardEl = document.getElementById("board");
const statusEl = document.getElementById("status");
const resetBtn = document.getElementById("reset");

const game = new GameService();

function render() {
  boardEl.innerHTML = "";
  game.board.cells.forEach((cell, i) => {
    const div = document.createElement("div");
    div.className = "cell";
    div.textContent = cell ?? "";
    div.onclick = () => handleClick(i);
    boardEl.appendChild(div);
  });

  statusEl.textContent = game.gameOver
    ? "Game selesai"
    : `Giliran: ${game.state.currentPlayer}`;
}

function handleClick(index) {
  const result = game.play(index);
  render();

  if (result === "DRAW") statusEl.textContent = "Seri.";
  else if (result) statusEl.textContent = `Pemenang: ${result}`;
}

resetBtn.onclick = () => {
  game.reset();
  render();
};

render();
