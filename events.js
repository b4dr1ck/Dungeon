import { player, levels, directionVectors } from "./init.js";


// Movement helper function
function tryMove(dx, dy) {
  const currentPos = player.getCoordinates();
  const level = levels[player.getLevel()];

  const newX = currentPos.x + dx;
  const newY = currentPos.y + dy;

  if (newY >= 0 && newY < level.length && newX >= 0 && newX < level[0].length) {
    if (level[newY][newX] === 0 || level[newY][newX]?.wall === 0) {
      player.setCoordinates(newX, newY);
      player.setSteps(player.getSteps() + 1);
    } else {
      player.setDialogText("Ouch!");
      player.setShowDialog(true);
    }
  }
}

export function setupEventListeners() {
  document.querySelectorAll("#moveButtons button").forEach((button) => {
    button.addEventListener("click", (e) => {
      const action = e.target.id;
      const vectors = directionVectors[player.getDirection()];
      player.setShowDialog(false); // hide dialog on first key press

      switch (action) {
        case "moveUp": // Move forward
          tryMove(vectors.forward[0], vectors.forward[1]);
          break;
        case "moveDown": // Move backward
          tryMove(-vectors.forward[0], -vectors.forward[1]);
          break;
        case "moveLeft": // Strafe left
          tryMove(vectors.left[0], vectors.left[1]);
          break;
        case "moveRight": // Strafe right
          tryMove(vectors.right[0], vectors.right[1]);
          break;
        case "turnLeft": // Turn left
          player.setDirection((player.getDirection() + 3) % 4);
          break;
        case "turnRight": // Turn right
          player.setDirection((player.getDirection() + 1) % 4);
          break;
      }
    });
  });

  // listen for keydown events to move the player and re-render the game
  window.addEventListener("keydown", (e) => {
    const vectors = directionVectors[player.getDirection()];
    player.setShowDialog(false); // hide dialog on first key press

    switch (e.key) {
      case "w":
      case "ArrowUp": // Move forward
        tryMove(vectors.forward[0], vectors.forward[1]);
        break;
      case "s":
      case "ArrowDown": // Move backward
        tryMove(-vectors.forward[0], -vectors.forward[1]);
        break;
      case "a": // Strafe left
        tryMove(vectors.left[0], vectors.left[1]);
        break;
      case "d": // Strafe right
        tryMove(vectors.right[0], vectors.right[1]);
        break;
      case "q": // Turn left
      case "ArrowLeft":
        player.setDirection((player.getDirection() + 3) % 4);
        break;
      case "e": // Turn right
      case "ArrowRight":
        player.setDirection((player.getDirection() + 1) % 4);
        break;
    }
  });
}
