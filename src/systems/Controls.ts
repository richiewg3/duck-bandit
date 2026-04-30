import Phaser from 'phaser';

export class Controls {
  readonly cursors: Phaser.Types.Input.Keyboard.CursorKeys;
  readonly shootKey: Phaser.Input.Keyboard.Key;

  constructor(scene: Phaser.Scene) {
    this.cursors = scene.input.keyboard!.createCursorKeys();
    this.shootKey = scene.input.keyboard!.addKey(Phaser.Input.Keyboard.KeyCodes.X);
  }

  get left(): boolean {
    return !!this.cursors.left?.isDown;
  }

  get right(): boolean {
    return !!this.cursors.right?.isDown;
  }

  get jumpPressed(): boolean {
    return !!Phaser.Input.Keyboard.JustDown(this.cursors.space!) || !!Phaser.Input.Keyboard.JustDown(this.cursors.up!);
  }

  get shootPressed(): boolean {
    return Phaser.Input.Keyboard.JustDown(this.shootKey);
  }
}
