import Phaser from 'phaser';
import { Player } from '../entities/Player';
import { level1Platforms } from '../data/LevelData';
import { Controls } from '../systems/Controls';
import { SceneKeys } from '../systems/SceneKeys';

export class Level1Scene extends Phaser.Scene {
  private player?: Player;

  constructor() {
    super(SceneKeys.Level1);
  }

  create(): void {
    this.cameras.main.setBackgroundColor('#6cb4ee');
    this.physics.world.setBounds(0, 0, 2400, 720);
    this.cameras.main.setBounds(0, 0, 2400, 720);

    const platforms = this.physics.add.staticGroup();

    for (const platform of level1Platforms) {
      const tileCount = Math.ceil(platform.width / 64);
      for (let i = 0; i < tileCount; i += 1) {
        const tileX = platform.x - platform.width / 2 + 32 + i * 64;
        const tile = platforms.create(tileX, platform.y, 'platform') as Phaser.Physics.Arcade.Sprite;
        tile.setDisplaySize(64, platform.height);
        tile.refreshBody();
      }
    }

    const controls = new Controls(this);
    this.player = new Player(this, 100, 500, controls);
    this.physics.add.collider(this.player, platforms);

    this.cameras.main.startFollow(this.player, true, 0.1, 0.1);
    this.cameras.main.setDeadzone(200, 140);

    this.add.text(20, 60, 'Level 1: Grassland (Placeholder)', {
      color: '#0d2438',
      fontFamily: 'monospace',
      fontSize: '20px'
    }).setScrollFactor(0);
  }

  update(): void {
    this.player?.update();
  }
}
