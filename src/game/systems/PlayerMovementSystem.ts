import Phaser from 'phaser';
import { GAME } from '../constants/gameConstants';
import { velocityFromInput } from '../utils/movement';

export class PlayerMovementSystem {
  private cursors: Phaser.Types.Input.Keyboard.CursorKeys;
  private keys: Record<'w' | 'a' | 's' | 'd' | 'z' | 'q', Phaser.Input.Keyboard.Key>;
  constructor(scene: Phaser.Scene, private player: Phaser.Physics.Arcade.Sprite) {
    if (!scene.input.keyboard) throw new Error('Clavier Phaser indisponible');
    this.cursors = scene.input.keyboard.createCursorKeys();
    this.keys = scene.input.keyboard.addKeys('W,A,S,D,Z,Q') as typeof this.keys;
  }
  update(): void {
    const left = this.cursors.left.isDown || this.keys.a.isDown || this.keys.q.isDown;
    const right = this.cursors.right.isDown || this.keys.d.isDown;
    const up = this.cursors.up.isDown || this.keys.w.isDown || this.keys.z.isDown;
    const down = this.cursors.down.isDown || this.keys.s.isDown;
    const velocity = velocityFromInput({ x: Number(right) - Number(left), y: Number(down) - Number(up) }, GAME.playerSpeed);
    this.player.setVelocity(velocity.x, velocity.y);
    if (velocity.x !== 0 || velocity.y !== 0) this.player.setRotation(Math.atan2(velocity.y, velocity.x) + Math.PI / 2);
  }
}
