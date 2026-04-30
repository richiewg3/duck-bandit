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
    this.hud.setScore(0);
  }
}
