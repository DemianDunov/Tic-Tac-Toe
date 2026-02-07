import { Board } from "../domain/Board.js";
import { GameState } from "../infrastructure/GameState.js";

export class GameService {
  constructor() {
    this.board = new Board();
    this.state = new GameState();
    this.gameOver = false;
  }

  play(index) {
    if (this.gameOver) return null;

    if (!this.board.place(index, this.state.currentPlayer)) return null;

    const result = this.board.checkWinner();
    if (result) {
      this.gameOver = true;
      return result;
    }

    this.state.switchPlayer();
    return null;
  }

  reset() {
    this.board = new Board();
    this.state = new GameState();
    this.gameOver = false;
  }
}
