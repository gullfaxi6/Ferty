export const GAME = {
  width: 1280,
  height: 720,
  worldWidth: 2400,
  worldHeight: 1600,
  playerSpeed: 250,
  playerRadius: 20,
  cameraLerp: 0.12,
  cameraZoom: 1,
} as const;

export const SCENES = {
  boot: 'BootScene', menu: 'MenuScene', game: 'GameScene', results: 'ResultsScene',
} as const;
