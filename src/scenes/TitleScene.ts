import Phaser from 'phaser';
import { SceneKeys } from '../systems/SceneKeys';

export class TitleScene extends Phaser.Scene {
  constructor() {
    super(SceneKeys.Title);
  }

  create(): void {
    const { width, height } = this.scale;

    this.cameras.main.setBackgroundColor('#19222f');
    this.add.text(width / 2, height / 2 - 70, 'Duck Bandit', {
      color: '#ffe066',
      fontFamily: 'monospace',
      fontSize: '64px'
    }).setOrigin(0.5);

    this.add.text(width / 2, height / 2 + 15, 'Press Enter to Start', {
      color: '#ffffff',
      fontFamily: 'monospace',
      fontSize: '28px'
    }).setOrigin(0.5);

    this.input.keyboard?.once('keydown-ENTER', () => {
      this.scene.start(SceneKeys.Level1);
      this.scene.launch(SceneKeys.UI);
    });
  }
}
