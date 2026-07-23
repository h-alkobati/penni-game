export type TileCategory = 'NUMBER' | 'DRAGON' | 'WIND';

export interface Tile {
  id: string;
  category: TileCategory;
  name: string;
  value: number;       // Current value used when calculating a hand total.
  faceValue?: number;  // Original face value for NUMBER tiles.
  code: string;        // Short display code or tile name.
}

export type BetChoice = 'HIGHER' | 'LOWER';

/** A dealt hand and its optional result after a bet is resolved. */
export interface Hand {
  id: string;
  tiles: Tile[];
  totalValue: number;
  bet?: BetChoice;
  isWin?: boolean;
}

export interface LeaderboardEntry {
  id: string;
  playerName: string;
  score: number;
  date: string;
}

export type GameStatus = 'IDLE' | 'PLAYING' | 'GAME_OVER';

export interface GameStore {
  // States
  status: GameStatus;
  drawPile: Tile[];
  discardPile: Tile[];
  reshuffleCount: number;
  currentHand: Hand | null;
  history: Hand[];
  score: number;
  nonNumberValues: Record<string, number>;
  gameOverReason: string | null;
  leaderboard: LeaderboardEntry[];

  // Actions
  startGame: () => void;
  placeBetAndDeal: (bet: BetChoice) => void;
  resetGame: () => void;
  saveScore: (playerName: string) => void;
}