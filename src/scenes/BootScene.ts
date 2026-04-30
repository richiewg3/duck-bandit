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
    gfx.fillStyle(0xff8c00, 1);
    gfx.fillRect(0, 0, 14, 10);
    gfx.generateTexture('fireball', 14, 10);

    gfx.clear();
    gfx.fillStyle(0xe03a3e, 1);
    gfx.fillRect(0, 0, 22, 22);
    gfx.generateTexture('walkerEnemy', 22, 22);

    gfx.clear();
    gfx.fillStyle(0xff00ff, 1);
    gfx.fillRect(0, 0, 16, 16);
    gfx.generateTexture('diamond', 16, 16);

    gfx.clear();
    gfx.fillStyle(0xff4f4f, 1);
    gfx.fillCircle(10, 10, 10);
    gfx.generateTexture('apple', 20, 20);

    gfx.clear();
    gfx.fillStyle(0xffd700, 1);
    gfx.fillCircle(10, 10, 10);
    gfx.generateTexture('goldenApple', 20, 20);

    gfx.clear();
    gfx.fillStyle(0x7e57c2, 1);
    gfx.fillRect(0, 0, 26, 26);
    gfx.generateTexture('presentClosed', 26, 26);

    gfx.clear();
    gfx.fillStyle(0x424242, 1);
    gfx.fillRect(0, 0, 26, 26);
    gfx.generateTexture('presentOpen', 26, 26);

    gfx.destroy();

    this.scene.start(SceneKeys.Preload);
  }
}
