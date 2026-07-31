import Phaser from 'phaser';
import { GAME, SCENES } from '../constants/gameConstants';
import { THEME } from '../constants/visualTheme';
import { createButton } from '../ui/createButton';

export class ResultsScene extends Phaser.Scene {
  constructor() { super(SCENES.results); }
  create(): void {
    this.cameras.main.setBackgroundColor(THEME.ink).fadeIn(350);
    this.add.text(GAME.width / 2, 220, 'Mission terminée', { fontFamily: 'Georgia', fontSize: '52px', color: THEME.paper }).setOrigin(0.5);
    createButton(this, GAME.width / 2, 360, 'Rejouer', () => this.scene.start(SCENES.game));
    createButton(this, GAME.width / 2, 450, 'Menu principal', () => this.scene.start(SCENES.menu));
  }
}
