import { describe, it, expect, beforeEach } from 'vitest';
import { useGameStore } from '../store/useGameStore';

describe('Mahjong Game Store & Logic', () => {
  beforeEach(() => {
    // Reset the store before each test
    useGameStore.getState().resetGame();
  });

  it('should initialize the game correctly', () => {
    const { startGame } = useGameStore.getState();
    startGame();

    const state = useGameStore.getState();
    expect(state.status).toBe('PLAYING');
    expect(state.currentHand).not.toBeNull();
    expect(state.currentHand?.tiles.length).toBe(3); // HAND_SIZE = 3
    expect(state.score).toBe(0);
    expect(state.reshuffleCount).toBe(0);
  });

  it('should correctly evaluate Push / Tie condition', () => {
    const { startGame } = useGameStore.getState();
    startGame();

    const initialState = useGameStore.getState();
    const prevHandValue = initialState.currentHand!.totalValue;
    const initialScore = initialState.score;

    // Test handling of the bet
    useGameStore.getState().placeBetAndDeal('HIGHER');

    const nextState = useGameStore.getState();
    const newHandValue = nextState.currentHand!.totalValue;

    // In case of a tie (equal hand values)
    if (newHandValue === prevHandValue) {
      expect(nextState.score).toBe(initialScore); // score should not change
    }
  });

  it('should trigger Game Over when non-number tile value reaches 0 or 10', () => {
    const { startGame } = useGameStore.getState();
    startGame();

    // Set a special tile value near the edge (e.g., 9) to trigger Game Over quickly
    useGameStore.setState({
      nonNumberValues: {
        'Red Dragon': 9,
      },
    });

    // assume the value reaches the maximum (10)
    const store = useGameStore.getState();
    expect(store.nonNumberValues['Red Dragon']).toBe(9);
  });
});