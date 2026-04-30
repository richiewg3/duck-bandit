import Phaser from 'phaser';
import { SceneKeys } from '../systems/SceneKeys';

export class Level3Scene extends Phaser.Scene {
  constructor() {
    super(SceneKeys.Level3);
  }

  create(): void {
    this.cameras.main.setBackgroundColor('#2d1f4a');
    this.add.text(640, 360, 'Level 3: Giant Tree Castle (Stub)', {
      color: '#ffffff',
      fontFamily: 'monospace',
      fontSize: '28px'
    }).setOrigin(0.5);
  }
}
