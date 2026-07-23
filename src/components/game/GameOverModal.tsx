import React, { useState } from 'react';
import { useGameStore } from '../../store/useGameStore';
import confetti from 'canvas-confetti';
import { RefreshCw, AlertTriangle } from 'lucide-react';

export const GameOverModal: React.FC = () => {
  const { score, gameOverReason, saveScore, resetGame } = useGameStore();
  const [name, setName] = useState('');
  const [saved, setSaved] = useState(false);

  React.useEffect(() => {
    if (score > 0) {
      confetti({ particleCount: 100, spread: 70, origin: { y: 0.6 } });
    }
  }, [score]);

  const handleSave = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim()) return;
    saveScore(name);
    setSaved(true);
  };

  return (
    <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4 z-50">
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 max-w-md w-full shadow-2xl flex flex-col gap-6 text-center">
        
        <div className="flex flex-col items-center gap-2">
          <div className="p-3 bg-red-500/10 border border-red-500/20 rounded-full text-red-400">
            <AlertTriangle className="w-8 h-8" />
          </div>
          <h2 className="text-2xl font-black text-white">Game Over</h2>
          <p className="text-xs text-red-400 bg-red-950/50 border border-red-800/40 px-3 py-1.5 rounded-lg">
            {gameOverReason}
          </p>
        </div>

        <div className="bg-slate-800/50 border border-slate-700/50 p-4 rounded-xl">
          <span className="text-xs text-slate-400 uppercase font-bold tracking-wider">Final Score</span>
          <p className="text-4xl font-black text-amber-400 mt-1">{score}</p>
        </div>

        {!saved ? (
          <form onSubmit={handleSave} className="flex flex-col gap-3">
            <input
              type="text"
              placeholder="Enter your name for Leaderboard"
              value={name}
              onChange={(e) => setName(e.target.value)}
              className="px-4 py-3 rounded-xl bg-slate-950 border border-slate-700 text-white placeholder-slate-500 text-sm focus:outline-none focus:border-amber-500"
              maxLength={15}
            />
            <button
              type="submit"
              disabled={!name.trim()}
              className="py-3 bg-amber-500 hover:bg-amber-400 disabled:opacity-50 text-slate-950 font-bold rounded-xl text-sm transition"
            >
              Save High Score
            </button>
          </form>
        ) : (
          <p className="text-xs text-emerald-400 font-semibold">Score saved to Leaderboard!</p>
        )}

        <button
          onClick={resetGame}
          className="w-full py-3 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-xl text-sm transition flex items-center justify-center gap-2"
        >
          <RefreshCw className="w-4 h-4" /> Back To Landing
        </button>

      </div>
    </div>
  );
};