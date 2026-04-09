import React, { createContext, useContext, useState, useEffect } from 'react';

const GameContext = createContext();

export const useGameContext = () => {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGameContext must be used within a GameProvider');
  }
  return context;
};

export const GameProvider = ({ children }) => {
  // 游戏状态
  const [gameState, setGameState] = useState({
    coins: 100, // 初始游戏币
    score: 0,   // 积分
    diamonds: 0, // 钻石
    level: 1,   // 等级
    isPlaying: false, // 是否正在游戏中
    isPaused: false,  // 是否暂停
  });

  // 推币机状态
  const [machineState, setMachineState] = useState({
    coinsOnBoard: [], // 平台上的硬币
    pushPlatePosition: 0, // 推盘位置
    pushPlateSpeed: 2, // 推盘速度
    isPushing: false, // 是否正在推
  });

  // 肉鸽元素状态
  const [roguelikeState, setRoguelikeState] = useState({
    currentEvent: null, // 当前事件
    eventCooldown: 0, // 事件冷却
    difficulty: 1, // 难度
  });

  // 小丑牌状态
  const [cardsState, setCardsState] = useState({
    hand: [], // 手牌
    deck: [], // 牌库
    discard: [], // 弃牌堆
  });

  // 更新游戏状态
  const updateGameState = (updates) => {
    setGameState(prev => ({ ...prev, ...updates }));
  };

  // 更新推币机状态
  const updateMachineState = (updates) => {
    setMachineState(prev => ({ ...prev, ...updates }));
  };

  // 更新肉鸽元素状态
  const updateRoguelikeState = (updates) => {
    setRoguelikeState(prev => ({ ...prev, ...updates }));
  };

  // 更新小丑牌状态
  const updateCardsState = (updates) => {
    setCardsState(prev => ({ ...prev, ...updates }));
  };

  // 投放硬币
  const insertCoin = () => {
    if (gameState.coins > 0) {
      updateGameState({ coins: gameState.coins - 1 });
      return true;
    }
    return false;
  };

  // 花费硬币
  const spendCoins = (amount) => {
    if (gameState.coins >= amount) {
      updateGameState({ coins: gameState.coins - amount });
      return true;
    }
    return false;
  };

  // 收集硬币
  const collectCoins = (amount) => {
    updateGameState({
      coins: gameState.coins + amount,
      score: gameState.score + amount * 10,
    });
  };

  // 增加积分
  const addScore = (amount) => {
    updateGameState({ score: gameState.score + amount });
  };

  // 收集钻石
  const collectDiamonds = (amount) => {
    updateGameState({ diamonds: gameState.diamonds + amount });
  };

  // 开始游戏
  const startGame = () => {
    updateGameState({ isPlaying: true, isPaused: false });
  };

  // 暂停游戏
  const pauseGame = () => {
    updateGameState({ isPaused: true });
  };

  // 恢复游戏
  const resumeGame = () => {
    updateGameState({ isPaused: false });
  };

  // 结束游戏
  const endGame = () => {
    updateGameState({ isPlaying: false });
  };

  // 购买游戏币
  const buyCoins = (amount, price) => {
    // 这里将集成微信支付逻辑
    console.log(`购买 ${amount} 游戏币，价格 ${price} 元`);
    updateGameState({ coins: gameState.coins + amount });
  };

  // 购买钻石
  const buyDiamonds = (amount, price) => {
    // 这里将集成微信支付逻辑
    console.log(`购买 ${amount} 钻石，价格 ${price} 元`);
    updateGameState({ diamonds: gameState.diamonds + amount });
  };

  // 抽取卡牌
  const drawCard = () => {
    if (gameState.coins >= 50) {
      updateGameState({ coins: gameState.coins - 50 });
      // 这里将实现卡牌抽取逻辑
      console.log('抽取卡牌');
      return true;
    }
    return false;
  };

  // 使用卡牌
  const useCard = (cardIndex) => {
    // 这里将实现卡牌使用逻辑
    console.log(`使用卡牌 ${cardIndex}`);
  };

  const value = {
    gameState,
    machineState,
    roguelikeState,
    cardsState,
    updateGameState,
    updateMachineState,
    updateRoguelikeState,
    updateCardsState,
    insertCoin,
    spendCoins,
    collectCoins,
    collectDiamonds,
    addScore,
    startGame,
    pauseGame,
    resumeGame,
    endGame,
    buyCoins,
    buyDiamonds,
    drawCard,
    useCard,
  };

  return (
    <GameContext.Provider value={value}>
      {children}
    </GameContext.Provider>
  );
};
