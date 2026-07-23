import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { TileCard } from './TileCard';
import { DeckStatus } from './DeckStatus';
import { TrendingUp, TrendingDown, LogOut, History as HistoryIcon } from 'lucide-react';

export const GameplayView: React.FC = () => {
  const { currentHand, history, score, placeBetAndDeal, resetGame } = useGameStore();

  if (!currentHand) return null;

  return (
    <div className="max-w-5xl mx-auto p-4 flex flex-col gap-6">
      {/* Display the current score and the exit action. */}
      <div className="flex justify-between items-center bg-white p-4 rounded-xl shadow-sm border border-slate-200">
        <div>
          <span className="text-xs text-slate-500 font-bold uppercase tracking-wider">Score</span>
          <h2 className="text-3xl font-black text-slate-800">{score}</h2>
        </div>
        
        <button
          onClick={resetGame}
          className="flex items-center gap-2 px-4 py-2 bg-slate-100 hover:bg-red-50 text-slate-600 hover:text-red-600 rounded-lg text-sm font-semibold transition"
        >
          <LogOut className="w-4 h-4" /> Exit Game
        </button>
      </div>

      {/* Display deck state and dynamic special-tile values. */}
      <DeckStatus />

      {/* Main board containing the current hand and betting controls. */}
      <div className="bg-slate-900 rounded-2xl p-8 shadow-2xl flex flex-col items-center gap-8 relative overflow-hidden border border-slate-800">
        <div className="text-center">
          <span className="text-xs text-slate-400 font-semibold tracking-widest uppercase">Current Hand Total</span>
          <h1 className="text-5xl font-black text-amber-400 mt-1">{currentHand.totalValue}</h1>
        </div>

        {/* Render the tiles in the current hand. */}
        <div className="flex gap-4 my-2">
          {currentHand.tiles.map((tile) => (
            <TileCard key={tile.id} tile={tile} size="lg" />
          ))}
        </div>

        {/* Let the player predict whether the next hand will be higher or lower. */}
        <div className="flex gap-4 w-full max-w-md">
          <button
            onClick={() => placeBetAndDeal('HIGHER')}
            className="flex-1 flex items-center justify-center gap-2 py-4 bg-emerald-600 hover:bg-emerald-500 text-white font-bold rounded-xl shadow-lg hover:shadow-emerald-500/20 active:scale-95 transition"
          >
            <TrendingUp className="w-5 h-5" /> Bet Higher
          </button>
          <button
            onClick={() => placeBetAndDeal('LOWER')}
            className="flex-1 flex items-center justify-center gap-2 py-4 bg-rose-600 hover:bg-rose-500 text-white font-bold rounded-xl shadow-lg hover:shadow-rose-500/20 active:scale-95 transition"
          >
            <TrendingDown className="w-5 h-5" /> Bet Lower
          </button>
        </div>
      </div>

      {/* Render completed hands when history is available. */}
      {history.length > 0 && (
        <div className="bg-white p-6 rounded-xl shadow-sm border border-slate-200">
          <div className="flex items-center gap-2 mb-4">
            <HistoryIcon className="w-5 h-5 text-slate-500" />
            <h3 className="font-bold text-slate-800">Previous Hands History</h3>
          </div>

          <div className="flex gap-4 overflow-x-auto pb-2">
            {history.map((hand) => (
              <div
                key={hand.id}
                className={`flex-shrink-0 p-3 rounded-lg border flex flex-col gap-2 min-w-[200px] ${
                  hand.isWin ? 'bg-emerald-50/50 border-emerald-200' : 'bg-rose-50/50 border-rose-200'
                }`}
              >
                <div className="flex justify-between items-center text-xs font-bold">
                  <span className={hand.isWin ? 'text-emerald-700' : 'text-rose-700'}>
                    {hand.isWin ? 'WIN (+100)' : 'LOSS (-50)'}
                  </span>
                  <span className="text-slate-500">Bet: {hand.bet}</span>
                </div>

                <div className="flex gap-1 justify-center">
                  {hand.tiles.map((t) => (
                    <TileCard key={t.id} tile={t} size="sm" />
                  ))}
                </div>

                <div className="text-center text-xs font-bold text-slate-600 mt-1">
                  Total Value: {hand.totalValue}
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};