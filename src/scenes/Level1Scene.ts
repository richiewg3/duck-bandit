import Phaser from 'phaser';
import { Player } from '../entities/Player';
import { level1Platforms } from '../data/LevelData';
import { Controls } from '../systems/Controls';
import { SceneKeys } from '../systems/SceneKeys';
import { HUD } from '../ui/HUD';
import { initialGameState, type GameState } from '../systems/GameState';
import { Fireball } from '../entities/Fireball';
import { WalkerEnemy } from '../enemies/WalkerEnemy';
import { Pickup } from '../entities/Pickup';
import { PresentBox } from '../entities/PresentBox';

export class Level1Scene extends Phaser.Scene {
  private player?: Player;
  private hud?: HUD;
  private state: GameState = { ...initialGameState };
  private invulnerableUntil = 0;
  private fireballs?: Phaser.Physics.Arcade.Group;
  private enemies?: Phaser.Physics.Arcade.Group;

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
    this.hud = new HUD(this);

    this.fireballs = this.physics.add.group();
    this.enemies = this.physics.add.group();
    const pickups = this.physics.add.group();
    const presents = this.physics.add.group();

    this.enemies.add(new WalkerEnemy(this, 760, 360));
    presents.add(new PresentBox(this, 380, 525, 'goldenApple'));
    pickups.add(new Pickup(this, 510, 460, 'diamond'));
    pickups.add(new Pickup(this, 1110, 290, 'apple'));

    this.physics.add.collider(this.player, platforms);
    this.physics.add.collider(this.enemies, platforms);
    this.physics.add.collider(pickups, platforms);
    this.physics.add.collider(this.fireballs, platforms, (fireballObj) => fireballObj.destroy());

    this.physics.add.overlap(this.player, pickups, (_player, pickupObj) => {
      const pickup = pickupObj as Pickup;
      if (pickup.pickupType === 'diamond') this.state.diamondCount += 1;
      else if (pickup.pickupType === 'apple') this.state.health = Math.min(this.state.maxHealth, this.state.health + 20);
      else this.state.fireCharges = Math.min(this.state.maxFireCharges, this.state.fireCharges + 10);
      pickup.destroy();
      this.refreshHud();
    });

    this.physics.add.overlap(this.player, presents, (_player, presentObj) => {
      const spawned = (presentObj as PresentBox).activate();
      if (spawned) {
        pickups.add(spawned);
        this.physics.add.collider(spawned, platforms);
      }
    });

    this.physics.add.overlap(this.fireballs, this.enemies, (fireballObj, enemyObj) => {
      fireballObj.destroy();
      (enemyObj as WalkerEnemy).takeDamage(1);
    });

    this.physics.add.collider(this.player, this.enemies, (playerObj, enemyObj) => {
      const playerSprite = playerObj as Phaser.Physics.Arcade.Sprite;
      const enemySprite = enemyObj as Phaser.Physics.Arcade.Sprite;
      const body = playerSprite.body as Phaser.Physics.Arcade.Body;
      const enemyBody = enemySprite.body as Phaser.Physics.Arcade.Body;
      const stomped = body.velocity.y > 0 && body.bottom <= enemyBody.top + 10;
      if (stomped) {
        (enemyObj as WalkerEnemy).takeDamage(1);
        playerSprite.setVelocityY(-280);
      } else {
        this.damagePlayer(15);
      }
    });

    this.cameras.main.startFollow(this.player, true, 0.1, 0.1);
    this.cameras.main.setDeadzone(200, 140);
    this.add.text(20, 100, 'Arrows Move, Space Jump, X Shoot', { color: '#0d2438', fontFamily: 'monospace', fontSize: '20px' }).setScrollFactor(0);
    this.refreshHud();
  }

  update(time: number): void {
    this.player?.update();

    if (this.player && this.fireballs && this.player.shouldShoot(time) && this.state.fireCharges > 0) {
      this.fireballs.add(new Fireball(this, this.player.x + (this.player.flipX ? -18 : 18), this.player.y, this.player.flipX));
      this.state.fireCharges -= 1;
      this.refreshHud();
    }

    this.enemies?.getChildren().forEach((enemy) => (enemy as WalkerEnemy).update());
  }

  private damagePlayer(amount: number): void {
    if (this.time.now < this.invulnerableUntil) return;

    this.state.health -= amount;
    this.invulnerableUntil = this.time.now + 1000;
    this.player?.setTint(0xff0000);
    this.time.delayedCall(120, () => this.player?.clearTint());
    this.refreshHud();

    if (this.state.health <= 0) this.scene.restart();
  }

  private refreshHud(): void {
    this.hud?.update({ health: this.state.health, diamonds: this.state.diamondCount, fireCharges: this.state.fireCharges });
  }
}
