import Phaser from 'phaser';

type HudState = {
  health: number;
  diamonds: number;
  fireCharges: number;
};

export class HUD {
  private readonly healthText: Phaser.GameObjects.Text;
  private readonly diamondsText: Phaser.GameObjects.Text;
  private readonly fireText: Phaser.GameObjects.Text;

  constructor(scene: Phaser.Scene) {
    this.healthText = scene.add.text(16, 16, '', {
      color: '#ffffff',
      fontFamily: 'monospace',
      fontSize: '20px'
    }).setScrollFactor(0);

    this.diamondsText = scene.add.text(16, 44, '', {
      color: '#ffffff',
      fontFamily: 'monospace',
      fontSize: '20px'
    }).setScrollFactor(0);

    this.fireText = scene.add.text(16, 72, '', {
      color: '#ffffff',
      fontFamily: 'monospace',
      fontSize: '20px'
    }).setScrollFactor(0);
  }

  update(state: HudState): void {
    this.healthText.setText(`Health: ${state.health}`);
    this.diamondsText.setText(`Diamonds: ${state.diamonds}`);
    this.fireText.setText(`Fire: ${state.fireCharges}`);
  }
}
