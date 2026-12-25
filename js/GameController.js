export class GameController {
    #game;
    #view;
    #storage;
    #scores;
    constructor(game, view, storage) {
        this.#game = game;
        this.#view = view;
        this.#storage = storage;
        this.#scores = storage.getScores();
    }

    init() {
        this.#view.renderBoard(this.#game.board);
        this.#view.renderScores(this.#scores);
        this.#view.renderStatus(this.#game.currentPlayer);

        this.#view.onCellClick(index => this.#handleMove(index));
        this.#view.onResetScores(() => this.#handleResetScores());
        this.#view.onPlayAgain(() => this.#handlePlayAgain());
    }

    #handleMove(index) {
        const result = this.#game.makeMove(index);
        if (!result) return;
        this.#view.renderBoard(this.#game.board);
        if (result.status === "win") {
            this.#scores[result.player]++;
            this.#storage.saveScores(this.#scores);
            this.#view.renderScores(this.#scores);
            this.#view.renderResult(`Player ${result.player} wins!`, result.winningCells);
            return;
        }
        if (result.status === 'draw') {
            this.#view.renderResult("It's a draw!");
            return;
        }

        this.#view.renderStatus(this.#game.currentPlayer);
    }

    #handleResetScores() {
        this.#scores = { X: 0, O: 0 };
        this.#storage.resetScores();
        this.#view.renderScores(this.#scores);
    }

    #handlePlayAgain() {
        this.#game.reset();

        this.#view.renderBoard(this.#game.board);
        this.#view.renderStatus(this.#game.currentPlayer);
    }
};
