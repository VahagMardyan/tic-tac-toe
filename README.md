# Tic-Tac-Toe

[Play Tic-Tac-Toe](https://vahagmardyan.github.io/tic-tac-toe/)

A two-player game for friends sharing one phone or computer. The board adapts to your screen and supports light and dark themes.

## How to play

X goes first. Take turns marking an empty square. Get three in a row horizontally, vertically, or diagonally to win. The winning squares light up in yellow. If the board fills up without a winner, the round ends in a draw.

- **Mouse or touch** — Click or tap an empty square.
- **Keyboard** — Use Tab or Shift + Tab to move between controls. Press Enter or Space to mark a square.
- **Play again** — Start a fresh round and keep the scores.
- **Reset scores** — Clear both players' wins without interrupting the current round.

Scores are saved in your browser using `localStorage`. Reloading the page starts a new round.

## Run locally

The game uses HTML, CSS Grid, and vanilla JavaScript modules. No build step or package installation is required.

From the project folder, start a local web server with Python 3.

```sh
python -m http.server 8000 --bind 127.0.0.1
```

Open [localhost](http://127.0.0.1:8000/) in your browser. Press Ctrl + C in the terminal to stop the server.
