import React, { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, RefreshCcw, Play } from 'lucide-react';

interface Point {
  x: number;
  y: number;
}

const GRID_SIZE = 20;
const INITIAL_SNAKE: Point[] = [
  { x: 10, y: 10 },
  { x: 10, y: 11 },
  { x: 10, y: 12 },
];
const INITIAL_DIRECTION = 'UP';

export const SnakeGame: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameState, setGameState] = useState<'IDLE' | 'PLAYING' | 'OVER'>('IDLE');
  
  const snakeRef = useRef<Point[]>(INITIAL_SNAKE);
  const directionRef = useRef<string>(INITIAL_DIRECTION);
  const foodRef = useRef<Point>({ x: 5, y: 5 });
  const lastUpdateRef = useRef<number>(0);
  const speedRef = useRef<number>(100); // ms

  const generateFood = useCallback(() => {
    const maxX = Math.floor(400 / GRID_SIZE) - 1;
    const maxY = Math.floor(400 / GRID_SIZE) - 1;
    let newFood;
    while (true) {
      newFood = {
        x: Math.floor(Math.random() * maxX),
        y: Math.floor(Math.random() * maxY),
      };
      // Don't place food on snake
      if (!snakeRef.current.some(p => p.x === newFood!.x && p.y === newFood!.y)) break;
    }
    foodRef.current = newFood;
  }, []);

  const resetGame = () => {
    snakeRef.current = INITIAL_SNAKE;
    directionRef.current = INITIAL_DIRECTION;
    setScore(0);
    setGameState('PLAYING');
    generateFood();
  };

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    const key = e.key;
    if (key === 'ArrowUp' && directionRef.current !== 'DOWN') directionRef.current = 'UP';
    if (key === 'ArrowDown' && directionRef.current !== 'UP') directionRef.current = 'DOWN';
    if (key === 'ArrowLeft' && directionRef.current !== 'RIGHT') directionRef.current = 'LEFT';
    if (key === 'ArrowRight' && directionRef.current !== 'LEFT') directionRef.current = 'RIGHT';
  }, []);

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [handleKeyDown]);

  const update = () => {
    if (gameState !== 'PLAYING') return;

    const head = { ...snakeRef.current[0] };
    if (directionRef.current === 'UP') head.y -= 1;
    if (directionRef.current === 'DOWN') head.y += 1;
    if (directionRef.current === 'LEFT') head.x -= 1;
    if (directionRef.current === 'RIGHT') head.x += 1;

    // Check collisions
    const maxX = Math.floor(400 / GRID_SIZE);
    const maxY = Math.floor(400 / GRID_SIZE);

    if (head.x < 0 || head.x >= maxX || head.y < 0 || head.y >= maxY || 
        snakeRef.current.some(p => p.x === head.x && p.y === head.y)) {
      setGameState('OVER');
      if (score > highScore) setHighScore(score);
      return;
    }

    const newSnake = [head, ...snakeRef.current];

    // Eat food
    if (head.x === foodRef.current.x && head.y === foodRef.current.y) {
      setScore(s => s + 10);
      generateFood();
    } else {
      newSnake.pop();
    }

    snakeRef.current = newSnake;
  };

  const render = (ctx: CanvasRenderingContext2D) => {
    ctx.clearRect(0, 0, 400, 400);

    // Draw grid lines
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.03)';
    ctx.lineWidth = 1;
    for (let x = 0; x <= 400; x += GRID_SIZE) {
      ctx.beginPath();ctx.moveTo(x, 0);ctx.lineTo(x, 400);ctx.stroke();
    }
    for (let y = 0; y <= 400; y += GRID_SIZE) {
      ctx.beginPath();ctx.moveTo(0, y);ctx.lineTo(400, y);ctx.stroke();
    }

    // Draw Snake
    snakeRef.current.forEach((p, i) => {
      const isHead = i === 0;
      ctx.fillStyle = isHead ? '#ff007f' : '#bc13fe';
      ctx.shadowBlur = 15;
      ctx.shadowColor = isHead ? '#ff007f' : '#bc13fe';
      
      const padding = 2;
      const sizeList = GRID_SIZE - padding * 2;
      ctx.beginPath();
      ctx.roundRect(
        p.x * GRID_SIZE + padding, 
        p.y * GRID_SIZE + padding, 
        sizeList, 
        sizeList, 
        isHead ? 6 : 4
      );
      ctx.fill();
    });

    // Draw Food
    ctx.fillStyle = '#39ff14';
    ctx.shadowBlur = 20;
    ctx.shadowColor = '#39ff14';
    ctx.beginPath();
    ctx.arc(
      foodRef.current.x * GRID_SIZE + GRID_SIZE / 2,
      foodRef.current.y * GRID_SIZE + GRID_SIZE / 2,
      6,
      0,
      Math.PI * 2
    );
    ctx.fill();

    ctx.shadowBlur = 0;
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    let frameId: number;
    const loop = (time: number) => {
      if (time - lastUpdateRef.current > speedRef.current) {
        update();
        lastUpdateRef.current = time;
      }
      render(ctx);
      frameId = requestAnimationFrame(loop);
    };

    frameId = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(frameId);
  }, [gameState, score]);

  return (
    <div className="flex flex-col gap-6 items-center">
      <div className="flex gap-8 justify-between w-full px-4">
        <div className="flex flex-col">
          <span className="text-[10px] uppercase tracking-widest text-white/40 font-mono">Score</span>
          <span className="text-3xl font-bold font-mono glow-pink">{score.toString().padStart(4, '0')}</span>
        </div>
        <div className="flex flex-col items-end">
          <span className="text-[10px] uppercase tracking-widest text-white/40 font-mono">High Score</span>
          <span className="text-3xl font-bold font-mono opacity-60">{highScore.toString().padStart(4, '0')}</span>
        </div>
      </div>

      <div className="relative p-2 bg-cyber-gray border-2 border-white/10 rounded-2xl border-glow-pink">
        <canvas 
          ref={canvasRef} 
          width={400} 
          height={400} 
          className="rounded-lg bg-black/40"
        />

        <AnimatePresence>
          {gameState !== 'PLAYING' && (
            <motion.div 
              initial={{ opacity: 0, backdropFilter: 'blur(0px)' }}
              animate={{ opacity: 1, backdropFilter: 'blur(8px)' }}
              exit={{ opacity: 0, backdropFilter: 'blur(0px)' }}
              className="absolute inset-0 flex flex-col items-center justify-center bg-black/60 rounded-lg p-8 text-center"
            >
              {gameState === 'IDLE' ? (
                <>
                  <h2 className="text-4xl font-bold mb-2 tracking-tighter glow-pink">NEON SNAKE</h2>
                  <p className="text-white/60 mb-8 max-w-[200px] text-sm">Use arrow keys to move. Collect green pulses to survive.</p>
                  <button 
                    onClick={resetGame}
                    className="flex items-center gap-2 px-8 py-3 bg-neon-pink text-white font-bold rounded-full hover:scale-105 transition-all shadow-[0_0_20px_rgba(255,0,127,0.4)]"
                    id="start-game"
                  >
                    <Play className="w-5 h-5 fill-current" />
                    START SESSION
                  </button>
                </>
              ) : (
                <>
                  <h2 className="text-4xl font-bold mb-2 tracking-tighter text-red-500">SYSTEM FAILURE</h2>
                  <p className="text-white/60 mb-8 font-mono">FINAL SCORE: {score}</p>
                  <button 
                    onClick={resetGame}
                    className="flex items-center gap-2 px-8 py-3 bg-white/10 text-white font-bold rounded-full hover:bg-white/20 transition-all border border-white/20"
                    id="restart-game"
                  >
                    <RefreshCcw className="w-5 h-5" />
                    RETRY
                  </button>
                </>
              )}
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      <div className="flex items-center gap-2 px-4 py-2 bg-white/5 rounded-full border border-white/10">
        <Trophy className="w-4 h-4 text-neon-pink" />
        <span className="text-xs font-mono uppercase tracking-widest text-white/60">Competitive Mode Active</span>
      </div>
    </div>
  );
};
