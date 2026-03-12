import { Player, Draw } from "./classes.js";
import { config } from "./config.js";
import { render } from "./renderer.js";
import { checkTransitions } from "./director.js";


// level data and initialization
export const levels = [
  [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 0, 1],
    [1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1],
    [1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1],
    [1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1],
    [1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 1, 0, 0, 1, 0, 0, 0, 0, 0, 1, 0, 1],
    [1, 0, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 0, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1],
    [1, 0, 1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 1],
    [1, 0, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0, 1, 0, 0, 0, 1, 0, 1],
    [1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1, 1, 1, 0, 0, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1],
    [1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1],
    [1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 1, 0, 1],
    [1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 0, 1, 0, 1],
    [1, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 0, 0, 1],
    [1, 0, 1, 0, 1, 1, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1, 1, 1, 0, 1],
    [1, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 1, 0, 1],
    [1, 0, 1, 1, 1, 0, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 0, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 1, 0, 0, 0, 0, 0, 0, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  ],
  [
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
    [1, 1, 0, 0, 1, 0, 0, 1, 1, 1],
    [1, 1, 0, 1, 1, 1, 0, 1, 0, 1],
    [1, 0, 0, 0, 0, 0, 0, 1, 0, 1],
    [1, 0, 1, 1, 1, 1, 0, 0, 0, 1],
    [1, 0, 1, 0, 0, 0, 0, 1, 1, 1],
    [1, 0, 1, 0, 1, 0, 1, 0, 0, 1],
    [1, 0, 0, 0, 1, 1, 1, 0, 1, 1],
    [1, 0, 1, 0, 0, 0, 0, 0, 1, 1],
    [1, 1, 1, 1, 1, 1, 1, 1, 1, 1],
  ],
];

levels[0][11][11] = { wall: 1, object: { name: "torch", face: 1 } };
levels[0][11][16] = { wall: 1, object: { name: "torch", face: 3 } };
levels[0][10][12] = { wall: 1, object: { name: "torch", face: 2 } };
levels[0][10][14] = { wall: 1, object: { name: "torch", face: 2 } };
levels[0][18][13] = { wall: 1, object: { name: "torch", face: 0 } };
levels[0][9][8] = { wall: 1, object: { name: "torch", face: 1 } };
for (let i = 0; i < 10; i += 2) {
  levels[0][5 + i][24] = { wall: 1, object: { name: "torch", face: 3 } };
}
levels[0][9][8] = { wall: 1, object: { name: "torch", face: 1 } };

levels[0][10][13] = { wall: 0, object: { name: "door", face: 0 } };
levels[0][9][15] = { wall: 0, object: { name: "door", face: 1 } };
levels[0][9][10] = { wall: 0, object: { name: "door", face: 3 } };
levels[0][1][0] = { wall: 0, object: { name: "door", face: 1 } };
levels[0][20][23] = { wall: 0, object: { name: "door", face: 0, text: "Tho door sounds strange" } };

levels[0][11][15] = { wall: 0, object: { name: "burger", text: "Mmmmh. Yummy!" } };
levels[0][9][13] = { wall: 0, object: { name: "shit", text: "Yes, this is a pile of crap" } };
levels[0][16][13] = { wall: 0, object: { name: "shit", text: "Why the hell lies there everywhere shit" } };
levels[0][9][17] = { wall: 0, object: { name: "shit", text: "Shit, shit, shit..." } };
levels[0][7][8] = { wall: 0, object: { name: "shit", text: "No comment..." } };
levels[0][23][23] = { wall: 0, object: { name: "shit", text: "Who was that?" } };

levels[1][6][5] = { wall: 0, object: { name: "door", face: 0, text: "You can't go back!" } };
levels[1][4][5] = { wall: 1, object: { name: "torch", face: 2 } };

// image loader
export const textures = {};
export async function loadTextures() {
  const promises = Object.entries(config.textures.objects).map(([key, path]) => {
    return new Promise((resolve, reject) => {
      const img = new Image();
      img.onload = () => {
        textures[key] = img;
        resolve();
      };
      img.onerror = reject;
      img.src = path;
    });
  });

  await Promise.all(promises);
}

await loadTextures();

// canvas setup
export const gameCanvas = document.getElementById("gameCanvas");
export const gameCanvasCtx = gameCanvas.getContext("2d");
export const hudCanvas = document.getElementById("hudCanvas");
export const hudCanvasCtx = hudCanvas.getContext("2d");
export const draw = new Draw(gameCanvas, gameCanvasCtx);

// player
export const player = new Player();

// direction vectors for movement based on player orientation
export const directionVectors = {
  0: { forward: [0, -1], left: [-1, 0], right: [1, 0] },
  1: { forward: [1, 0], left: [0, -1], right: [0, 1] },
  2: { forward: [0, 1], left: [1, 0], right: [-1, 0] },
  3: { forward: [-1, 0], left: [0, 1], right: [0, -1] },
};

// Game loop
let gameTimer = 0;
const GAME_TIMER_MAX = 1000; // max timer value to prevent overflow
export const gameInterval = setInterval(() => {
  gameTimer++;
  if (gameTimer > GAME_TIMER_MAX) {
    gameTimer = 0;
  }
  
  checkTransitions();

  render(player);

}, 1000 / config.fps);
