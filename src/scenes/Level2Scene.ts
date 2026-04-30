import Phaser from 'phaser';
import { SceneKeys } from '../systems/SceneKeys';

export class Level2Scene extends Phaser.Scene {
  constructor() {
    super(SceneKeys.Level2);
  }

  create(): void {
    this.cameras.main.setBackgroundColor('#443322');
    this.add.text(640, 360, 'Level 2: Farmland (Stub)', {
      color: '#ffffff',
      fontFamily: 'monospace',
      fontSize: '32px'
    }).setOrigin(0.5);
  }
}
