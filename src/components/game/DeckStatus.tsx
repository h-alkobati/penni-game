import React from 'react';
import { useGameStore } from '../../store/useGameStore';
import { Layers, RefreshCw, AlertCircle } from 'lucide-react';

export const DeckStatus: React.FC = () => {
  const { drawPile, discardPile, reshuffleCount, nonNumberValues } = useGameStore();

  return (
    <div className="bg-slate-800 text-white p-4 rounded-xl shadow-lg flex flex-col md:flex-row justify-between items-center gap-4 border border-slate-700">
      {/* Show the current draw and discard pile sizes. */}
      <div className="flex items-center gap-6">
        <div className="flex items-center gap-2">
          <Layers className="w-5 h-5 text-amber-400" />
          <div>
            <p className="text-xs text-slate-400">Draw Pile</p>
            <p className="font-bold text-lg">{drawPile.length} tiles</p>
          </div>
        </div>

        <div className="h-8 w-px bg-slate-700" />

        <div>
          <p className="text-xs text-slate-400">Discard Pile</p>
          <p className="font-bold text-lg text-slate-300">{discardPile.length} tiles</p>
        </div>

        <div className="h-8 w-px bg-slate-700" />

        {/* Show how many times the draw pile has been reshuffled. */}
        <div className="flex items-center gap-2">
          <RefreshCw className="w-4 h-4 text-cyan-400" />
          <div>
            <p className="text-xs text-slate-400 font-medium">Reshuffles</p>
            <p className="font-bold text-cyan-400">{reshuffleCount} / 3</p>
          </div>
        </div>
      </div>

      {/* Show special-tile values so values near their limits are visible. */}
      <div className="flex items-center gap-2 overflow-x-auto max-w-full pb-1">
        <AlertCircle className="w-4 h-4 text-amber-400 shrink-0" />
        <span className="text-xs text-slate-400 mr-2 shrink-0">Special Values:</span>
        <div className="flex gap-2">
          {Object.entries(nonNumberValues).map(([name, val]) => (
            <div
              key={name}
              className={`px-2 py-1 rounded text-xs font-mono border ${
                val <= 1 || val >= 9
                  ? 'bg-red-950 border-red-500 text-red-300 animate-pulse'
                  : 'bg-slate-700 border-slate-600 text-slate-200'
              }`}
            >
              <span className="opacity-75">{name.split(' ')[0]}:</span> <strong>{val}</strong>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};