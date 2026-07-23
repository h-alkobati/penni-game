import React from 'react';
import { useGameStore } from './store/useGameStore';
import { LandingPage } from './components/landing/LandingPage';
import { GameplayView } from './components/game/GameplayView';
import { GameOverModal } from './components/game/GameOverModal';

export const App: React.FC = () => {
  const { status } = useGameStore();

  return (
    <div className="min-h-screen bg-slate-950 text-slate-100 font-sans">
      {status === 'IDLE' && <LandingPage />}
      {status === 'PLAYING' && <GameplayView />}
      {status === 'GAME_OVER' && (
        <>
          <GameplayView />
          <GameOverModal />
        </>
      )}
    </div>
  );
};

export default App;