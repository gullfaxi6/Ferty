import Phaser from 'phaser';
import { GAME } from '../constants/gameConstants';
import { THEME } from '../constants/visualTheme';

export class Milo extends Phaser.Physics.Arcade.Sprite {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    if (!scene.textures.exists('milo-placeholder')) Milo.createTexture(scene);
    super(scene, x, y, 'milo-placeholder');
    scene.add.existing(this); scene.physics.add.existing(this);
    this.setCircle(GAME.playerRadius, 12, 10).setCollideWorldBounds(true).setDepth(10);
  }
  private static createTexture(scene: Phaser.Scene): void {
    const graphics = scene.make.graphics({ x: 0, y: 0 }, false);
    graphics.fillStyle(THEME.khaki).fillEllipse(32, 43, 23, 38);
    graphics.lineStyle(5, THEME.hair).strokeEllipse(32, 24, 43, 36);
    graphics.fillStyle(0xc49a6c).fillEllipse(32, 26, 38, 32);
    graphics.fillStyle(THEME.hair).fillTriangle(13, 22, 21, 5, 26, 17).fillTriangle(24, 14, 33, 3, 37, 15).fillTriangle(37, 15, 48, 7, 50, 23);
    graphics.fillStyle(0xf1ead8).fillCircle(25, 27, 5).fillCircle(39, 27, 5);
    graphics.fillStyle(THEME.ink).fillCircle(25, 24, 2).fillCircle(39, 24, 2);
    graphics.lineStyle(2, THEME.ink).beginPath().arc(32, 31, 7, 0.15, Math.PI - 0.15).strokePath();
    graphics.generateTexture('milo-placeholder', 64, 70); graphics.destroy();
  }
}
