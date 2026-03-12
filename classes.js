export class Player {
  constructor() {
    this.currentX = 0;
    this.currentY = 0;
    this.direction = 0;
    this.currentLevel = 0;
    this.directions = ["up", "right", "down", "left"];
    this.steps = 0;
    this.showDialog = true;
    this.dialogText = "";
  }

  getCoordinates() {
    return { x: this.currentX, y: this.currentY };
  }

  getDirection() {
    return this.direction;
  }

  getLevel() {
    return this.currentLevel;
  }

  getSteps() {
    return this.steps;
  }

  setCoordinates(x, y) {
    this.currentX = x;
    this.currentY = y;
  }

  setDirection(direction) {
    if (direction > this.directions.length - 1) direction = 0;
    if (direction < 0) direction = this.directions.length - 1;

    this.direction = direction;
  }

  setLevel(level) {
    this.currentLevel = level;
  }

  setSteps(steps) {
    this.steps = steps;
  }

  setShowDialog(show) {
    this.showDialog = show;
  }

  setDialogText(text) {
    this.dialogText = text;
  } 

  getShowDialog() {
    return this.showDialog;
  }

  getDialogText() {
    return this.dialogText;
  }
}

export class Draw {
  constructor(canvas, context) {
    this.canvas = canvas;
    this.context = context;
  }

  clear() {
    this.context.clearRect(0, 0, this.canvas.width, this.canvas.height);
  }

  getContext() {
    return this.context;
  }

  circle(x, y, radius, color, colorStroke = null) {
    this.context.beginPath();
    this.context.arc(x, y, radius, 0, 2 * Math.PI);
    this.context.fillStyle = color;
    this.context.fill();
    if (colorStroke) {
      this.context.lineWidth = 1;
      this.context.strokeStyle = colorStroke;
      this.context.stroke();
    }
  }

  rect(x, y, width, height, color, colorStroke = null) {
    this.context.fillStyle = color;
    this.context.fillRect(x, y, width, height);
    if (colorStroke) {
      this.context.lineWidth = 1;
      this.context.strokeStyle = colorStroke;
      this.context.strokeRect(x, y, width, height);
    }
  }

  polygon(points, color, colorStroke = null) {
    this.context.beginPath();
    this.context.moveTo(points[0][0], points[0][1]);
    for (let i = 1; i < points.length; i++) {
      this.context.lineTo(points[i][0], points[i][1]);
    }
    this.context.closePath();
    this.context.fillStyle = color;
    this.context.fill();
    if (colorStroke) {
      this.context.lineWidth = 1;
      this.context.strokeStyle = colorStroke;
      this.context.stroke();
    }
  }

  image(img, x, y, width, height) {
    this.context.drawImage(img, x, y, width, height);
  }

  text(text, x, y, font = "16px Arial", color = "#fff") {
    this.context.font = font;
    this.context.fillStyle = color;
    this.context.fillText(text, x, y);
  }

  gradient(colors, x1, y1, x2, y2) {
    const gradient = this.context.createLinearGradient(x1, y1, x2, y2);
    colors.forEach((color, index) => {
      gradient.addColorStop(index / (colors.length - 1), color);
    });
    return gradient;
  }
}
