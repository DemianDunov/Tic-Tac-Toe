export class Board {
  constructor() {
    this.cells = Array(9).fill(null);
  }

  place(index, symbol) {
    if (this.cells[index] !== null) return false;
    this.cells[index] = symbol;
    return true;
  }

  checkWinner() {
    const wins = [
      [0,1,2],[3,4,5],[6,7,8],
      [0,3,6],[1,4,7],[2,5,8],
      [0,4,8],[2,4,6]
    ];

    for (const [a,b,c] of wins) {
      if (this.cells[a] &&
          this.cells[a] === this.cells[b] &&
          this.cells[a] === this.cells[c]) {
        return this.cells[a];
      }
    }

    if (this.cells.every(c => c !== null)) return "DRAW";
    return null;
  }
}
