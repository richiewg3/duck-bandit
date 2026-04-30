import Phaser from 'phaser';

export class Controls {
  readonly cursors: Phaser.Types.Input.Keyboard.CursorKeys;

  constructor(scene: Phaser.Scene) {
    this.cursors = scene.input.keyboard!.createCursorKeys();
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
}
