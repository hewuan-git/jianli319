import React, { useRef, useEffect, useState, useCallback } from 'react';
import { useGameContext } from '../context/GameContext';

const CoinPusher = () => {
  const canvasRef = useRef(null);
  const animationRef = useRef(null);
  const coinsRef = useRef([]);
  const pusherRef = useRef({
    x: 160,
    baseY: 120,
    y: 120,
    width: 100,
    height: 15,
    isCharging: false,
    chargePower: 0,
    isPushing: false,
    pushProgress: 0
  });
  const lastTimeRef = useRef(0);
  const coinIdRef = useRef(0);
  
  const { gameState, addScore, spendCoins } = useGameContext();
  const [score, setScore] = useState(0);
  const [combo, setCombo] = useState(0);

  const canvasWidth = 320;
  const canvasHeight = 240;

  const GRAVITY = 800;
  const FRICTION = 0.98;
  const RESTITUTION = 0.3;
  const COIN_RADIUS = 10;

  const PLATFORM = {
    topY: 60,
    bottomY: 180,
    leftX: 60,
    rightX: 260,
    dropY: 200
  };

  useEffect(() => {
    const initialCoins = [];
    for (let i = 0; i < 12; i++) {
      initialCoins.push(createCoin(
        PLATFORM.leftX + 30 + Math.random() * (PLATFORM.rightX - PLATFORM.leftX - 60),
        PLATFORM.bottomY - 20 - Math.random() * 60
      ));
    }
    coinsRef.current = initialCoins;
  }, []);

  const createCoin = (x, y, vx = 0, vy = 0) => {
    const types = ['copper', 'silver', 'gold'];
    const weights = [0.6, 0.3, 0.1];
    let rand = Math.random();
    let type = 'copper';
    let cumulative = 0;
    for (let i = 0; i < types.length; i++) {
      cumulative += weights[i];
      if (rand < cumulative) {
        type = types[i];
        break;
      }
    }
    
    return {
      id: coinIdRef.current++,
      x: x,
      y: y,
      vx: vx,
      vy: vy,
      radius: COIN_RADIUS,
      type: type,
      rotation: Math.random() * Math.PI * 2,
      angularVel: (Math.random() - 0.5) * 2
    };
  };

  const getCoinValue = (type) => {
    switch(type) {
      case 'gold': return 10;
      case 'silver': return 5;
      default: return 1;
    }
  };

  const getCoinColor = (type) => {
    switch(type) {
      case 'gold': return { main: '#FFD700', light: '#FFE55C', dark: '#DAA520' };
      case 'silver': return { main: '#C0C0C0', light: '#E8E8E8', dark: '#909090' };
      default: return { main: '#B87333', light: '#D4956A', dark: '#8B5A2B' };
    }
  };

  const applyCRT = (ctx) => {
    for (let y = 0; y < canvasHeight; y += 2) {
      ctx.fillStyle = `rgba(0, 0, 0, ${0.15 + Math.sin(y * 0.05) * 0.03})`;
      ctx.fillRect(0, y, canvasWidth, 1);
    }
  };

  const drawPlatform = (ctx) => {
    ctx.save();
    
    const gradient = ctx.createLinearGradient(0, PLATFORM.topY, 0, PLATFORM.bottomY);
    gradient.addColorStop(0, '#1a1a2e');
    gradient.addColorStop(1, '#16213e');
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.moveTo(PLATFORM.leftX, PLATFORM.topY);
    ctx.lineTo(PLATFORM.rightX, PLATFORM.topY);
    ctx.lineTo(PLATFORM.rightX + 20, PLATFORM.bottomY);
    ctx.lineTo(PLATFORM.leftX - 20, PLATFORM.bottomY);
    ctx.closePath();
    ctx.fill();
    
    ctx.strokeStyle = '#FF0055';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    ctx.fillStyle = '#000';
    ctx.beginPath();
    ctx.moveTo(PLATFORM.leftX - 20, PLATFORM.bottomY);
    ctx.lineTo(PLATFORM.rightX + 20, PLATFORM.bottomY);
    ctx.lineTo(PLATFORM.rightX + 40, PLATFORM.dropY + 20);
    ctx.lineTo(PLATFORM.leftX - 40, PLATFORM.dropY + 20);
    ctx.closePath();
    ctx.fill();
    
    ctx.strokeStyle = '#00FF99';
    ctx.lineWidth = 1;
    ctx.stroke();
    
    ctx.fillStyle = 'rgba(0, 255, 153, 0.15)';
    ctx.fillRect(PLATFORM.leftX - 40, PLATFORM.bottomY, 25, PLATFORM.dropY - PLATFORM.bottomY + 20);
    ctx.fillRect(PLATFORM.rightX + 15, PLATFORM.bottomY, 25, PLATFORM.dropY - PLATFORM.bottomY + 20);
    
    ctx.fillStyle = '#00FF99';
    ctx.font = '6px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('掉落区', canvasWidth / 2, PLATFORM.dropY + 15);
    
    ctx.restore();
  };

  const drawPusher = (ctx) => {
    ctx.save();
    
    const pusher = pusherRef.current;
    
    const gradient = ctx.createLinearGradient(
      pusher.x - pusher.width/2, pusher.y,
      pusher.x + pusher.width/2, pusher.y + pusher.height
    );
    
    if (pusher.isCharging) {
      gradient.addColorStop(0, '#FF4444');
      gradient.addColorStop(0.5, '#FF0000');
      gradient.addColorStop(1, '#FF4444');
      ctx.shadowColor = '#FF0000';
      ctx.shadowBlur = 15;
    } else {
      gradient.addColorStop(0, '#6a5acd');
      gradient.addColorStop(0.5, '#9370db');
      gradient.addColorStop(1, '#6a5acd');
      ctx.shadowColor = '#FF0055';
      ctx.shadowBlur = 5;
    }
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.roundRect(
      pusher.x - pusher.width/2,
      pusher.y,
      pusher.width,
      pusher.height,
      3
    );
    ctx.fill();
    
    ctx.strokeStyle = '#FFFF00';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    if (pusher.isCharging) {
      ctx.fillStyle = '#FFFF00';
      ctx.font = '8px monospace';
      ctx.textAlign = 'center';
      ctx.fillText(`力度: ${Math.floor(pusher.chargePower)}%`, pusher.x, pusher.y - 5);
    }
    
    ctx.restore();
  };

  const drawCoin = (ctx, coin) => {
    ctx.save();
    
    const color = getCoinColor(coin.type);
    const r = coin.radius;
    
    ctx.shadowColor = color.main;
    ctx.shadowBlur = 3;
    
    const gradient = ctx.createRadialGradient(
      coin.x - r * 0.3, coin.y - r * 0.3, 0,
      coin.x, coin.y, r
    );
    gradient.addColorStop(0, color.light);
    gradient.addColorStop(0.5, color.main);
    gradient.addColorStop(1, color.dark);
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(coin.x, coin.y, r, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.strokeStyle = color.dark;
    ctx.lineWidth = 1;
    ctx.stroke();
    
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.beginPath();
    ctx.arc(coin.x - r * 0.3, coin.y - r * 0.3, r * 0.25, 0, Math.PI * 2);
    ctx.fill();
    
    ctx.restore();
  };

  const drawUI = (ctx) => {
    ctx.save();
    
    ctx.fillStyle = '#FF0055';
    ctx.font = '8px monospace';
    ctx.textAlign = 'center';
    ctx.fillText('点击此处投币', canvasWidth / 2, 20);
    
    ctx.fillStyle = '#FFFF00';
    ctx.font = '10px monospace';
    ctx.fillText(`积分: ${score}`, canvasWidth / 2, 35);
    
    if (combo > 1) {
      ctx.fillStyle = '#00FF99';
      ctx.fillText(`连击 x${combo}`, canvasWidth / 2, 50);
    }
    
    ctx.fillStyle = '#533483';
    ctx.font = '6px monospace';
    ctx.fillText(`金币: ${gameState.coins}`, 30, 15);
    
    ctx.restore();
  };

  const updatePhysics = (deltaTime) => {
    const dt = Math.min(deltaTime, 1/30);
    const coins = coinsRef.current;
    const pusher = pusherRef.current;
    
    if (pusher.isPushing) {
      pusher.pushProgress += dt * 3;
      if (pusher.pushProgress < 0.5) {
        pusher.y = pusher.baseY + pusher.pushProgress * 80;
      } else if (pusher.pushProgress < 1) {
        pusher.y = pusher.baseY + (1 - pusher.pushProgress) * 80;
      } else {
        pusher.isPushing = false;
        pusher.pushProgress = 0;
        pusher.y = pusher.baseY;
      }
    }

    for (let i = 0; i < coins.length; i++) {
      const coin = coins[i];
      
      coin.vy += GRAVITY * dt;
      coin.x += coin.vx * dt;
      coin.y += coin.vy * dt;
      coin.vx *= FRICTION;
      coin.vy *= FRICTION;
      coin.rotation += coin.angularVel * dt;
      
      if (coin.x - coin.radius < PLATFORM.leftX) {
        coin.x = PLATFORM.leftX + coin.radius;
        coin.vx = Math.abs(coin.vx) * RESTITUTION;
      }
      if (coin.x + coin.radius > PLATFORM.rightX) {
        coin.x = PLATFORM.rightX - coin.radius;
        coin.vx = -Math.abs(coin.vx) * RESTITUTION;
      }
      
      const platformSurfaceY = PLATFORM.bottomY - coin.radius;
      if (coin.y > platformSurfaceY && coin.y < PLATFORM.bottomY + coin.radius) {
        if (coin.x >= PLATFORM.leftX && coin.x <= PLATFORM.rightX) {
          coin.y = platformSurfaceY;
          coin.vy = -Math.abs(coin.vy) * RESTITUTION;
          if (Math.abs(coin.vy) < 20) coin.vy = 0;
          coin.vx *= 0.95;
        }
      }
      
      if (coin.y + coin.radius > pusher.y && 
          coin.y - coin.radius < pusher.y + pusher.height &&
          coin.x > pusher.x - pusher.width/2 - coin.radius &&
          coin.x < pusher.x + pusher.width/2 + coin.radius) {
        
        if (pusher.isPushing && pusher.pushProgress < 0.5) {
          const pushForce = 300 + pusher.chargePower * 3;
          coin.vy -= pushForce * dt;
          coin.vx += (coin.x - pusher.x) * 0.3;
        }
        coin.y = pusher.y - coin.radius;
      }
    }

    for (let i = 0; i < coins.length; i++) {
      for (let j = i + 1; j < coins.length; j++) {
        const a = coins[i];
        const b = coins[j];
        
        const dx = b.x - a.x;
        const dy = b.y - a.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        const minDist = a.radius + b.radius;
        
        if (dist < minDist && dist > 0) {
          const nx = dx / dist;
          const ny = dy / dist;
          const overlap = minDist - dist;
          
          a.x -= nx * overlap * 0.5;
          a.y -= ny * overlap * 0.5;
          b.x += nx * overlap * 0.5;
          b.y += ny * overlap * 0.5;
          
          const dvx = a.vx - b.vx;
          const dvy = a.vy - b.vy;
          const dvn = dvx * nx + dvy * ny;
          
          if (dvn > 0) {
            const impulse = dvn * RESTITUTION;
            a.vx -= impulse * nx;
            a.vy -= impulse * ny;
            b.vx += impulse * nx;
            b.vy += impulse * ny;
          }
        }
      }
    }

    const remainingCoins = [];
    let collectedCount = 0;
    let collectedValue = 0;
    
    for (const coin of coins) {
      if (coin.y > PLATFORM.dropY) {
        collectedCount++;
        collectedValue += getCoinValue(coin.type);
      } else {
        remainingCoins.push(coin);
      }
    }
    
    coinsRef.current = remainingCoins;
    
    if (collectedCount > 0) {
      setScore(prev => prev + collectedValue);
      setCombo(prev => prev + collectedCount);
      addScore(collectedValue);
    }

    return remainingCoins;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    ctx.imageSmoothingEnabled = false;

    const animate = (currentTime) => {
      const deltaTime = (currentTime - lastTimeRef.current) / 1000;
      lastTimeRef.current = currentTime;

      const coins = updatePhysics(deltaTime);

      ctx.fillStyle = '#000';
      ctx.fillRect(0, 0, canvasWidth, canvasHeight);

      drawPlatform(ctx);
      
      coins.sort((a, b) => a.y - b.y);
      coins.forEach(coin => drawCoin(ctx, coin));
      
      drawPusher(ctx);
      drawUI(ctx);
      applyCRT(ctx);

      animationRef.current = requestAnimationFrame(animate);
    };

    animationRef.current = requestAnimationFrame(animate);

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [score, combo, gameState.coins]);

  const handleCanvasClick = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvasWidth / rect.width;
    const scaleY = canvasHeight / rect.height;
    const x = (e.clientX - rect.left) * scaleX;
    const y = (e.clientY - rect.top) * scaleY;
    
    if (y < PLATFORM.topY && gameState.coins > 0) {
      const launchX = Math.max(PLATFORM.leftX + COIN_RADIUS, 
                              Math.min(PLATFORM.rightX - COIN_RADIUS, x));
      
      if (spendCoins(1)) {
        coinsRef.current.push(createCoin(
          launchX,
          PLATFORM.topY - 10,
          (Math.random() - 0.5) * 30,
          100 + Math.random() * 50
        ));
      }
    }
  };

  const handleCanvasMouseMove = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    const scaleX = canvasWidth / rect.width;
    const y = (e.clientY - rect.top) * (canvasHeight / rect.height);
    
    if (y < PLATFORM.topY) {
      canvas.style.cursor = 'pointer';
    } else {
      canvas.style.cursor = 'default';
    }
  };

  const handlePusherMouseDown = () => {
    pusherRef.current.isCharging = true;
    
    const chargeInterval = setInterval(() => {
      if (!pusherRef.current.isCharging) {
        clearInterval(chargeInterval);
        return;
      }
      pusherRef.current.chargePower = Math.min(100, pusherRef.current.chargePower + 2);
    }, 16);
  };

  const handlePusherMouseUp = () => {
    if (pusherRef.current.isCharging && pusherRef.current.chargePower > 10) {
      pusherRef.current.isPushing = true;
      pusherRef.current.pushProgress = 0;
    }
    pusherRef.current.isCharging = false;
    pusherRef.current.chargePower = 0;
  };

  return (
    <div style={{ 
      display: 'flex', 
      flexDirection: 'column', 
      alignItems: 'center',
      gap: '10px'
    }}>
      <canvas
        ref={canvasRef}
        width={canvasWidth}
        height={canvasHeight}
        onClick={handleCanvasClick}
        onMouseMove={handleCanvasMouseMove}
        style={{
          width: `${canvasWidth * 1.5}px`,
          height: `${canvasHeight * 1.5}px`,
          imageRendering: 'pixelated',
          backgroundColor: '#000',
          border: '3px solid #FF0055',
          boxShadow: '0 0 15px rgba(255, 0, 85, 0.5)'
        }}
      />
      <button
        onMouseDown={handlePusherMouseDown}
        onMouseUp={handlePusherMouseUp}
        onMouseLeave={handlePusherMouseUp}
        style={{
          padding: '10px 20px',
          backgroundColor: pusherRef.current?.isCharging ? '#FF4444' : '#6a5acd',
          color: '#FFFF00',
          border: '2px solid #00FF99',
          borderRadius: '4px',
          fontSize: '10px',
          fontFamily: 'monospace',
          fontWeight: 'bold',
          cursor: 'pointer',
          boxShadow: '0 0 10px rgba(106, 90, 205, 0.8)',
          userSelect: 'none'
        }}
      >
        长按蓄力推板
      </button>
      <div style={{
        fontSize: '8px',
        fontFamily: 'monospace',
        color: '#533483',
        textAlign: 'center'
      }}>
        点击顶部投币 | 长按按钮推板 | 金币掉落得分
      </div>
    </div>
  );
};

export default CoinPusher;
