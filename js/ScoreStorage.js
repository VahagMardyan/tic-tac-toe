export class ScoreStorage {
    #storage;
    static #KEY_X = "scoreX";
    static #KEY_O = "scoreO";

    constructor(storage = localStorage) {
        this.#storage = storage;
    }

    getScores() {
        return {
            X: Number(this.#storage.getItem(ScoreStorage.#KEY_X)) || 0,
            O: Number(this.#storage.getItem(ScoreStorage.#KEY_O)) || 0
        };
    }

    saveScores({X, O}) {
        this.#storage.setItem(ScoreStorage.#KEY_X, X);
        this.#storage.setItem(ScoreStorage.#KEY_O, O);
    }

    resetScores() {
        this.#storage.removeItem(ScoreStorage.#KEY_X);
        this.#storage.removeItem(ScoreStorage.#KEY_O);
    }
};