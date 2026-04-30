export interface GameState {
  level: number;
  health: number;
  maxHealth: number;
  diamondCount: number;
  fireCharges: number;
  maxFireCharges: number;
}

export const initialGameState: GameState = {
  level: 1,
  health: 100,
  maxHealth: 100,
  diamondCount: 0,
  fireCharges: 25,
  maxFireCharges: 25
};
