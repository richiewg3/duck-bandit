import Phaser from 'phaser';

export class HUD {
  private readonly scoreText: Phaser.GameObjects.Text;

  constructor(scene: Phaser.Scene) {
    this.scoreText = scene.add.text(16, 16, 'Score: 0', {
      color: '#ffffff',
      fontFamily: 'monospace',
      fontSize: '20px'
    }).setScrollFactor(0);
  }

  setScore(score: number): void {
    this.scoreText.setText(`Score: ${score}`);
  }
}
