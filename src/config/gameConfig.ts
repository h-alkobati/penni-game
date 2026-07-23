/** Centralized rules and persistence settings for the game. */
export const GAME_CONFIG = {
  initialNonNumberValue: 5,
  tilesPerHand: 3,
  maxReshuffles: 2,
  minTileValue: 0,
  maxTileValue: 10,
  winScore: 100,
  lossScore: 50,
  leaderboardSize: 5,
  leaderboardStorageKey: 'mahjong_leaderboard',
  specialTileNames: [
    'Red Dragon',
    'Green Dragon',
    'White Dragon',
    'East Wind',
    'South Wind',
    'West Wind',
    'North Wind',
  ],
} as const;

/** Creates the starting value map for every special tile. */
export const createInitialNonNumberValues = (): Record<string, number> =>
  Object.fromEntries(
    GAME_CONFIG.specialTileNames.map((tileName) => [
      tileName,
      GAME_CONFIG.initialNonNumberValue,
    ]),
  );
