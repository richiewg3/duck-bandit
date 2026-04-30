import Phaser from 'phaser';
import { SceneKeys } from '../systems/SceneKeys';

export class BootScene extends Phaser.Scene {
  constructor() {
    super(SceneKeys.Boot);
  }

  create(): void {
    // TODO: Replace generated placeholder textures with final pixel-art sprite sheets.
    const gfx = this.add.graphics();
    gfx.fillStyle(0x4cd964, 1);
    gfx.fillRect(0, 0, 24, 24);
    gfx.generateTexture('player', 24, 24);

    gfx.clear();
    gfx.fillStyle(0x8b5a2b, 1);
    gfx.fillRect(0, 0, 64, 16);
    gfx.generateTexture('platform', 64, 16);

    gfx.clear();
    gfx.fillStyle(0x87ceeb, 1);
    gfx.fillRect(0, 0, 8, 8);
    gfx.generateTexture('pixel', 8, 8);

    gfx.destroy();

    this.scene.start(SceneKeys.Preload);
  }
}
