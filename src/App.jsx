import React from 'react';
import { GameProvider } from './game/context/GameContext';
import GameMain from './game/components/GameMain';
import './App.css';

function App() {
  return (
    <GameProvider>
      <div className="crt-effect"></div>
      <div className="app">
        <h1 className="game-title">小丑推币机</h1>
        <GameMain />
      </div>
    </GameProvider>
  );
}

export default App;
