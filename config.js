export const config = {
  fps: 30,
  textures: {
    objects: {
      torch: "./assets/torch.png",
      shit: "./assets/shit.png",
      burger: "./assets/burger.png",
    },
  },
  minimap: {
    wallColor: "white",
    floorColor: "black",
    playerColor: "red",
    playerDirectionColor: "rgba(255,255,0,0.5)",
    tileSize: 10,
  },
  fpView: {
    maxHeight: 500,
    referencePoints: [0, 100, 150, 175, 190],
  },
};
