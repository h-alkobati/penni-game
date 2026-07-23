import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { Play, Trophy, Dices } from 'lucide-react';

export const LandingPage: React.FC = () => {
  const { startGame, leaderboard } = useGameStore();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 flex flex-col justify-center items-center p-4">
      <div className="max-w-md w-full bg-slate-900 border border-slate-800 rounded-2xl p-8 shadow-2xl flex flex-col items-center text-center gap-6">
        
        {/* Header Icon & Title */}
        <div className="flex flex-col items-center gap-2">
          <div className="p-4 bg-amber-500/10 border border-amber-500/20 rounded-2xl text-amber-400 mb-2">
            <Dices className="w-12 h-12 animate-bounce" />
          </div>
          <h1 className="text-3xl font-black tracking-tight bg-gradient-to-r from-amber-400 to-orange-500 bg-clip-text text-transparent">
            Hand Betting Game
          </h1>
          <p className="text-sm text-slate-400">
            Mahjong Edition • Predict, Bet, and Scale
          </p>
        </div>

        {/* Start Game Button */}
        <button
          onClick={startGame}
          className="w-full py-4 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-400 hover:to-orange-500 text-slate-950 font-black rounded-xl shadow-lg shadow-amber-500/10 transition active:scale-95 flex items-center justify-center gap-2 text-lg"
        >
          <Play className="w-5 h-5 fill-slate-950" /> Start New Game
        </button>

        {/* Leaderboard Section */}
        <div className="w-full mt-4 border-t border-slate-800 pt-6">
          <div className="flex items-center justify-center gap-2 mb-4 text-amber-400 font-bold text-sm tracking-wider uppercase">
            <Trophy className="w-4 h-4" /> Top 5 High Scores
          </div>

          {leaderboard.length === 0 ? (
            <p className="text-xs text-slate-500 py-4">No high scores recorded yet. Be the first!</p>
          ) : (
            <div className="flex flex-col gap-2">
              {leaderboard.map((entry, idx) => (
                <div
                  key={entry.id}
                  className="flex justify-between items-center bg-slate-800/50 border border-slate-700/50 p-3 rounded-lg text-xs"
                >
                  <div className="flex items-center gap-3">
                    <span className={`font-bold ${idx === 0 ? 'text-amber-400' : 'text-slate-400'}`}>
                      #{idx + 1}
                    </span>
                    <span className="font-semibold text-slate-200">{entry.playerName}</span>
                  </div>
                  <span className="font-mono font-black text-amber-400">{entry.score} pts</span>
                </div>
              ))}
            </div>
          )}
        </div>

      </div>
    </div>
  );
};