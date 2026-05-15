import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { ArrowUp, ArrowDown, ArrowLeft, ArrowRight, Target, CheckCircle, Gamepad2 } from 'lucide-react';

interface SpacewalkSimulatorProps {
  onComplete: () => void;
  isCompleted: boolean;
}

export function SpacewalkSimulator({ onComplete, isCompleted }: SpacewalkSimulatorProps) {
  const [astronautPosition, setAstronautPosition] = useState({ x: 50, y: 50 });
  const [targetPosition] = useState({ x: 75, y: 25 });
  const [gameStarted, setGameStarted] = useState(false);
  const [gameWon, setGameWon] = useState(false);
  const [moves, setMoves] = useState(0);

  const handleKeyDown = useCallback((event: KeyboardEvent) => {
    if (!gameStarted || gameWon) return;

    setMoves(m => m + 1);
    
    switch (event.key) {
      case 'ArrowUp':
        event.preventDefault();
        setAstronautPosition(pos => ({ ...pos, y: Math.max(10, pos.y - 5) }));
        break;
      case 'ArrowDown':
        event.preventDefault();
        setAstronautPosition(pos => ({ ...pos, y: Math.min(90, pos.y + 5) }));
        break;
      case 'ArrowLeft':
        event.preventDefault();
        setAstronautPosition(pos => ({ ...pos, x: Math.max(10, pos.x - 5) }));
        break;
      case 'ArrowRight':
        event.preventDefault();
        setAstronautPosition(pos => ({ ...pos, x: Math.min(90, pos.x + 5) }));
        break;
    }
  }, [gameStarted, gameWon]);

  useEffect(() => {
    if (gameStarted && !gameWon) {
      window.addEventListener('keydown', handleKeyDown);
      return () => window.removeEventListener('keydown', handleKeyDown);
    }
  }, [handleKeyDown, gameStarted, gameWon]);

  useEffect(() => {
    const distance = Math.sqrt(
      Math.pow(astronautPosition.x - targetPosition.x, 2) +
      Math.pow(astronautPosition.y - targetPosition.y, 2)
    );
    
    if (distance < 8 && gameStarted && !gameWon) {
      setGameWon(true);
      setTimeout(() => onComplete(), 1000);
    }
  }, [astronautPosition, targetPosition, gameStarted, gameWon, onComplete]);

  const startGame = () => {
    setGameStarted(true);
    setMoves(0);
    setAstronautPosition({ x: 50, y: 50 });
    setGameWon(false);
  };

  return (
    <Card className="bg-white/10 backdrop-blur-md border-white/20">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <Gamepad2 className="w-5 h-5 text-blue-400 mr-2" />
            <h3 className="text-white font-semibold">Spacewalk Simulator</h3>
          </div>
          {isCompleted && (
            <Badge className="bg-green-600 hover:bg-green-600">
              <CheckCircle className="w-4 h-4 mr-1" />
              Complete
            </Badge>
          )}
        </div>

        <div className="relative bg-gradient-to-br from-slate-900 to-blue-900 rounded-lg h-64 overflow-hidden border border-white/10">
          {/* Space Station Background */}
          <div className="absolute inset-0 opacity-30">
            <div className="absolute top-4 left-4 w-16 h-8 bg-gray-300 rounded transform -rotate-12"></div>
            <div className="absolute top-8 right-8 w-12 h-12 bg-gray-400 rounded-full"></div>
            <div className="absolute bottom-4 left-8 w-20 h-4 bg-gray-300 rounded transform rotate-45"></div>
          </div>

          {/* Stars */}
          {[...Array(15)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-1 h-1 bg-white rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
              animate={{
                opacity: [0.3, 1, 0.3],
              }}
              transition={{
                duration: 2 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 2,
              }}
            />
          ))}

          {/* Target */}
          <motion.div
            className="absolute w-8 h-8 flex items-center justify-center"
            style={{
              left: `${targetPosition.x}%`,
              top: `${targetPosition.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
            animate={{
              scale: [1, 1.2, 1],
              rotate: [0, 360],
            }}
            transition={{
              scale: { duration: 1.5, repeat: Infinity },
              rotate: { duration: 3, repeat: Infinity, ease: "linear" },
            }}
          >
            <Target className="w-8 h-8 text-red-400" />
          </motion.div>

          {/* Astronaut */}
          <motion.div
            className="absolute w-12 h-12 flex items-center justify-center text-2xl"
            style={{
              left: `${astronautPosition.x}%`,
              top: `${astronautPosition.y}%`,
              transform: 'translate(-50%, -50%)',
            }}
            animate={gameWon ? {
              scale: [1, 1.3, 1],
              rotate: [0, 360],
            } : {}}
            transition={gameWon ? {
              duration: 0.8,
              scale: { repeat: 3 },
            } : {}}
          >
            👨‍🚀
          </motion.div>

          {/* Game Won Animation */}
          <AnimatePresence>
            {gameWon && (
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center bg-black/50"
              >
                <div className="text-center">
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                    className="text-6xl mb-4"
                  >
                    🎉
                  </motion.div>
                  <h3 className="text-white font-bold text-xl">Mission Success!</h3>
                  <p className="text-gray-300">Completed in {moves} moves</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {!gameStarted ? (
          <div className="mt-4 text-center">
            <Button 
              onClick={startGame}
              className="bg-blue-600 hover:bg-blue-700"
            >
              Start Spacewalk
            </Button>
            <p className="text-gray-400 text-sm mt-2">
              Use arrow keys to navigate the astronaut to the target
            </p>
          </div>
        ) : !gameWon ? (
          <div className="mt-4 flex items-center justify-between">
            <div className="flex gap-2">
              <ArrowUp className="w-4 h-4 text-gray-400" />
              <ArrowDown className="w-4 h-4 text-gray-400" />
              <ArrowLeft className="w-4 h-4 text-gray-400" />
              <ArrowRight className="w-4 h-4 text-gray-400" />
              <span className="text-gray-400 text-sm">Navigate with arrow keys</span>
            </div>
            <div className="text-gray-400 text-sm">
              Moves: {moves}
            </div>
          </div>
        ) : (
          <div className="mt-4 text-center">
            <Badge className="bg-green-600">
              <CheckCircle className="w-4 h-4 mr-2" />
              Spacewalk Complete!
            </Badge>
          </div>
        )}
      </CardContent>
    </Card>
  );
}