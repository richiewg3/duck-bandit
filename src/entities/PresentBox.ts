import Phaser from 'phaser';
import { Pickup, PickupType } from './Pickup';

export class PresentBox extends Phaser.Physics.Arcade.Sprite {
  private opened = false;
  private readonly pickupType: PickupType;

  constructor(scene: Phaser.Scene, x: number, y: number, pickupType: PickupType) {
    super(scene, x, y, 'presentClosed');
    this.pickupType = pickupType;

    scene.add.existing(this);
    scene.physics.add.existing(this, true);
  }

  activate(): Pickup | null {
    if (this.opened) {
      return null;
    }

    this.opened = true;
    this.setTexture('presentOpen');
    // TODO: Replace placeholder state swap with final opening animation.

    const pickup = new Pickup(this.scene, this.x, this.y - 20, this.pickupType);
    pickup.setVelocityY(-160);
    return pickup;
  }
}
