import Phaser from 'phaser';
import { HUD } from '../ui/HUD';
import { SceneKeys } from '../systems/SceneKeys';

export class UIScene extends Phaser.Scene {
  private hud?: HUD;

  constructor() {
    super(SceneKeys.UI);
  }

  create(): void {
    this.hud = new HUD(this);
    this.hud.update({ health: 100, diamonds: 0, fireCharges: 25 });
  }
}
