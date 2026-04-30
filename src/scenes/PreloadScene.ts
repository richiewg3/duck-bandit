import Phaser from 'phaser';
import { SceneKeys } from '../systems/SceneKeys';

export class PreloadScene extends Phaser.Scene {
  constructor() {
    super(SceneKeys.Preload);
  }

  create(): void {
    // TODO: Load production assets for all levels here.
    this.scene.start(SceneKeys.Title);
  }
}
