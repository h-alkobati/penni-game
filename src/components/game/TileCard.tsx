import React from 'react';
import { motion } from 'framer-motion';
import type { Tile } from '../../types/game';
import { Flame, Wind, Hash } from 'lucide-react';
import { useGameStore } from '../../store/useGameStore';

interface TileCardProps {
  tile: Tile;
  size?: 'sm' | 'md' | 'lg';
}

export const TileCard: React.FC<TileCardProps> = ({ tile, size = 'md' }) => {
  // Select colors and icons based on the tile category.
  const { nonNumberValues } = useGameStore();
  const getCategoryStyles = () => {
    switch (tile.category) {
      case 'DRAGON':
        return {
          bg: 'bg-gradient-to-b from-red-50 to-red-100 border-red-400 text-red-700',
          badge: 'bg-red-500 text-white',
          icon: <Flame className="w-4 h-4 text-red-600" />,
        };
      case 'WIND':
        return {
          bg: 'bg-gradient-to-b from-blue-50 to-blue-100 border-blue-400 text-blue-700',
          badge: 'bg-blue-500 text-white',
          icon: <Wind className="w-4 h-4 text-blue-600" />,
        };
      case 'NUMBER':
      default:
        return {
          bg: 'bg-gradient-to-b from-emerald-50 to-emerald-100 border-emerald-400 text-emerald-800',
          badge: 'bg-emerald-600 text-white',
          icon: <Hash className="w-4 h-4 text-emerald-600" />,
        };
    }
  };

  const style = getCategoryStyles();

  // Use smaller cards in history and larger cards for the active hand.
  const sizeClasses = {
    sm: 'w-16 h-24 text-xs p-1 rounded-md border',
    md: 'w-24 h-36 text-sm p-2 rounded-lg border-2 shadow-md',
    lg: 'w-32 h-48 text-base p-3 rounded-xl border-4 shadow-xl',
  }[size];

  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0, y: 20 }}
      animate={{ scale: 1, opacity: 1, y: 0 }}
      whileHover={{ y: -5, transition: { duration: 0.2 } }}
      className={`relative flex flex-col justify-between items-center cursor-pointer select-none ${style.bg} ${sizeClasses}`}
    >
      {/* Show the category icon and short tile code. */}
      <div className="w-full flex justify-between items-center">
        {style.icon}
        <span className="font-bold tracking-wider">{tile.code}</span>
      </div>

      {/* Show the tile name for special tiles or face value for number tiles. */}
      <div className="my-auto text-center font-extrabold">
        {tile.category === 'NUMBER' ? (
          <span className="text-3xl">{tile.faceValue}</span>
        ) : (
          <span className="text-xs leading-tight block">{tile.name}</span>
        )}
      </div>

      {/* Show the current value, including dynamic scaling for special tiles. */}
      <div className="w-full flex justify-between items-end">
        <span className="text-[10px] text-gray-500">Val</span>
        <span className={`px-1.5 py-0.5 rounded font-black text-xs ${style.badge}`}>
          {nonNumberValues[tile.name] ?? nonNumberValues[tile.name] ?? tile.value}
        </span>
      </div>
    </motion.div>
  );
};