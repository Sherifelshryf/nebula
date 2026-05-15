import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { Slider } from '../ui/slider';
import { CheckCircle, Waves, Plus, Minus } from 'lucide-react';

interface NeutralBuoyancyGameProps {
  onComplete: () => void;
  isCompleted: boolean;
}

export function NeutralBuoyancyGame({ onComplete, isCompleted }: NeutralBuoyancyGameProps) {
  const [gameStarted, setGameStarted] = useState(false);
  const [weight, setWeight] = useState([50]);
  const [astronautY, setAstronautY] = useState(50);
  const [isBalanced, setIsBalanced] = useState(false);
  const [balanceTime, setBalanceTime] = useState(0);
  const [gameWon, setGameWon] = useState(false);

  const targetZone = { min: 45, max: 55 };
  const requiredBalanceTime = 3; // seconds

  useEffect(() => {
    if (!gameStarted) return;

    const interval = setInterval(() => {
      // Calculate astronaut position based on weight
      const weightValue = weight[0];
      let newY;
      
      if (weightValue < 40) {
        // Too light - float up
        newY = Math.max(10, astronautY - 2);
      } else if (weightValue > 60) {
        // Too heavy - sink down  
        newY = Math.min(90, astronautY + 2);
      } else {
        // In balance zone - small oscillations
        const oscillation = Math.sin(Date.now() / 500) * 2;
        newY = 50 + oscillation;
      }
      
      setAstronautY(newY);

      // Check if in balance zone
      const inBalance = newY >= targetZone.min && newY <= targetZone.max;
      setIsBalanced(inBalance);

      if (inBalance) {
        setBalanceTime(prev => {
          const newTime = prev + 0.1;
          if (newTime >= requiredBalanceTime && !gameWon) {
            setGameWon(true);
            setTimeout(() => onComplete(), 1000);
          }
          return newTime;
        });
      } else {
        setBalanceTime(0);
      }
    }, 100);

    return () => clearInterval(interval);
  }, [gameStarted, weight, astronautY, gameWon, onComplete]);

  const startGame = () => {
    setGameStarted(true);
    setWeight([50]);
    setAstronautY(50);
    setIsBalanced(false);
    setBalanceTime(0);
    setGameWon(false);
  };

  const adjustWeight = (delta: number) => {
    setWeight([Math.max(0, Math.min(100, weight[0] + delta))]);
  };

  return (
    <Card className="bg-white/10 backdrop-blur-md border-white/20">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <Waves className="w-5 h-5 text-cyan-400 mr-2" />
            <h3 className="text-white font-semibold">Neutral Buoyancy Training</h3>
          </div>
          {isCompleted && (
            <Badge className="bg-green-600 hover:bg-green-600">
              <CheckCircle className="w-4 h-4 mr-1" />
              Complete
            </Badge>
          )}
        </div>

        <div className="relative bg-gradient-to-b from-cyan-900/30 to-blue-900/50 rounded-lg h-64 overflow-hidden border border-cyan-400/20">
          {/* Water bubbles */}
          {[...Array(12)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-cyan-300/40 rounded-full"
              style={{
                left: `${Math.random() * 100}%`,
                bottom: '0%',
              }}
              animate={{
                y: [0, -250],
                opacity: [0.7, 0],
                scale: [0.5, 1.2],
              }}
              transition={{
                duration: 3 + Math.random() * 2,
                repeat: Infinity,
                delay: Math.random() * 3,
                ease: "easeOut",
              }}
            />
          ))}

          {/* Target Zone */}
          <div 
            className="absolute left-0 right-0 bg-green-400/20 border-y-2 border-green-400/50"
            style={{
              top: `${targetZone.min}%`,
              height: `${targetZone.max - targetZone.min}%`,
            }}
          >
            <div className="absolute inset-0 flex items-center justify-center">
              <span className="text-green-300 text-xs font-semibold bg-green-900/50 px-2 py-1 rounded">
                NEUTRAL ZONE
              </span>
            </div>
          </div>

          {/* Pool walls */}
          <div className="absolute left-0 top-0 bottom-0 w-2 bg-gray-600/50"></div>
          <div className="absolute right-0 top-0 bottom-0 w-2 bg-gray-600/50"></div>

          {/* Astronaut */}
          <motion.div
            className="absolute left-1/2 w-16 h-16 flex items-center justify-center text-2xl"
            style={{
              top: `${astronautY}%`,
              transform: 'translate(-50%, -50%)',
            }}
            animate={gameWon ? {
              rotate: [0, 360],
              scale: [1, 1.3, 1],
            } : {
              rotate: isBalanced ? [0, 5, -5, 0] : [0, 10, -10, 0],
            }}
            transition={gameWon ? {
              duration: 1,
              repeat: 2,
            } : {
              duration: isBalanced ? 2 : 1,
              repeat: Infinity,
            }}
          >
            👨‍🚀
          </motion.div>

          {/* Weight indicator */}
          {gameStarted && (
            <motion.div
              className="absolute bottom-4 left-4 bg-black/50 rounded-lg p-2"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
            >
              <div className="text-white text-xs">
                Weight: {weight[0].toFixed(0)}kg
              </div>
              <div className={`text-xs ${isBalanced ? 'text-green-400' : 'text-red-400'}`}>
                {isBalanced ? 'BALANCED' : weight[0] < 45 ? 'TOO LIGHT' : 'TOO HEAVY'}
              </div>
            </motion.div>
          )}

          {/* Balance Timer */}
          {gameStarted && isBalanced && (
            <motion.div
              className="absolute top-4 right-4 bg-green-600/80 rounded-lg p-2"
              initial={{ scale: 0 }}
              animate={{ scale: 1 }}
            >
              <div className="text-white text-xs font-bold">
                Balance: {balanceTime.toFixed(1)}s/{requiredBalanceTime}s
              </div>
            </motion.div>
          )}

          {/* Success Animation */}
          <AnimatePresence>
            {gameWon && (
              <motion.div
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="absolute inset-0 flex items-center justify-center bg-cyan-500/20"
              >
                <div className="text-center">
                  <motion.div
                    animate={{ 
                      y: [0, -10, 0],
                      rotate: [0, 5, -5, 0] 
                    }}
                    transition={{ 
                      duration: 1, 
                      repeat: 3 
                    }}
                    className="text-4xl mb-2"
                  >
                    🏊‍♂️
                  </motion.div>
                  <h4 className="text-white font-bold">Perfect Neutral Buoyancy!</h4>
                  <p className="text-cyan-200 text-sm">Ready for spacewalk training</p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {!gameStarted ? (
          <div className="mt-4 text-center">
            <Button 
              onClick={startGame}
              className="bg-cyan-600 hover:bg-cyan-700"
            >
              Start Training
            </Button>
            <p className="text-gray-400 text-sm mt-2">
              Adjust weight to achieve neutral buoyancy for 3 seconds
            </p>
          </div>
        ) : !gameWon ? (
          <div className="mt-4 space-y-3">
            <div className="flex items-center gap-2">
              <Button
                size="sm"
                variant="outline"
                onClick={() => adjustWeight(-5)}
                className="bg-white/10 border-white/20 hover:bg-white/20"
              >
                <Minus className="w-4 h-4" />
              </Button>
              <Slider
                value={weight}
                onValueChange={setWeight}
                max={100}
                min={0}
                step={1}
                className="flex-1"
              />
              <Button
                size="sm"
                variant="outline"
                onClick={() => adjustWeight(5)}
                className="bg-white/10 border-white/20 hover:bg-white/20"
              >
                <Plus className="w-4 h-4" />
              </Button>
            </div>
            <div className="text-center text-gray-400 text-sm">
              Adjust weight to keep astronaut in the green zone
            </div>
          </div>
        ) : (
          <div className="mt-4 text-center">
            <Badge className="bg-green-600">
              <CheckCircle className="w-4 h-4 mr-2" />
              Training Complete!
            </Badge>
          </div>
        )}
      </CardContent>
    </Card>
  );
}