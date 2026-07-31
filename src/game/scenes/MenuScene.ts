import Phaser from 'phaser';
import { SCENES } from '../constants/gameConstants';
import { THEME } from '../constants/visualTheme';
import { createButton } from '../ui/createButton';

export class MenuScene extends Phaser.Scene {
  private background?: Phaser.GameObjects.Image;
  private modal?: Phaser.GameObjects.Container;
  private buttons: Phaser.GameObjects.Text[] = [];
  private selected = 0;

  constructor() { super(SCENES.menu); }
  create(): void {
    this.cameras.main.fadeIn(450, 23, 20, 15);
    this.background = this.add.image(0, 0, 'key-art').setOrigin(0.5).setDepth(-2);
    this.add.rectangle(0, 0, 500, 720, 0x000000, 0.48).setOrigin(0).setDepth(-1);
    this.add.text(52, 54, 'SKETCH OF WAR', {
      fontFamily: 'Georgia', fontSize: '43px', fontStyle: 'bold', color: THEME.paper,
      stroke: '#17140f', strokeThickness: 7,
    });
    const play = () => this.transitionTo(SCENES.game);
    this.buttons = [
      createButton(this, 245, 330, 'Jouer', play),
      createButton(this, 245, 405, 'Comment jouer', () => this.showModal('COMMENT JOUER', 'Déplace Milo avec ZQSD, WASD ou les flèches.\nÉchap ouvre le menu de pause.')),
      createButton(this, 245, 480, 'Crédits', () => this.showModal('CRÉDITS', 'Une création originale inspirée par le dessin d’un enfant.\nKey art fourni par le propriétaire du projet.')),
    ];
    this.add.text(245, 665, 'Prototype en développement', { fontFamily: 'Georgia', fontSize: '18px', color: '#d1c5aa' }).setOrigin(0.5);
    this.input.keyboard?.on('keydown-ENTER', () => { if (!this.modal) play(); else this.activateSelected(); });
    this.input.keyboard?.on('keydown-UP', () => this.moveSelection(-1));
    this.input.keyboard?.on('keydown-DOWN', () => this.moveSelection(1));
    this.input.keyboard?.on('keydown-ESC', () => this.closeModal());
    this.scale.on('resize', this.layout, this);
    this.layout(); this.updateFocus();
  }
  private layout(): void {
    if (!this.background) return;
    const { width, height } = this.scale;
    const source = this.background.texture.getSourceImage() as HTMLImageElement;
    const cover = Math.max(width / source.width, height / source.height);
    this.background.setPosition(width / 2, height / 2).setScale(cover);
  }
  private moveSelection(delta: number): void { if (this.modal) return; this.selected = Phaser.Math.Wrap(this.selected + delta, 0, this.buttons.length); this.updateFocus(); }
  private updateFocus(): void { this.buttons.forEach((button, index) => button.setStroke(index === this.selected ? '#e8d9b5' : '#00000000', index === this.selected ? 3 : 0)); }
  private activateSelected(): void { this.buttons[this.selected]?.emit('pointerup'); }
  private showModal(title: string, body: string): void {
    this.closeModal(); const { width, height } = this.scale;
    const panel = this.add.rectangle(0, 0, 690, 300, 0x17140f, 0.96).setStrokeStyle(3, THEME.sand);
    const heading = this.add.text(0, -90, title, { fontFamily: 'Georgia', fontSize: '30px', color: THEME.paper }).setOrigin(0.5);
    const copy = this.add.text(0, 10, body, { fontFamily: 'Georgia', fontSize: '21px', color: '#ddd1b5', align: 'center', wordWrap: { width: 600 } }).setOrigin(0.5);
    const hint = this.add.text(0, 115, 'Échap pour fermer', { fontFamily: 'Georgia', fontSize: '16px', color: '#aaa08a' }).setOrigin(0.5);
    this.modal = this.add.container(width / 2, height / 2, [panel, heading, copy, hint]).setDepth(50);
  }
  private closeModal(): void { this.modal?.destroy(); this.modal = undefined; }
  private transitionTo(scene: string): void { this.cameras.main.fadeOut(350, 23, 20, 15); this.time.delayedCall(350, () => this.scene.start(scene)); }
}
