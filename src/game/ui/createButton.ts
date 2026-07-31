import Phaser from 'phaser';
import { THEME } from '../constants/visualTheme';

export function createButton(scene: Phaser.Scene, x: number, y: number, label: string, action: () => void): Phaser.GameObjects.Text {
  const button = scene.add.text(x, y, label, {
    fontFamily: 'Georgia', fontSize: '25px', color: THEME.paper,
    backgroundColor: '#2b251dcc', padding: { x: 24, y: 13 }, align: 'center',
  }).setOrigin(0.5).setInteractive({ useHandCursor: true }).setDepth(20);
  button.on('pointerover', () => button.setStyle({ backgroundColor: '#71362dee' }));
  button.on('pointerout', () => button.setStyle({ backgroundColor: '#2b251dcc' }));
  button.on('pointerdown', () => button.setScale(0.96));
  button.on('pointerup', () => { button.setScale(1); action(); });
  return button;
}
