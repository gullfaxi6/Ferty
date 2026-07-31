import Phaser from 'phaser';
import { SCENES } from '../constants/gameConstants';
import { THEME } from '../constants/visualTheme';

export class BootScene extends Phaser.Scene {
  constructor() { super(SCENES.boot); }
  preload(): void {
    const { width, height } = this.scale;
    this.add.rectangle(width / 2, height / 2, width, height, THEME.ink);
    this.add.text(width / 2, height * 0.78, 'Chargement du carnet…', {
      color: THEME.paper, fontFamily: 'Georgia', fontSize: '24px',
    }).setOrigin(0.5);
    this.load.image('key-art', 'assets/ui/key-art-sketch-of-war.png');
  }
  create(): void {
    this.cameras.main.fadeOut(300, 23, 20, 15);
    this.time.delayedCall(300, () => this.scene.start(SCENES.menu));
  }
}
