import React from 'react';
import { useGameContext } from '../context/GameContext';
import CoinPusher from './CoinPusher';

const GameMain = () => {
  const { gameState, startGame, pauseGame, resumeGame, endGame } = useGameContext();

  return (
    <div className="game-main">
      {/* 状态栏 */}
      <div className="game-status">
        <div className="status-item">
          <span className="status-label">游戏币:</span>
          <span className="status-value">{gameState.coins}</span>
        </div>
        <div className="status-item">
          <span className="status-label">积分:</span>
          <span className="status-value">{gameState.score}</span>
        </div>
        <div className="status-item">
          <span className="status-label">钻石:</span>
          <span className="status-value">{gameState.diamonds}</span>
        </div>
        <div className="status-item">
          <span className="status-label">等级:</span>
          <span className="status-value">{gameState.level}</span>
        </div>
      </div>

      {/* 游戏区域 */}
      <div className="game-area">
        <CoinPusher />
      </div>

      {/* 游戏控制 */}
      <div className="game-controls">
        {!gameState.isPlaying ? (
          <button onClick={startGame} className="control-btn start-btn">
            开始游戏
          </button>
        ) : gameState.isPaused ? (
          <button onClick={resumeGame} className="control-btn resume-btn">
            继续游戏
          </button>
        ) : (
          <button onClick={pauseGame} className="control-btn pause-btn">
            暂停游戏
          </button>
        )}
        {gameState.isPlaying && (
          <button onClick={endGame} className="control-btn end-btn">
            结束游戏
          </button>
        )}
      </div>

      {/* 菜单按钮 */}
      <div className="game-menu">
        <button className="menu-btn shop-btn">商店</button>
        <button className="menu-btn cards-btn">卡牌</button>
        <button className="menu-btn achievements-btn">成就</button>
        <button className="menu-btn settings-btn">设置</button>
      </div>
    </div>
  );
};

export default GameMain;
