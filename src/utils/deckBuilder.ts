import { type Tile } from '../types/game';

/** Builds and shuffles a fresh deck using the current special-tile values. */
export const createFreshDeck = (nonNumberValues: Record<string, number>): Tile[] => {
  const deck: Tile[] = [];

  // Number tiles are represented by four copies of each value from 1 to 9.
  for (let i = 1; i <= 9; i++) {
    for (let count = 0; count < 4; count++) {
      deck.push({
        id: `num-${i}-${count}-${Math.random().toString(36).substr(2, 5)}`,
        category: 'NUMBER',
        name: `Tile ${i}`,
        value: i,
        faceValue: i,
        code: `${i}`
      });
    }
  }

  // Dragon tiles use their current dynamic values.
  const dragons = ['Red Dragon', 'Green Dragon', 'White Dragon'];
  dragons.forEach((dragon) => {
    for (let count = 0; count < 4; count++) {
      deck.push({
        id: `dragon-${dragon}-${count}-${Math.random().toString(36).substr(2, 5)}`,
        category: 'DRAGON',
        name: dragon,
        value: nonNumberValues[dragon] ?? 5,
        code: dragon[0]
      });
    }
  });

  // Wind tiles use their current dynamic values.
  const winds = ['East Wind', 'South Wind', 'West Wind', 'North Wind'];
  winds.forEach((wind) => {
    for (let count = 0; count < 4; count++) {
      deck.push({
        id: `wind-${wind}-${count}-${Math.random().toString(36).substr(2, 5)}`,
        category: 'WIND',
        name: wind,
        value: nonNumberValues[wind] ?? 5,
        code: wind[0]
      });
    }
  });

  // Shuffle the completed deck before returning it.
  return shuffleDeck(deck);
};

export const shuffleDeck = (deck: Tile[]): Tile[] => {
  const shuffled = [...deck];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const temp = shuffled[i];
    shuffled[i] = shuffled[j];
    shuffled[j] = temp;
  }
  return shuffled;
};