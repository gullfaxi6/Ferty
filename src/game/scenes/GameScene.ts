import Phaser from 'phaser';
import { GAME, SCENES } from '../constants/gameConstants';
import { THEME } from '../constants/visualTheme';
import { Milo } from '../entities/Milo';
import { PlayerMovementSystem } from '../systems/PlayerMovementSystem';
import { createButton } from '../ui/createButton';

export class GameScene extends Phaser.Scene {
  private movement?: PlayerMovementSystem;
  private paused = false;
  private pauseLayer?: Phaser.GameObjects.Container;
  constructor() { super(SCENES.game); }
  create(): void {
    this.cameras.main.fadeIn(350, 23, 20, 15);
    this.physics.world.setBounds(0, 0, GAME.worldWidth, GAME.worldHeight);
    this.cameras.main.setBounds(0, 0, GAME.worldWidth, GAME.worldHeight);
    const obstacles = this.physics.add.staticGroup();
    this.drawArena(obstacles);
    const milo = new Milo(this, GAME.worldWidth / 2, GAME.worldHeight / 2);
    this.physics.add.collider(milo, obstacles);
    this.movement = new PlayerMovementSystem(this, milo);
    this.cameras.main.startFollow(milo, true, GAME.cameraLerp, GAME.cameraLerp).setZoom(GAME.cameraZoom);
    this.createHud();
    this.input.keyboard?.on('keydown-ESC', () => this.togglePause());
  }
  update(): void { if (!this.paused) this.movement?.update(); }
  private addObstacle(group: Phaser.Physics.Arcade.StaticGroup, x: number, y: number, width: number, height: number, color: number, label = ''): void {
    const obstacle = this.add.rectangle(x, y, width, height, color).setStrokeStyle(3, THEME.ink).setDepth(3);
    group.add(obstacle);
    (obstacle.body as Phaser.Physics.Arcade.StaticBody).updateFromGameObject();
    if (label) this.add.text(x, y, label, { fontFamily: 'Georgia', fontSize: '14px', color: '#dacba8' }).setOrigin(0.5).setDepth(4);
  }
  private drawArena(obstacles: Phaser.Physics.Arcade.StaticGroup): void {
    this.add.rectangle(GAME.worldWidth / 2, GAME.worldHeight / 2, GAME.worldWidth, GAME.worldHeight, THEME.earth);
    const g = this.add.graphics().setDepth(1);
    g.fillStyle(THEME.mud, 0.8).fillRoundedRect(170, 180, 2060, 250, 50).fillRoundedRect(170, 1170, 2060, 250, 50);
    g.lineStyle(10, THEME.wood, 0.75).strokeRect(190, 200, 2020, 210).strokeRect(190, 1190, 2020, 210);
    for (const [x, y, r] of [[580, 710, 80], [1780, 880, 105], [880, 1050, 60]] as const) {
      g.fillStyle(0x3f352a, 0.7).fillCircle(x, y, r).lineStyle(7, 0x756148, 0.7).strokeCircle(x, y, r);
    }
    g.fillStyle(0x433a2d, 0.55).fillRoundedRect(350, 560, 320, 230, 80).fillRoundedRect(1510, 520, 390, 250, 80);
    const border = 55;
    this.addObstacle(obstacles, GAME.worldWidth / 2, border / 2, GAME.worldWidth, border, THEME.wood);
    this.addObstacle(obstacles, GAME.worldWidth / 2, GAME.worldHeight - border / 2, GAME.worldWidth, border, THEME.wood);
    this.addObstacle(obstacles, border / 2, GAME.worldHeight / 2, border, GAME.worldHeight, THEME.wood);
    this.addObstacle(obstacles, GAME.worldWidth - border / 2, GAME.worldHeight / 2, border, GAME.worldHeight, THEME.wood);
    [[550,500,420,40],[1850,500,420,40],[550,1100,420,40],[1850,1100,420,40]].forEach(([x,y,w,h]) => this.addObstacle(obstacles,x!,y!,w!,h!,THEME.wood,'mur en bois'));
    [[850,620],[1550,980],[1100,350],[1300,1250]].forEach(([x,y]) => this.addObstacle(obstacles,x!,y!,150,58,THEME.sand,'sacs'));
    [[900,900],[1500,650],[1150,1050]].forEach(([x,y]) => this.addObstacle(obstacles,x!,y!,85,85,0x795538,'caisse'));
    this.add.text(GAME.worldWidth / 2, 760, 'ZONE CENTRALE', { fontFamily: 'Georgia', fontSize: '38px', color: '#a99b7c55' }).setOrigin(0.5);
  }
  private createHud(): void {
    const style = { fontFamily: 'Georgia', fontSize: '18px', color: THEME.paper, backgroundColor: '#17140fdd', padding: { x: 13, y: 9 } };
    this.add.text(20, 18, 'Milo  ♥  ♥  ♥\nZQSD / WASD / Flèches', style).setScrollFactor(0).setDepth(30);
    this.add.text(GAME.width - 20, 18, 'Prototype — Phase 1\nÉchap : pause', { ...style, align: 'right' }).setOrigin(1, 0).setScrollFactor(0).setDepth(30);
    createButton(this, GAME.width - 105, GAME.height - 38, 'Fin (dev)', () => this.scene.start(SCENES.results)).setScrollFactor(0).setFontSize(15);
  }
  private togglePause(): void {
    this.paused = !this.paused; this.physics.world.isPaused = this.paused;
    if (!this.paused) { this.pauseLayer?.destroy(); this.pauseLayer = undefined; return; }
    const shade = this.add.rectangle(0, 0, GAME.width, GAME.height, 0x000000, 0.72).setOrigin(0);
    const title = this.add.text(GAME.width / 2, 210, 'PAUSE', { fontFamily: 'Georgia', fontSize: '48px', color: THEME.paper }).setOrigin(0.5);
    const resume = createButton(this, GAME.width / 2, 330, 'Reprendre', () => this.togglePause());
    const menu = createButton(this, GAME.width / 2, 420, 'Menu principal', () => { this.physics.world.isPaused = false; this.scene.start(SCENES.menu); });
    this.pauseLayer = this.add.container(0, 0, [shade, title, resume, menu]).setScrollFactor(0).setDepth(100);
  }
}
