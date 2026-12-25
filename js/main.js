import { Game } from "./Game.js";
import { GameView } from "./GameView.js";
import { ScoreStorage } from "./ScoreStorage.js";
import { GameController } from "./GameController.js";

const game = new Game();
const view = new GameView();
const storage = new ScoreStorage();

const controller = new GameController(game, view, storage);

controller.init();

