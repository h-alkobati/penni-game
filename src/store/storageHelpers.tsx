import type { LeaderboardEntry } from '../types/game';
import { GAME_CONFIG } from '../config/gameConfig';

const STORAGE_KEY = GAME_CONFIG.leaderboardStorageKey;
// Loads the leaderboard from localStorage, returning an empty array if not found or on error.
export const loadLeaderboard = (): LeaderboardEntry[] => {
  if (typeof window === 'undefined') return [];
  try {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? JSON.parse(saved) : [];
  } catch (e) {
    console.error('Failed to load leaderboard from localStorage', e);
    return [];
  }
};
// saveLeaderboard saves the leaderboard to localStorage and returns the updated leaderboard.
export const saveLeaderboard = (
  playerName: string,
  score: number,
  currentLeaderboard: LeaderboardEntry[]
): LeaderboardEntry[] => {
  const newEntry: LeaderboardEntry = {
    id: Date.now().toString(),
    playerName,
    score,
    date: new Date().toLocaleDateString(),
  };

  const updatedLeaderboard = [...currentLeaderboard, newEntry]
    .sort((a, b) => b.score - a.score)
    .slice(0, GAME_CONFIG.leaderboardSize);

  if (typeof window !== 'undefined') {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(updatedLeaderboard));
    } catch (e) {
      console.error('Failed to save score to localStorage', e);
    }
  }

  return updatedLeaderboard;
};