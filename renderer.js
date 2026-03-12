import { draw, gameCanvas, hudCanvas, hudCanvasCtx, levels, directionVectors, textures } from "./init.js";
import { Draw } from "./classes.js";
import { config } from "./config.js";

// create an offscreen canvas for the minimap and draw the level layout on it
function drawMinimap(level, tileSize) {
  const wallColor = config.minimap.wallColor;
  const floorColor = config.minimap.floorColor;
  const offscreenCanvas = new OffscreenCanvas(level.length * tileSize, level.length * tileSize);
  const draw = new Draw(offscreenCanvas, offscreenCanvas.getContext("2d"));

  for (let y = 0; y < level.length; y++) {
    for (let x = 0; x < level[y].length; x++) {
      if (level[y][x].object && level[y][x].object.name === "door") {
        draw.rect(x * tileSize, y * tileSize, tileSize, tileSize, "brown");
        continue;
      }

      if (level[y][x] > 0 || level[y][x]?.wall > 0) {
        draw.rect(x * tileSize, y * tileSize, tileSize, tileSize, wallColor);
      } else {
        draw.rect(x * tileSize, y * tileSize, tileSize, tileSize, floorColor);
      }
    }
  }
  return offscreenCanvas;
}

// draw the player on the minimap based on their current coordinates
function drawPlayerOnMiniMap(draw, player, miniMapX, miniMapY, tileSize) {
  const playerColor = config.minimap.playerColor;
  const playerDirectionColor = config.minimap.playerDirectionColor;
  const vectors = directionVectors[player.getDirection()];
  const { x, y } = player.getCoordinates();

  draw.rect(miniMapX + x * tileSize, miniMapY + y * tileSize, tileSize, tileSize, playerColor, "white");
  draw.rect(
    miniMapX + x * tileSize + vectors.forward[0] * tileSize,
    miniMapY + y * tileSize + vectors.forward[1] * tileSize,
    tileSize,
    tileSize,
    playerDirectionColor,
  );
}

// draw a dialog box with the given text
function drawDialogBox(draw, text) {
  const spilttedText = text.split("\n");
  const padding = 20;
  const fontSize = 16;
  const boxWidth = gameCanvas.width;
  const boxHeight = fontSize * spilttedText.length + padding * 2 + padding;
  const x = (gameCanvas.width - boxWidth) / 2;
  const y = (gameCanvas.height - boxHeight) / 2;

  draw.rect(x, y, boxWidth, boxHeight, "rgba(0, 0, 0, 0.5)", "white");
  draw.getContext().font = `${fontSize}px Arial`;
  draw.getContext().textAlign = "center";
  spilttedText.forEach((line, index) => {
    draw.text(line, x + boxWidth / 2, y + padding + fontSize + index * (fontSize + 5));
  });
}

// draw an object based on the level data
function drawObject(x, y, brightness, object, distance) {
  const img = textures[object.name];
  if (!img) return;

  const baseSize = img.width;
  const scaleFactor = 0.5;
  const size = baseSize / (distance * scaleFactor + 1);

  if (object.name === "torch") {
    const glowSize = size * 1.2;
    const gradient = draw.getContext().createRadialGradient(x, y - size / 2, size / 4, x, y - size / 2, glowSize);
    gradient.addColorStop(0, `rgba(255, 140, 0, ${brightness / 100})`);
    gradient.addColorStop(1, "rgba(255, 140, 0, 0)");
    draw.circle(x, y - size / 2, glowSize, gradient);
  }

  draw.getContext().filter = "brightness(" + parseInt(brightness + 20) + "%)";
  draw.image(img, x - size / 2, y - size, size, size);
  draw.getContext().filter = "none";
}

// draw a door
function drawDoor(x, y, brightness, object, player, distance) {
  if (object.name !== "door") return;

  const baseSize = 500;
  const scaleFactor = 1;
  let size = baseSize / (distance * scaleFactor + 1);

  const color = `hsl(0, 0%, ${brightness}%)`;
  const color2 = `hsl(0, 50%, ${brightness - 25}%)`;

  // draw the door as a thin rectangle if the player is not facing it directly
  if (
    (object.face === 0 && player.getDirection() !== 0 && object.face === 0 && player.getDirection() !== 2) ||
    (object.face === 1 && player.getDirection() !== 1 && object.face === 1 && player.getDirection() !== 3) ||
    (object.face === 2 && player.getDirection() !== 2 && object.face === 2 && player.getDirection() !== 0) ||
    (object.face === 3 && player.getDirection() !== 3 && object.face === 3 && player.getDirection() !== 1)
  ) {
    draw.rect(x, y - size / 1.1, size / 10, size / 1.3, color);
    draw.rect(x + size / 40, y - size / 1.25, size / 20, size / 1.5, color2);
    return;
  }

  // fit door-size on distance 0 to prevent it from being too large and breaking the perspective
  if (distance === 0) {
    size = size / 1.2;
    draw.rect(x - size / 2, y - size - size / 10, size, size, color);
    draw.rect(x - size / 4, y - size + size / 15, size / 2, size / 1.2, color2);
  } else {
    draw.rect(x - size / 2, y - size - size / 10, size, size, color);
    draw.rect(x - size / 4, y - size + size / 15, size / 2, size / 1.2, color2);
  }
}

// draw the left wall, right wall, and center wall based on the level data and player position
function drawLeftWall(ref, distance, maxHeight, color, object, player) {
  const leftOffset = maxHeight - ref[distance] - ref[distance];
  const brightness = 80 - distance * 25;
  const colorFront = draw.gradient(
    color.reverse(),
    ref[distance] - leftOffset,
    ref[distance],
    maxHeight - ref[distance] - leftOffset,
    ref[distance],
  );
  const colorSide = draw.gradient(color.reverse(), ref[distance], ref[distance], ref[distance + 1], ref[distance]);

  // front face of the left wall
  draw.polygon(
    [
      [ref[distance] - leftOffset, ref[distance]],
      [ref[distance] - leftOffset, maxHeight - ref[distance]],
      [maxHeight - ref[distance] - leftOffset, maxHeight - ref[distance]],
      [maxHeight - ref[distance] - leftOffset, ref[distance]],
    ],
    colorFront,
  );

  // object on the left wall front face
  if (
    object &&
    ((object.face === 2 && player.getDirection() === 0) ||
      (object.face === 3 && player.getDirection() === 1) ||
      (object.face === 0 && player.getDirection() === 2) ||
      (object.face === 1 && player.getDirection() === 3))
  ) {
    drawObject(ref[distance] - leftOffset / 2, ref[distance] + leftOffset / 2, brightness, object, distance);
  }

  // side face of the left wall
  draw.polygon(
    [
      [ref[distance], ref[distance]],
      [ref[distance + 1], ref[distance + 1]],
      [ref[distance + 1], maxHeight - ref[distance + 1]],
      [ref[distance], maxHeight - ref[distance]],
    ],
    colorSide,
  );
  // object on the left wall side face
  if (
    object &&
    ((object.face === 1 && player.getDirection() === 0) ||
      (object.face === 2 && player.getDirection() === 1) ||
      (object.face === 3 && player.getDirection() === 2) ||
      (object.face === 0 && player.getDirection() === 3))
  ) {
    drawObject(ref[distance] + (ref[distance + 1] - ref[distance]) / 2, maxHeight / 2, brightness, object, distance);
  }
}

function drawRightWall(ref, distance, maxHeight, color, object, player) {
  const rightOffset = maxHeight - ref[distance] - ref[distance];
  const brightness = 80 - distance * 25;
  const colorFront = draw.gradient(
    color,
    ref[distance] + rightOffset,
    ref[distance],
    maxHeight - ref[distance] + rightOffset,
    ref[distance],
  );
  const colorSide = draw.gradient(
    color,
    maxHeight - ref[distance],
    ref[distance],
    maxHeight - ref[distance + 1],
    ref[distance],
  );

  // front face of the right wall
  draw.polygon(
    [
      [ref[distance] + rightOffset, ref[distance]],
      [ref[distance] + rightOffset, maxHeight - ref[distance]],
      [maxHeight - ref[distance] + rightOffset, maxHeight - ref[distance]],
      [maxHeight - ref[distance] + rightOffset, ref[distance]],
    ],
    colorFront,
  );
  // object on the right wall front face
  if (
    object &&
    ((object.face === 2 && player.getDirection() === 0) ||
      (object.face === 3 && player.getDirection() === 1) ||
      (object.face === 0 && player.getDirection() === 2) ||
      (object.face === 1 && player.getDirection() === 3))
  ) {
    drawObject(
      ref[distance] + rightOffset + rightOffset / 2,
      ref[distance] + rightOffset / 2,
      brightness,
      object,
      distance,
    );
  }
  // side face of the right wall
  draw.polygon(
    [
      [maxHeight - ref[distance + 1], maxHeight - ref[distance + 1]],
      [maxHeight - ref[distance + 1], ref[distance + 1]],
      [maxHeight - ref[distance], ref[distance]],
      [maxHeight - ref[distance], maxHeight - ref[distance]],
    ],
    colorSide,
  );
  // object on the right wall side face
  if (
    object &&
    ((object.face === 3 && player.getDirection() === 0) ||
      (object.face === 0 && player.getDirection() === 1) ||
      (object.face === 1 && player.getDirection() === 2) ||
      (object.face === 2 && player.getDirection() === 3))
  ) {
    drawObject(
      maxHeight - ref[distance + 1] + (ref[distance + 1] - ref[distance]) / 2,
      maxHeight / 2,
      brightness,
      object,
      distance,
    );
  }
}

function drawCenterWall(ref, distance, maxHeight, color, object, player) {
  const brightness = 100 - distance * 25;
  const colorFront = draw.gradient(color, ref[distance], ref[distance], maxHeight - ref[distance], ref[distance]);

  // front face of the center wall
  draw.polygon(
    [
      [ref[distance], ref[distance]],
      [ref[distance], maxHeight - ref[distance]],
      [maxHeight - ref[distance], maxHeight - ref[distance]],
      [maxHeight - ref[distance], ref[distance]],
    ],
    colorFront,
  );
  // object on the center wall front face
  if (
    object &&
    ((object.face === 2 && player.getDirection() === 0) ||
      (object.face === 3 && player.getDirection() === 1) ||
      (object.face === 0 && player.getDirection() === 2) ||
      (object.face === 1 && player.getDirection() === 3))
  ) {
    drawObject(maxHeight / 2, maxHeight / 2, brightness, object, distance);
  }
}

function renderView(player) {
  const ref = config.fpView.referencePoints;
  const vectors = directionVectors[player.getDirection()];
  const currentPos = player.getCoordinates();
  const level = levels[player.getLevel()];
  const maxHeight = config.fpView.maxHeight;

  for (let distance = ref.length - 1; distance >= 0; distance--) {
    const centerX = currentPos.x + vectors.forward[0] * distance;
    const centerY = currentPos.y + vectors.forward[1] * distance;
    const leftX = centerX + vectors.left[0];
    const leftY = centerY + vectors.left[1];
    const rightX = centerX + vectors.right[0];
    const rightY = centerY + vectors.right[1];

    // wall colors
    const brightness = 80 - distance * 25;

    // Check bounds and render walls
    if (centerX >= 0 && centerX < level[0].length && centerY >= 0 && centerY < level.length && ref[distance + 1]) {
      // Left wall
      if (leftX >= 0 && leftX < level[0].length && leftY >= 0 && leftY < level.length) {
        const wallColorL = [`hsl(0,0%,${brightness}%)`, `hsl(0,0%,${brightness - 25}%)`];
        if (level[leftY][leftX] > 0 || level[leftY][leftX]?.wall > 0) {
          drawLeftWall(ref, distance, maxHeight, wallColorL, level[leftY][leftX].object, player);
        }
        if (level[leftY][leftX].object && level[leftY][leftX].wall === 0) {
          drawDoor(
            ref[distance] - (maxHeight - ref[distance] * 2) / 2 + 25,
            maxHeight - ref[distance],
            brightness,
            level[leftY][leftX].object,
            player,
            distance,
          );
          drawObject(
            ref[distance] - (maxHeight - ref[distance] * 2) / 2,
            maxHeight - ref[distance],
            brightness,
            level[leftY][leftX].object,
            distance,
          );
        }
      }

      // Right wall
      if (rightX >= 0 && rightX < level[0].length && rightY >= 0 && rightY < level.length) {
        const wallColorR = [`hsl(0,0%,${brightness}%)`, `hsl(0,0%,${brightness - 25}%)`];
        if (level[rightY][rightX] > 0 || level[rightY][rightX]?.wall > 0) {
          drawRightWall(ref, distance, maxHeight, wallColorR, level[rightY][rightX].object, player);
        }
        if (level[rightY][rightX].object && level[rightY][rightX].wall === 0) {
          drawDoor(
            maxHeight - ref[distance] + (maxHeight - ref[distance] * 2) / 2 - 25,
            maxHeight - ref[distance],
            brightness,
            level[rightY][rightX].object,
            player,
            distance,
          );
          drawObject(
            maxHeight - ref[distance] + (maxHeight - ref[distance] * 2) / 2,
            maxHeight - ref[distance],
            brightness,
            level[rightY][rightX].object,
            distance,
          );
        }
      }

      // Center wall
      const wallColorC = [`hsl(0,0%,${brightness}%)`, `hsl(0,0%,${brightness + 20}%)`, `hsl(0,0%,${brightness}%)`];
      if (level[centerY][centerX] > 0 || level[centerY][centerX]?.wall > 0) {
        drawCenterWall(ref, distance, maxHeight, wallColorC, level[centerY][centerX].object, player);
      }
      if (level[centerY][centerX].object && level[centerY][centerX].wall === 0) {
        drawDoor(
          maxHeight / 2,
          maxHeight - ref[distance],
          brightness,
          level[centerY][centerX].object,
          player,
          distance,
        );
        drawObject(maxHeight / 2, maxHeight - ref[distance], brightness, level[centerY][centerX].object, distance);
      }
    }
    // show dialog box if there is an object with text at the player's current position
    if (level[currentPos.y][currentPos.x].object && level[currentPos.y][currentPos.x].object.text) {
      player.setDialogText(level[currentPos.y][currentPos.x].object.text);
      player.setShowDialog(true);
    }
  }
}

function renderBackground() {
  draw.rect(
    0,
    0,
    gameCanvas.width,
    gameCanvas.height / 2,
    draw.gradient(["#333", "#000", "#000"], 0, 0, 0, gameCanvas.height / 2),
  );
  draw.rect(
    0,
    gameCanvas.height / 2,
    gameCanvas.width,
    gameCanvas.height / 2,
    draw.gradient(["#000", "#000", "#672121"], 0, gameCanvas.height / 2, 0, gameCanvas.height),
  );
}

// main render function that clears the canvas and renders all elements
export function render(player) {
  draw.clear();

  // background
  renderBackground();

  // first-person view
  renderView(player);

  if (player.getShowDialog()) {
    drawDialogBox(draw, player.getDialogText());
  }

  // minimap
  const miniMapSize = config.minimap.tileSize * levels[player.getLevel()].length;
  const miniMap = drawMinimap(levels[player.getLevel()], config.minimap.tileSize);

  // the hud
  const hud = new Draw(hudCanvas, hudCanvasCtx);
  hud.clear();
  hud.image(miniMap, 0, 0, miniMapSize, miniMapSize);

  hud.text(`Level: ${player.getLevel() + 1}`, 0, miniMapSize + 30);
  hud.text(
    `X: ${player.getCoordinates().x} Y: ${player.getCoordinates().y} Dir: ${player.getDirection()}`,
    0,
    miniMapSize + 45,
  );
  hud.text(`Steps: ${player.getSteps()}`, 0, miniMapSize + 60);
  drawPlayerOnMiniMap(hud, player, 0, 0, config.minimap.tileSize);
}
