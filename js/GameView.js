export class GameView {
    #board = document.getElementById("board");
    #cells = Array.from(this.#board.querySelectorAll(".cells"));
    #gameStatus = document.getElementById("gameStatus");
    #scoreXDisplay = document.getElementById("scoreXDisplay");
    #scoreODisplay = document.getElementById("scoreODisplay");
    #resetScoreBtn = document.getElementById("resetScoreBtn");
    #playAgainBtn = document.getElementById("playAgainBtn");

    constructor() {
        const themeButton = document.getElementById("themeBtn");
        const root = document.documentElement;

        function setTheme(dark) {
            root.classList.toggle("dark", dark);
            themeButton.setAttribute("aria-pressed", String(dark));
        }

        setTheme(matchMedia("(prefers-color-scheme: dark)").matches);
        themeButton.addEventListener("click", () => setTheme(!root.classList.contains("dark")));
    }

    renderBoard(board) {
        this.#cells.forEach((cell, index) => {
            const mark = board[index];
            const position = `Row ${Math.floor(index / 3) + 1}, column ${index % 3 + 1}`;
            cell.setAttribute("aria-label", `${position}, ${mark ?? "empty"}`);
            cell.setAttribute("aria-disabled", String(mark !== null));

            if (!mark) {
                cell.replaceChildren();
                cell.classList.remove("winner");
            } else if (!cell.firstChild) {
                const icon = document.createElementNS("http://www.w3.org/2000/svg", "svg");
                const use = document.createElementNS(icon.namespaceURI, "use");
                use.setAttribute("href", mark === "X" ? "#cross" : "#ring");
                icon.setAttribute("aria-hidden", "true");
                icon.append(use);
                cell.append(icon);
            }
        });
    }

    renderScores({ X, O }) {
        this.#scoreXDisplay.textContent = X;
        this.#scoreODisplay.textContent = O;
    }

    renderStatus(player) {
        this.#gameStatus.textContent = `${player}’s turn`;
    }

    renderResult(message, winningCells = []) {
        this.#gameStatus.textContent = message;
        this.#cells.forEach((cell, index) => {
            cell.setAttribute("aria-disabled", "true");
            cell.classList.toggle("winner", winningCells.includes(index));
        });
    }

    onCellClick(callback) {
        this.#board.addEventListener("click", event => {
            const index = this.#cells.indexOf(event.target.closest(".cells"));
            if (index !== -1) callback(index);
        });
    }

    onResetScores(callback) {
        this.#resetScoreBtn.addEventListener("click", callback);
    }

    onPlayAgain(callback) {
        this.#playAgainBtn.addEventListener("click", callback);
    }
}
