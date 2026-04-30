import { BaseEnemy } from './BaseEnemy';

const WALK_SPEED = 70;

export class WalkerEnemy extends BaseEnemy {
  constructor(scene: Phaser.Scene, x: number, y: number) {
    super(scene, x, y, 'walkerEnemy');
    this.setVelocityX(-WALK_SPEED);
    this.setBounce(0);
  }

  update(): void {
    const body = this.body as Phaser.Physics.Arcade.Body;
    if (body.blocked.left) {
      this.setVelocityX(WALK_SPEED);
      this.setFlipX(false);
    } else if (body.blocked.right) {
      this.setVelocityX(-WALK_SPEED);
      this.setFlipX(true);
    }
  }
}
