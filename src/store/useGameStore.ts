import { create } from 'zustand';
import type { GameStore, Hand, BetChoice, LeaderboardEntry } from '../types/game';
import { GAME_CONFIG, createInitialNonNumberValues } from '../config/gameConfig';
import { createFreshDeck, shuffleDeck } from '../utils/deckBuilder';


const getInitialLeaderboard = (): LeaderboardEntry[] => {
  if (typeof window === 'undefined') return [];
  try {
    const saved = localStorage.getItem('mahjong_leaderboard');
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    console.error('Failed to load leaderboard from localStorage', e);
    return [];
  }
};


export const useGameStore = create<GameStore>((set, get) => ({
  status: 'IDLE',
  drawPile: [], // The draw pile starts empty until a game is started
  discardPile: [],
  reshuffleCount: 0,
  currentHand: null,
  history: [],
  score: 0,
  nonNumberValues: createInitialNonNumberValues(),
  gameOverReason: null,
  leaderboard: getInitialLeaderboard(), // Load leaderboard from localStorage on initialization

  
  /**
   * Start a new game session.
   * Initializes the draw pile, current hand, score and dynamic tile values.
   */
  startGame: () => {
    const initialNonNumber = createInitialNonNumberValues();
    
    const deck = createFreshDeck(initialNonNumber);
    const initialTiles = deck.slice(0, GAME_CONFIG.tilesPerHand);
    const remainingDeck = deck.slice(GAME_CONFIG.tilesPerHand);
    


    // Calcuate the total value of the initial hand.
    const initialHand: Hand = {
      id: Date.now().toString(),
      tiles: initialTiles,
      totalValue: initialTiles.reduce((acc, t) => acc + t.value, 0),
    };
    
    // Set the initial game state.
    set({
      status: 'PLAYING',
      drawPile: remainingDeck, // Remaining tiles after dealing the initial hand
      discardPile: [], // No tiles have been discarded yet
      reshuffleCount: 0,
      currentHand: initialHand,
      history: [],
      score: 0,
      nonNumberValues: initialNonNumber, // Reset dynamic values for special tiles
      gameOverReason: null,
    });
  },

  /**
   * Place a bet and deal the next hand.
   * - Handles reshuffling when the draw pile is low
   * - Resolves win / loss / tie logic
   * - Updates dynamic non-number tile values and detects game-over conditions
   * @param bet - Player's bet choice ('HIGHER' | 'LOWER')
   */
  placeBetAndDeal: (bet: BetChoice) => {
    const state = get(); // get all states;
    if (state.status !== 'PLAYING' || !state.currentHand) return;

    let currentDrawPile = [...state.drawPile];
    
    // Combine the current hand's tiles with the discard pile for reshuffling if needed.
    let currentDiscardPile = [...state.discardPile, ...state.currentHand.tiles];
    let reshuffleCount = state.reshuffleCount;
    
    // Reshuffle when the draw pile cannot provide a complete hand.
    if (currentDrawPile.length < GAME_CONFIG.tilesPerHand) {
      reshuffleCount += 1;

      // End the game after the configured number of reshuffles.
      if (reshuffleCount >= GAME_CONFIG.maxReshuffles) {
        set({
          status: 'GAME_OVER',
          gameOverReason: `The Draw Pile was exhausted ${GAME_CONFIG.maxReshuffles} times.`,
        });
        return;
      }
      
      
      // Combine the draw and discard piles, shuffle, and reset the discard pile.
      const combined = [...currentDrawPile, ...currentDiscardPile];
      
      currentDrawPile = shuffleDeck(combined);
      currentDiscardPile = [];
    }
    // End Reshuffling logic
    
    // Deal the next hand.
    const newTiles = currentDrawPile.slice(0, GAME_CONFIG.tilesPerHand);
    const nextDrawPile = currentDrawPile.slice(GAME_CONFIG.tilesPerHand);
    
    const newHandValue = newTiles.reduce((acc, t) => acc + t.value, 0);
    const prevHandValue = state.currentHand.totalValue;

    // Resolve the bet by comparing the new hand with the previous hand.
    const isTie = newHandValue === prevHandValue;
    const isWin = !isTie && (
      (bet === 'HIGHER' && newHandValue > prevHandValue) ||
      (bet === 'LOWER' && newHandValue < prevHandValue)
    );

    // Update the dynamic values of any special tiles in the new hand.
    const updatedNonNumberValues = { ...state.nonNumberValues };
    let triggerGameOverByValue = false;
    let gameOverTileName = '';
    console.log(updatedNonNumberValues, 'updatedNonNumberValues');
    newTiles.forEach((tile) => {
      if (tile.category !== 'NUMBER' && !isTie) {
        const currentVal =
          updatedNonNumberValues[tile.name] ?? GAME_CONFIG.initialNonNumberValue;
        const newVal = isWin ? currentVal + 1 : currentVal - 1;

        updatedNonNumberValues[tile.name] = newVal;

        // A special tile reaching either configured limit ends the game.
        if (
          newVal <= GAME_CONFIG.minTileValue ||
          newVal >= GAME_CONFIG.maxTileValue
        ) {
          triggerGameOverByValue = true;
          gameOverTileName = tile.name;
        }
      }
    });

    // Mark the previous hand as completed and add it to history.
    const completedHand: Hand = {
      ...state.currentHand,
      bet,
      isWin,
    };

    const newHand: Hand = {
      id: Date.now().toString(),
      tiles: newTiles,
      totalValue: newHandValue,
    };
    /**
     * Compute the new score after resolving the bet.
     * Keeps score >= 0 and does not change on ties.
     */
    const computeNewScore = (prevScore: number, won: boolean, tie: boolean) => {
      if (tie) return prevScore;
      return won ? prevScore + GAME_CONFIG.winScore : Math.max(0, prevScore - GAME_CONFIG.lossScore);
    };

    const newScore = computeNewScore(state.score, isWin, isTie);
    

    // Commit either the game-over state or the next playable state.
    if (triggerGameOverByValue) {
      set({
        status: 'GAME_OVER',
        gameOverReason: `Tile "${gameOverTileName}" value reached limits (${GAME_CONFIG.minTileValue} or ${GAME_CONFIG.maxTileValue}).`,
        score: newScore,
        history: [completedHand, ...state.history],
        nonNumberValues: updatedNonNumberValues,
      });
    } else {
      set({
        drawPile: nextDrawPile,
        discardPile: currentDiscardPile,
        reshuffleCount,
        currentHand: newHand,
        history: [completedHand, ...state.history],
        score: newScore,
        nonNumberValues: updatedNonNumberValues,
      });
    }
  },

  resetGame: () => set({ status: 'IDLE', currentHand: null, history: [] }),

  /**
   * Reset the game to an idle state.
   * Note: This preserves leaderboard and other persisted data.
   */

  saveScore: (playerName: string) => {
    const { score, leaderboard } = get();
    const newEntry: LeaderboardEntry = {
      id: Date.now().toString(),
      playerName,
      score,
      date: new Date().toLocaleDateString(),
    };

    const updatedLeaderboard = [...leaderboard, newEntry]
      .sort((a, b) => b.score - a.score)
      .slice(0, GAME_CONFIG.leaderboardSize);

    if (typeof window !== 'undefined') {
    try {
      localStorage.setItem('mahjong_leaderboard', JSON.stringify(updatedLeaderboard));
    } catch (e) {
      console.error('Failed to save score to localStorage', e);
    }
  }
    set({ leaderboard: updatedLeaderboard });
  },
}));

