import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { 
  ArrowLeft, 
  Plus, 
  Minus, 
  RotateCcw, 
  ChevronLeft, 
  ChevronRight,
  Trophy,
  AlertCircle,
  CheckCircle2,
  Info
} from 'lucide-react';
import astronautImage from 'figma:asset/7e94e187fe5148382ca6058469b8c587b87b4462.png';
import poolBackground from 'figma:asset/9fa7d101242f1d356074fd0876799acd8079c256.png';

interface NBLMiniGameProps {
  onBack: () => void;
  onComplete?: (score: number) => void;
}

type AstronautPosition = 'top' | 'mid' | 'bottom';
type AstronautTilt = 'idle' | 'left' | 'right';
type TaskState = 'idle' | 'dragging' | 'attached';
type GameState = 'lobby' | 'playing' | 'success' | 'failure';

// Weight to position mapping
const getPositionFromWeight = (weight: number): AstronautPosition => {
  if (weight <= 3) return 'top';
  if (weight >= 7) return 'bottom';
  return 'mid';
};

// Floating bubble component
const FloatingBubble = ({ delay, size }: { delay: number; size: number }) => (
  <motion.div
    className="absolute rounded-full bg-white/20 border border-white/30"
    style={{
      width: size,
      height: size,
      left: `${Math.random() * 100}%`,
      bottom: -20
    }}
    animate={{
      y: [0, -900],
      x: [0, Math.random() * 40 - 20],
      opacity: [0, 0.6, 0.6, 0]
    }}
    transition={{
      duration: 8 + Math.random() * 4,
      repeat: Infinity,
      delay: delay,
      ease: 'linear'
    }}
  />
);

// Confetti particle
const ConfettiParticle = ({ index }: { index: number }) => {
  const colors = ['#fbbf24', '#3b82f6', '#8b5cf6', '#ec4899', '#10b981'];
  const color = colors[index % colors.length];
  const startX = Math.random() * window.innerWidth;
  const endX = startX + (Math.random() - 0.5) * 400;
  
  return (
    <motion.div
      className="absolute w-3 h-3 rounded-sm"
      style={{ backgroundColor: color, left: startX, top: -20 }}
      initial={{ y: -20, x: 0, rotate: 0, opacity: 1 }}
      animate={{
        y: window.innerHeight + 100,
        x: endX - startX,
        rotate: Math.random() * 720 - 360,
        opacity: 0
      }}
      transition={{
        duration: 2 + Math.random(),
        ease: 'easeOut'
      }}
    />
  );
};

export function NBLMiniGame({ onBack, onComplete }: NBLMiniGameProps) {
  const [gameState, setGameState] = useState<GameState>('lobby');
  const [weight, setWeight] = useState(5); // Start at neutral
  const [tilt, setTilt] = useState<AstronautTilt>('idle');
  const [taskState, setTaskState] = useState<TaskState>('idle');
  const [dragPosition, setDragPosition] = useState({ x: 0, y: 0 });
  const [showInstructions, setShowInstructions] = useState(true);
  const [timer, setTimer] = useState(0);
  const [showConfetti, setShowConfetti] = useState(false);

  const position = getPositionFromWeight(weight);
  const isInNeutralRange = weight >= 4 && weight <= 6;

  // Timer
  useEffect(() => {
    if (gameState === 'playing') {
      const interval = setInterval(() => {
        setTimer(prev => prev + 1);
      }, 1000);
      return () => clearInterval(interval);
    }
  }, [gameState]);

  // Auto-reset tilt after delay
  useEffect(() => {
    if (tilt !== 'idle') {
      const timeout = setTimeout(() => setTilt('idle'), 250);
      return () => clearTimeout(timeout);
    }
  }, [tilt]);

  const handleStartGame = () => {
    setGameState('playing');
    setShowInstructions(true);
    setTimer(0);
    setWeight(5);
    setTaskState('idle');
    setShowConfetti(false);
  };

  const handleReset = () => {
    setWeight(5);
    setTaskState('idle');
    setDragPosition({ x: 0, y: 0 });
  };

  const handleWeightChange = (delta: number) => {
    setWeight(prev => Math.max(0, Math.min(10, prev + delta)));
  };

  const handleDragStart = () => {
    if (taskState === 'idle') {
      setTaskState('dragging');
    }
  };

  const handleDragEnd = (event: any, info: any) => {
    const targetZone = document.getElementById('task-target-zone');
    if (targetZone) {
      const rect = targetZone.getBoundingClientRect();
      const dropX = info.point.x;
      const dropY = info.point.y;
      
      if (
        dropX >= rect.left &&
        dropX <= rect.right &&
        dropY >= rect.top &&
        dropY <= rect.bottom
      ) {
        setTaskState('attached');
        
        // Check immediately if weight is in neutral range
        if (isInNeutralRange) {
          // SUCCESS!
          setTimeout(() => {
            setShowConfetti(true);
            setGameState('success');
          }, 300);
        } else {
          // FAILURE!
          setTimeout(() => {
            setGameState('failure');
          }, 300);
        }
        return;
      }
    }
    // Reset if not dropped in target
    setTaskState('idle');
    setDragPosition({ x: 0, y: 0 });
  };

  const getAstronautY = () => {
    if (position === 'top') return -180;
    if (position === 'bottom') return 180;
    return 0;
  };

  const getAstronautRotation = () => {
    if (tilt === 'left') return -12;
    if (tilt === 'right') return 12;
    return 0;
  };

  // Lobby Screen
  if (gameState === 'lobby') {
    return (
      <div className="min-h-screen p-4 sm:p-8 relative overflow-hidden">
        {/* Background effects */}
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-purple-950 to-slate-900" />
        
        <div className="relative z-10 max-w-4xl mx-auto">
          <Button
            onClick={onBack}
            variant="ghost"
            className="text-white hover:bg-white/10 mb-6 text-lg px-6 py-3"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </Button>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-8"
          >
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
              className="inline-block mb-6"
            >
              <img 
                src={astronautImage} 
                alt="Astronaut" 
                className="w-96 h-96 object-contain drop-shadow-2xl mx-auto"
              />
            </motion.div>

            <h1 className="text-5xl font-bold text-white mb-4">
              NBL Training Simulator
            </h1>
            <p className="text-xl text-gray-300 mb-8 max-w-2xl mx-auto">
              Master buoyancy control in NASA's Neutral Buoyancy Laboratory
            </p>

            <Card className="bg-white/10 backdrop-blur-md border-white/20 p-8 mb-8">
              <h2 className="text-2xl font-bold text-white mb-6">Mission Objectives</h2>
              <div className="grid md:grid-cols-2 gap-4 text-left">
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">1</span>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Adjust Weight</h3>
                    <p className="text-gray-300 text-sm">Add or remove weights to achieve neutral buoyancy (4-6 range)</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-purple-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">2</span>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Balance Position</h3>
                    <p className="text-gray-300 text-sm">Use tilt controls to maintain stable orientation</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">3</span>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Complete Task</h3>
                    <p className="text-gray-300 text-sm">Drag the tool to the target zone while in neutral buoyancy (4-6)</p>
                  </div>
                </div>
                <div className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-full bg-yellow-500 flex items-center justify-center flex-shrink-0">
                    <span className="text-white font-bold">4</span>
                  </div>
                  <div>
                    <h3 className="text-white font-semibold mb-1">Instant Result</h3>
                    <p className="text-gray-300 text-sm">Success if weight is 4-6, failure if outside range</p>
                  </div>
                </div>
              </div>
            </Card>

            <Button
              onClick={handleStartGame}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-16 py-8 text-2xl"
            >
              <Trophy className="w-8 h-8 mr-3" />
              Start Training
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  // Success Screen
  if (gameState === 'success') {
    return (
      <div className="min-h-screen p-4 sm:p-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-green-950 via-emerald-950 to-slate-900" />
        
        {/* Confetti */}
        {showConfetti && (
          <div className="absolute inset-0 pointer-events-none z-50">
            {Array.from({ length: 50 }).map((_, i) => (
              <ConfettiParticle key={i} index={i} />
            ))}
          </div>
        )}

        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', duration: 0.6 }}
          >
            <div className="w-40 h-40 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center mx-auto mb-8">
              <CheckCircle2 className="w-24 h-24 text-white" />
            </div>

            <h1 className="text-7xl font-bold text-green-400 mb-6">
              MISSION SUCCESS!
            </h1>
            <p className="text-3xl text-gray-300 mb-8">
              You've mastered neutral buoyancy control
            </p>

            <Card className="bg-white/10 backdrop-blur-md border-white/20 p-8 mb-8">
              <div className="grid grid-cols-2 gap-6 mb-6">
                <div>
                  <div className="text-5xl font-bold text-green-400 mb-2">
                    {Math.max(0, 1000 - timer * 10)}
                  </div>
                  <div className="text-xl text-gray-300">Points Earned</div>
                </div>
                <div>
                  <div className="text-5xl font-bold text-blue-400 mb-2">
                    {timer}s
                  </div>
                  <div className="text-xl text-gray-300">Completion Time</div>
                </div>
              </div>

              <Badge className="bg-yellow-500 text-black text-2xl px-8 py-3">
                🏆 NBL Training Complete
              </Badge>
            </Card>

            <div className="flex gap-6 justify-center">
              <Button
                onClick={handleStartGame}
                className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-6 text-xl"
              >
                <RotateCcw className="w-6 h-6 mr-2" />
                Train Again
              </Button>
              <Button
                onClick={onBack}
                className="bg-white/10 hover:bg-white/20 text-white px-12 py-6 text-xl"
              >
                <ArrowLeft className="w-6 h-6 mr-2" />
                Exit
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // Failure Screen
  if (gameState === 'failure') {
    return (
      <div className="min-h-screen p-4 sm:p-8 relative overflow-hidden">
        <div className="absolute inset-0 bg-gradient-to-br from-red-950 via-orange-950 to-slate-900" />
        
        <div className="relative z-10 max-w-2xl mx-auto text-center">
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', duration: 0.6 }}
          >
            <div className="w-40 h-40 bg-gradient-to-r from-red-500 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-8">
              <AlertCircle className="w-24 h-24 text-white" />
            </div>

            <h1 className="text-7xl font-bold text-red-400 mb-6">
              MISSION FAILED
            </h1>
            <p className="text-3xl text-gray-300 mb-8">
              Weight was outside neutral range (4-6)
            </p>

            <Card className="bg-white/10 backdrop-blur-md border-white/20 p-8 mb-8">
              <div className="flex items-start gap-4 text-left">
                <Info className="w-10 h-10 text-blue-400 flex-shrink-0 mt-1" />
                <div>
                  <h3 className="text-2xl font-bold text-white mb-4">Training Tips:</h3>
                  <ul className="space-y-2 text-gray-300 text-lg">
                    <li>• Adjust weight to neutral range (4-6) BEFORE dropping the tool</li>
                    <li>• Watch the buoyancy meter to see your position</li>
                    <li>• Green zone = neutral buoyancy = mission success!</li>
                    <li>• Real astronauts spend hours practicing in the NBL!</li>
                  </ul>
                </div>
              </div>
            </Card>

            <div className="flex gap-6 justify-center">
              <Button
                onClick={handleStartGame}
                className="bg-blue-600 hover:bg-blue-700 text-white px-12 py-6 text-xl"
              >
                <RotateCcw className="w-6 h-6 mr-2" />
                Try Again
              </Button>
              <Button
                onClick={onBack}
                className="bg-white/10 hover:bg-white/20 text-white px-12 py-6 text-xl"
              >
                <ArrowLeft className="w-6 h-6 mr-2" />
                Exit
              </Button>
            </div>
          </motion.div>
        </div>
      </div>
    );
  }

  // Playing Screen
  return (
    <div className="min-h-screen relative overflow-hidden">
      {/* Pool Background with actual pool image */}
      <div className="absolute inset-0">
        <div className="absolute inset-0 bg-gradient-to-br from-indigo-950 via-blue-900 to-purple-950" />
        {/* Pool image as background */}
        <div 
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[90%] h-[85%] rounded-[100px] border-8 border-blue-600/40 shadow-[inset_0_20px_60px_rgba(0,0,0,0.5)] overflow-hidden"
          style={{
            boxShadow: 'inset 0 20px 60px rgba(0,0,0,0.5), 0 0 100px rgba(59, 130, 246, 0.3)'
          }}
        >
          <img 
            src={poolBackground} 
            alt="Pool background"
            className="w-full h-full object-cover opacity-80"
          />
          <div className="absolute inset-0 bg-blue-600/20" />
        </div>
        
        {/* Floating bubbles */}
        {Array.from({ length: 20 }).map((_, i) => (
          <FloatingBubble 
            key={i} 
            delay={i * 0.5} 
            size={10 + Math.random() * 25}
          />
        ))}
      </div>

      {/* HUD */}
      <div className="relative z-20 p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-between mb-4">
            <Button
              onClick={onBack}
              variant="ghost"
              className="text-white hover:bg-white/10 text-lg px-6 py-3"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Exit
            </Button>

            <div className="flex items-center gap-4">
              <Badge className="bg-white/20 backdrop-blur-md text-white px-6 py-3 text-lg">
                Time: {timer}s
              </Badge>
              <Badge className={`${isInNeutralRange ? 'bg-green-500' : 'bg-red-500'} text-white px-6 py-3 text-lg`}>
                {isInNeutralRange ? '✓ Neutral' : '⚠ Adjust Weight'}
              </Badge>
            </div>
          </div>

          {/* Instructions overlay */}
          <AnimatePresence>
            {showInstructions && (
              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                className="bg-blue-600/90 backdrop-blur-md rounded-lg p-6 mb-4"
              >
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-4">
                    <Info className="w-6 h-6 text-white" />
                    <p className="text-white font-medium text-lg">
                      {taskState === 'idle' ? 'Adjust weight to neutral (4-6), then drag the tool to the target zone' :
                       taskState === 'dragging' ? 'Drop the tool in the target zone. Success if weight is 4-6!' :
                       'Tool attached! Checking weight...'}
                    </p>
                  </div>
                  <Button
                    onClick={() => setShowInstructions(false)}
                    variant="ghost"
                    size="sm"
                    className="text-white hover:bg-white/20 text-base px-4 py-2"
                  >
                    Got it
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>

      {/* Main Game Area */}
      <div className="relative z-10 flex items-center justify-center" style={{ height: 'calc(100vh - 200px)' }}>
        <div className="relative w-full max-w-6xl h-full">
          {/* Astronaut - BIGGER and MOVES */}
          <motion.div
            className="absolute left-1/2 top-1/2 -translate-x-1/2 z-20"
            animate={{
              y: getAstronautY(),
              rotate: getAstronautRotation()
            }}
            transition={{
              y: { duration: 0.5, ease: 'easeInOut' },
              rotate: { duration: 0.35, ease: 'easeInOut' }
            }}
            style={{
              translateY: '-50%'
            }}
          >
            <motion.img
              src={astronautImage}
              alt="Astronaut swimming"
              className="w-80 h-80 object-contain drop-shadow-2xl"
              animate={{
                y: [0, -10, 0],
                scale: [1, 1.03, 1],
                rotate: [0, 2, 0, -2, 0]
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                ease: 'easeInOut'
              }}
            />
          </motion.div>

          {/* Task Target Zone - EXACT SIZE: 192x192 (w-48 h-48) */}
          <div
            id="task-target-zone"
            className={`absolute right-12 top-1/2 -translate-y-1/2 w-48 h-48 rounded-2xl border-4 ${
              taskState === 'attached' ? 'border-green-400 bg-green-400/30 scale-110' :
              taskState === 'dragging' ? 'border-yellow-400 bg-yellow-400/20 scale-105' : 
              'border-white/30 bg-white/10'
            } backdrop-blur-md flex items-center justify-center transition-all duration-300`}
          >
            <div className="text-white text-center">
              <div className="text-7xl mb-3">🔧</div>
              <div className="text-base font-semibold">
                {taskState === 'attached' ? '✓ Attached!' : 'Drop Here'}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Bottom Controls - BIGGER */}
      <div className="relative z-20 fixed bottom-0 left-0 right-0 p-6 bg-gradient-to-t from-slate-900/95 to-transparent backdrop-blur-sm">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Weight Control */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20 p-6">
              <h3 className="text-white font-semibold mb-4 text-center text-xl">Weight Control</h3>
              <div className="flex items-center justify-center gap-6 mb-4">
                <Button
                  onClick={() => handleWeightChange(-1)}
                  disabled={weight === 0}
                  className="w-16 h-16 rounded-full bg-red-500 hover:bg-red-600 text-white disabled:opacity-30"
                >
                  <Minus className="w-7 h-7" />
                </Button>
                <div className="text-center min-w-[100px]">
                  <div className="text-5xl font-bold text-white">{weight}</div>
                  <div className="text-sm text-gray-300">weights</div>
                </div>
                <Button
                  onClick={() => handleWeightChange(1)}
                  disabled={weight === 10}
                  className="w-16 h-16 rounded-full bg-green-500 hover:bg-green-600 text-white disabled:opacity-30"
                >
                  <Plus className="w-7 h-7" />
                </Button>
              </div>
              
              {/* Weight indicators */}
              <div className="flex gap-1 justify-center mb-3">
                {Array.from({ length: 11 }).map((_, i) => (
                  <div
                    key={i}
                    className={`w-7 h-7 rounded-sm ${
                      i <= weight ? 'bg-gradient-to-b from-gray-300 to-gray-500' : 'bg-gray-700'
                    } border-2 ${
                      i >= 4 && i <= 6 ? 'border-green-400' : 'border-gray-600'
                    }`}
                  />
                ))}
              </div>
              <div className="text-center text-sm text-gray-400 font-medium">
                Target: 4-6 (Green Zone)
              </div>
            </Card>

            {/* Buoyancy Meter */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20 p-6">
              <h3 className="text-white font-semibold mb-4 text-center text-xl">Buoyancy Status</h3>
              <div className="relative h-32 bg-gradient-to-t from-blue-900 to-blue-600 rounded-lg overflow-hidden">
                {/* Neutral zone indicator */}
                <div className="absolute left-0 right-0 top-[40%] h-[20%] bg-green-500/30 border-y-2 border-green-400" />
                
                {/* Astronaut position indicator */}
                <motion.div
                  className="absolute left-0 right-0 h-2 bg-white"
                  animate={{
                    top: position === 'top' ? '15%' : position === 'bottom' ? '85%' : '50%'
                  }}
                  transition={{ duration: 0.5 }}
                >
                  <div className="absolute left-1/2 -translate-x-1/2 -top-3 w-6 h-6 bg-white rounded-full shadow-lg" />
                </motion.div>

                {/* Labels */}
                <div className="absolute left-3 top-3 text-sm text-white font-medium">↑ Rising</div>
                <div className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-green-400 font-bold">Neutral</div>
                <div className="absolute left-3 bottom-3 text-sm text-white font-medium">↓ Sinking</div>
              </div>
            </Card>

            {/* Tilt Controls & Task */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20 p-6">
              <h3 className="text-white font-semibold mb-4 text-center text-xl">Controls</h3>
              
              {/* Tilt buttons - BIGGER */}
              <div className="flex gap-3 mb-4">
                <Button
                  onMouseDown={() => setTilt('left')}
                  onTouchStart={() => setTilt('left')}
                  className="flex-1 bg-purple-500 hover:bg-purple-600 text-white h-16 text-base touch-target"
                >
                  <ChevronLeft className="w-6 h-6 mr-1" />
                  Tilt Left
                </Button>
                <Button
                  onMouseDown={() => setTilt('right')}
                  onTouchStart={() => setTilt('right')}
                  className="flex-1 bg-purple-500 hover:bg-purple-600 text-white h-16 text-base touch-target"
                >
                  Tilt Right
                  <ChevronRight className="w-6 h-6 ml-1" />
                </Button>
              </div>

              {/* Task Tool - EXACT SIZE: 192x192 (w-48 h-48) to match target zone */}
              {taskState !== 'attached' && (
                <motion.div
                  drag
                  dragMomentum={false}
                  onDragStart={handleDragStart}
                  onDragEnd={handleDragEnd}
                  className={`w-48 h-48 rounded-2xl mx-auto ${
                    taskState === 'dragging' ? 'bg-yellow-500 cursor-grabbing' : 'bg-blue-600 cursor-grab'
                  } flex flex-col items-center justify-center text-white font-semibold touch-target`}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <span className="text-7xl mb-2">🔧</span>
                  <span className="text-lg">{taskState === 'idle' ? 'Drag Tool' : 'Dragging...'}</span>
                </motion.div>
              )}

              {taskState === 'attached' && (
                <div className="w-48 h-48 rounded-2xl mx-auto bg-gray-700 flex items-center justify-center text-white text-lg">
                  Processing...
                </div>
              )}

              <Button
                onClick={handleReset}
                variant="ghost"
                size="sm"
                className="w-full mt-3 text-white hover:bg-white/10 text-base py-3"
              >
                <RotateCcw className="w-5 h-5 mr-2" />
                Reset
              </Button>
            </Card>
          </div>
        </div>
      </div>
    </div>
  );
}
