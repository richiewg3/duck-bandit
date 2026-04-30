import Phaser from 'phaser';

export type PickupType = 'diamond' | 'apple' | 'goldenApple';

export class Pickup extends Phaser.Physics.Arcade.Sprite {
  readonly pickupType: PickupType;

  constructor(scene: Phaser.Scene, x: number, y: number, pickupType: PickupType) {
    super(scene, x, y, pickupType);
    this.pickupType = pickupType;

    scene.add.existing(this);
    scene.physics.add.existing(this);

    this.setBounce(0.2);
    this.setCollideWorldBounds(true);
  }
}
