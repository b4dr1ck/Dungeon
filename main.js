import { player } from "./init.js";
import { render } from "./renderer.js";
import { setupEventListeners } from "./events.js";


function main() {
  setupEventListeners();
  
  player.setCoordinates(13, 11);
  player.setLevel(0);
  player.setDialogText("Welcome to the dungeon!\nUse WASD to move and turn.\nFind the exit on the next level.");

  render(player);
}

main();
