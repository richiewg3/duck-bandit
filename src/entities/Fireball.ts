import Phaser from 'phaser';

const FIREBALL_SPEED = 440;

export class Fireball extends Phaser.Physics.Arcade.Sprite {
  constructor(scene: Phaser.Scene, x: number, y: number, facingLeft: boolean) {
    super(scene, x, y, 'fireball');

    scene.add.existing(this);
    scene.physics.add.existing(this);

    (this.body as Phaser.Physics.Arcade.Body).setAllowGravity(false);
    this.setVelocityX(facingLeft ? -FIREBALL_SPEED : FIREBALL_SPEED);
    this.setSize(12, 12);
  }
}
