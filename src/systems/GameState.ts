export interface GameState {
  level: number;
  score: number;
  lives: number;
  hasDuck: boolean;
}

export const initialGameState: GameState = {
  level: 1,
  score: 0,
  lives: 3,
  hasDuck: false
};
