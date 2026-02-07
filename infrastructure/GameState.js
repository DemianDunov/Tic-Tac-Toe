export class GameState {
  constructor() {
    this.currentPlayer = "X";
  }

  switchPlayer() {
    this.currentPlayer = this.currentPlayer === "X" ? "O" : "X";
  }
}
