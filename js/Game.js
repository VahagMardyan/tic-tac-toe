export class Game {
    #board = Array(9).fill(null);
    #currentPlayer = "X";
    #gameOver = false;
    static #winningCombinations = [
        [0, 1, 2], [3, 4, 5], [6, 7, 8],
        [0, 3, 6], [1, 4, 7], [2, 5, 8],
        [0, 4, 8], [2, 4, 6]
    ];
    #winningCells() {
        return Game.#winningCombinations.filter(([a, b, c]) => {
            return this.#board[a] !== null &&
                this.#board[a] === this.#board[b] &&
                this.#board[a] === this.#board[c];
        }).flat();
    }
    #isBoardFull() {
        return this.#board.every(cell => cell !== null);
    }

    makeMove(index) {
        if (this.#gameOver || this.#board[index] !== null) {
            return null;
        }
        const player = this.#currentPlayer;
        this.#board[index] = player;
        const winningCells = this.#winningCells();
        if (winningCells.length > 0) {
            this.#gameOver = true;
            return { status: "win", player, winningCells };
        }

        if (this.#isBoardFull()) {
            this.#gameOver = true;
            return { status: "draw", player };
        }

        this.#currentPlayer = player === "X" ? "O" : "X";
        return { status: "continue", player };
    }

    get board() {
        return [...this.#board];
    }

    get currentPlayer() {
        return this.#currentPlayer;
    }

    get gameOver() {
        return this.#gameOver;
    }

    reset() {
        this.#board.fill(null);
        this.#currentPlayer = "X";
        this.#gameOver = false;
    }
};
