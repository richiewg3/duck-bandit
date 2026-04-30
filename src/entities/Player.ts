import Phaser from 'phaser';
import { Controls } from '../systems/Controls';

const PLAYER_SPEED = 240;
const PLAYER_JUMP_FORCE = 460;
const PLAYER_GRAVITY_Y = 1100;
const FIRE_COOLDOWN_MS = 180;

export class Player extends Phaser.Physics.Arcade.Sprite {
  private controls: Controls;
  private lastShotTime = 0;

  constructor(scene: Phaser.Scene, x: number, y: number, controls: Controls) {
    super(scene, x, y, 'player');
    this.controls = controls;

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setCollideWorldBounds(true);
    this.setGravityY(PLAYER_GRAVITY_Y);
  }

  update(): void {
    if (this.controls.left) {
      this.setVelocityX(-PLAYER_SPEED);
      this.setFlipX(true);
    } else if (this.controls.right) {
      this.setVelocityX(PLAYER_SPEED);
      this.setFlipX(false);
    } else {
      this.setVelocityX(0);
    }

    const body = this.body as Phaser.Physics.Arcade.Body | null;
    if (this.controls.jumpPressed && body?.blocked.down) {
      this.setVelocityY(-PLAYER_JUMP_FORCE);
    }
  }

  shouldShoot(now: number): boolean {
    if (!this.controls.shootPressed || now - this.lastShotTime < FIRE_COOLDOWN_MS) {
      return false;
    }

    this.lastShotTime = now;
    return true;
  }
}
