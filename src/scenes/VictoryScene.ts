import Phaser from 'phaser';
import { SceneKeys } from '../systems/SceneKeys';

export class VictoryScene extends Phaser.Scene {
  constructor() {
    super(SceneKeys.Victory);
  }

  create(): void {
    this.cameras.main.setBackgroundColor('#0d4020');
    this.add.text(640, 360, 'Victory! You got the duck!', {
      color: '#ffee88',
      fontFamily: 'monospace',
      fontSize: '40px'
    }).setOrigin(0.5);
  }
}
