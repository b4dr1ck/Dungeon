import { player } from "./init.js";

export function checkTransitions() {
  // Check for level transition (example: stepping on a specific tile)
  if (player.getCoordinates().x === 0 && player.getCoordinates().y === 1 && player.getLevel() === 0) {
    player.setLevel(1);
    player.setDirection(0);
    player.setCoordinates(5, 5);
    player.setShowDialog(true);
    player.setDialogText("Another level...");
  }
}
