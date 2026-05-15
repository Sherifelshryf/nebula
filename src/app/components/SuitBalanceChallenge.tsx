import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  ArrowLeft, 
  ChevronLeft, 
  ChevronRight,
  Trophy,
  AlertTriangle,
  Target,
  RotateCw,
  Play
} from 'lucide-react';

interface SuitBalanceChallengeProps {
  onBack: () => void;
  onComplete?: (score: number) => void;
}

type GameState = 'intro' | 'playing' | 'success' | 'failed';
type TaskType = 'panel' | 'valve';

export function SuitBalanceChallenge({ onBack, onComplete }: SuitBalanceChallengeProps) {
  const [gameState, setGameState] = useState<GameState>('intro');
  const [tilt, setTilt] = useState(0); // -100 to 100
  const [balanceTime, setBalanceTime] = useState(0); // Time balanced (in seconds)
  const [unbalancedTime, setUnbalancedTime] = useState(0); // Time too tilted
  const [taskType, setTaskType] = useState<TaskType>('panel');
  const [taskProgress, setTaskProgress] = useState(0); // 0-100
  const [score, setScore] = useState(0);
  
  // Astronaut position and weight
  const [astronautPosition, setAstronautPosition] = useState({ x: 400, y: 250 }); // Center position
  const [astronautWeight, setAstronautWeight] = useState(5); // Weight from 1-10, neutral at 4-6
  const [isMoving, setIsMoving] = useState(false);
  
  // Panel drag task
  const [panelPosition, setPanelPosition] = useState({ x: 100, y: 400 });
  const [isDraggingPanel, setIsDraggingPanel] = useState(false);
  const panelTargetPosition = { x: 400, y: 150 };
  
  // Valve rotation task
  const [valveRotation, setValveRotation] = useState(0);
  const [isDraggingValve, setIsDraggingValve] = useState(false);
  const lastMouseAngleRef = useRef(0);
  
  const gameLoopRef = useRef<number>();
  const lastTickRef = useRef<number>(Date.now());
  const keysPressed = useRef<Set<string>>(new Set());
  const movementLoopRef = useRef<number>();

  // Game constants
  const TILT_THRESHOLD = 30; // Max tilt before considered unbalanced
  const BALANCE_WIN_TIME = 10; // Seconds
  const UNBALANCE_FAIL_TIME = 3; // Seconds
  const TILT_DECAY = 0.95; // How quickly tilt returns to center
  const TILT_IMPULSE = 15; // How much each button press tilts

  // Start game
  const startGame = () => {
    setGameState('playing');
    setTilt(0);
    setBalanceTime(0);
    setUnbalancedTime(0);
    setTaskProgress(0);
    setScore(0);
    
    // Reset astronaut position and weight
    setAstronautPosition({ x: 400, y: 250 });
    setAstronautWeight(5);
    setIsMoving(false);
    
    // Randomize task type
    setTaskType(Math.random() > 0.5 ? 'panel' : 'valve');
    
    // Reset task states
    setPanelPosition({ x: 100, y: 400 });
    setValveRotation(0);
    
    lastTickRef.current = Date.now();
  };

  // Calculate movement speed based on weight
  // Lighter astronauts move faster, heavier ones move slower
  // Neutral weight (4-6) gives base speed
  const calculateSpeed = () => {
    const baseSpeed = 3.5; // pixels per frame
    // Weight range: 1 (lightest/fastest) to 10 (heaviest/slowest)
    // Speed multiplier: lighter = faster, heavier = slower
    const weightFactor = (11 - astronautWeight) / 6; // Range: 0.17 to 1.67
    return baseSpeed * weightFactor;
  };

  // Tilt controls
  const tiltLeft = () => {
    if (gameState !== 'playing') return;
    setTilt(prev => Math.max(-100, prev - TILT_IMPULSE));
  };

  const tiltRight = () => {
    if (gameState !== 'playing') return;
    setTilt(prev => Math.min(100, prev + TILT_IMPULSE));
  };

  // Keyboard controls for astronaut movement (Arrow keys + WASD)
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (gameState !== 'playing') return;
      
      // Support both arrow keys and WASD
      const validKeys = [
        'ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown',
        'KeyA', 'KeyD', 'KeyW', 'KeyS',
        'a', 'd', 'w', 's'  // Add lowercase for compatibility
      ];
      
      if (validKeys.includes(e.key) || validKeys.includes(e.code)) {
        e.preventDefault();
        const wasEmpty = keysPressed.current.size === 0;
        
        // Normalize key mapping
        let normalizedKey = e.key;
        if (e.code === 'KeyA' || e.key === 'a') normalizedKey = 'ArrowLeft';
        if (e.code === 'KeyD' || e.key === 'd') normalizedKey = 'ArrowRight';
        if (e.code === 'KeyW' || e.key === 'w') normalizedKey = 'ArrowUp';
        if (e.code === 'KeyS' || e.key === 's') normalizedKey = 'ArrowDown';
        
        keysPressed.current.add(normalizedKey);
        if (wasEmpty) {
          setIsMoving(true);
        }
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      // Normalize key mapping for key up events
      let normalizedKey = e.key;
      if (e.code === 'KeyA' || e.key === 'a') normalizedKey = 'ArrowLeft';
      if (e.code === 'KeyD' || e.key === 'd') normalizedKey = 'ArrowRight';
      if (e.code === 'KeyW' || e.key === 'w') normalizedKey = 'ArrowUp';
      if (e.code === 'KeyS' || e.key === 's') normalizedKey = 'ArrowDown';
      
      keysPressed.current.delete(normalizedKey);
      if (keysPressed.current.size === 0) {
        setIsMoving(false);
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
      keysPressed.current.clear();
      setIsMoving(false);
    };
  }, [gameState]);

  // Update astronaut position based on keyboard input - Swimming movement!
  useEffect(() => {
    if (gameState !== 'playing') return;

    let animationFrameId: number;

    const updatePosition = () => {
      const speed = calculateSpeed();
      const containerWidth = 700; // Game container width
      const containerHeight = 500; // Game container height
      const margin = 60; // Margin from edges

      setAstronautPosition(prev => {
        let newX = prev.x;
        let newY = prev.y;
        let moved = false;

        if (keysPressed.current.has('ArrowLeft')) {
          newX = Math.max(margin, prev.x - speed);
          moved = true;
        }
        if (keysPressed.current.has('ArrowRight')) {
          newX = Math.min(containerWidth - margin, prev.x + speed);
          moved = true;
        }
        if (keysPressed.current.has('ArrowUp')) {
          newY = Math.max(margin, prev.y - speed);
          moved = true;
        }
        if (keysPressed.current.has('ArrowDown')) {
          newY = Math.min(containerHeight - margin, prev.y + speed);
          moved = true;
        }

        // Only update if position actually changed
        if (moved && (newX !== prev.x || newY !== prev.y)) {
          return { x: newX, y: newY };
        }
        return prev;
      });

      // Continue the loop
      animationFrameId = requestAnimationFrame(updatePosition);
    };

    // Start the animation loop
    animationFrameId = requestAnimationFrame(updatePosition);

    return () => {
      if (animationFrameId) {
        cancelAnimationFrame(animationFrameId);
      }
    };
  }, [gameState, astronautWeight]);

  // Game loop
  useEffect(() => {
    if (gameState !== 'playing') return;

    const gameLoop = () => {
      const now = Date.now();
      const deltaTime = (now - lastTickRef.current) / 1000;
      lastTickRef.current = now;

      // Apply tilt decay (return to center)
      setTilt(prev => prev * TILT_DECAY);

      // Check balance state
      const isBalanced = Math.abs(tilt) < TILT_THRESHOLD;
      
      if (isBalanced) {
        setBalanceTime(prev => {
          const newTime = prev + deltaTime;
          
          // Check for win condition
          if (newTime >= BALANCE_WIN_TIME && taskProgress >= 100) {
            const finalScore = Math.floor(1000 + (BALANCE_WIN_TIME / newTime) * 500);
            setScore(finalScore);
            setGameState('success');
            setTimeout(() => {
              onComplete?.(finalScore);
            }, 3000);
          }
          
          return newTime;
        });
        setUnbalancedTime(0);
      } else {
        setUnbalancedTime(prev => {
          const newTime = prev + deltaTime;
          
          // Check for fail condition
          if (newTime >= UNBALANCE_FAIL_TIME) {
            setGameState('failed');
          }
          
          return newTime;
        });
      }

      gameLoopRef.current = requestAnimationFrame(gameLoop);
    };

    gameLoopRef.current = requestAnimationFrame(gameLoop);

    return () => {
      if (gameLoopRef.current) {
        cancelAnimationFrame(gameLoopRef.current);
      }
    };
  }, [gameState, tilt, taskProgress, onComplete]);

  // Panel drag handlers
  const handlePanelDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    if (gameState !== 'playing') return;
    setIsDraggingPanel(true);
    e.preventDefault();
  };

  const handlePanelDrag = (e: MouseEvent | TouchEvent) => {
    if (!isDraggingPanel || gameState !== 'playing') return;
    
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    
    const container = document.getElementById('game-container');
    if (!container) return;
    
    const rect = container.getBoundingClientRect();
    const x = clientX - rect.left - 40; // Offset for panel center
    const y = clientY - rect.top - 40;
    
    setPanelPosition({ x, y });
    
    // Calculate distance to target
    const distance = Math.hypot(
      x - panelTargetPosition.x,
      y - panelTargetPosition.y
    );
    
    // Update task progress based on proximity
    const progress = Math.max(0, Math.min(100, (100 - distance / 3)));
    setTaskProgress(progress);
  };

  const handlePanelDragEnd = () => {
    setIsDraggingPanel(false);
    
    // Snap to target if close enough
    const distance = Math.hypot(
      panelPosition.x - panelTargetPosition.x,
      panelPosition.y - panelTargetPosition.y
    );
    
    if (distance < 50) {
      setPanelPosition(panelTargetPosition);
      setTaskProgress(100);
    }
  };

  // Valve rotation handlers
  const handleValveDragStart = (e: React.MouseEvent | React.TouchEvent) => {
    if (gameState !== 'playing') return;
    setIsDraggingValve(true);
    
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    
    const valve = document.getElementById('valve');
    if (!valve) return;
    
    const rect = valve.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    lastMouseAngleRef.current = Math.atan2(clientY - centerY, clientX - centerX);
    e.preventDefault();
  };

  const handleValveDrag = (e: MouseEvent | TouchEvent) => {
    if (!isDraggingValve || gameState !== 'playing') return;
    
    const clientX = 'touches' in e ? e.touches[0].clientX : e.clientX;
    const clientY = 'touches' in e ? e.touches[0].clientY : e.clientY;
    
    const valve = document.getElementById('valve');
    if (!valve) return;
    
    const rect = valve.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    const angle = Math.atan2(clientY - centerY, clientX - centerX);
    let deltaAngle = angle - lastMouseAngleRef.current;
    
    // Handle angle wrapping
    if (deltaAngle > Math.PI) deltaAngle -= Math.PI * 2;
    if (deltaAngle < -Math.PI) deltaAngle += Math.PI * 2;
    
    const deltaDegrees = deltaAngle * (180 / Math.PI);
    
    setValveRotation(prev => {
      const newRotation = prev + deltaDegrees;
      
      // Update progress based on total rotation
      const totalRotations = Math.abs(newRotation) / 360;
      setTaskProgress(Math.min(100, totalRotations * 50));
      
      return newRotation;
    });
    
    lastMouseAngleRef.current = angle;
  };

  const handleValveDragEnd = () => {
    setIsDraggingValve(false);
  };

  // Set up global drag listeners
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      handlePanelDrag(e);
      handleValveDrag(e);
    };
    
    const handleTouchMove = (e: TouchEvent) => {
      handlePanelDrag(e);
      handleValveDrag(e);
    };
    
    const handleMouseUp = () => {
      handlePanelDragEnd();
      handleValveDragEnd();
    };

    if (isDraggingPanel || isDraggingValve) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('touchmove', handleTouchMove);
      document.addEventListener('mouseup', handleMouseUp);
      document.addEventListener('touchend', handleMouseUp);
    }

    return () => {
      document.removeEventListener('mousemove', handleMouseMove);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('mouseup', handleMouseUp);
      document.removeEventListener('touchend', handleMouseUp);
    };
  }, [isDraggingPanel, isDraggingValve, panelPosition]);

  // Calculate astronaut style based on tilt
  const astronautRotation = tilt * 0.4; // Max 40 degrees
  const isBalanced = Math.abs(tilt) < TILT_THRESHOLD;

  return (
    <div className="min-h-screen p-4 bg-gradient-to-b from-cyan-100 via-blue-200 to-blue-300">
      {/* Header */}
      <motion.div
        className="flex justify-between items-center mb-4 max-w-5xl mx-auto"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Button
          onClick={onBack}
          variant="outline"
          className="bg-white/80 backdrop-blur-sm border-blue-300 hover:bg-white"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>

        <div className="text-center">
          <h1 className="text-white drop-shadow-lg">🚀 Suit Balance Challenge</h1>
          <p className="text-blue-700 text-sm">NASA NBL Training Simulation</p>
        </div>

        <div className="w-20" />
      </motion.div>

      {/* Intro Screen */}
      <AnimatePresence>
        {gameState === 'intro' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <Card className="p-8 max-w-2xl bg-white shadow-2xl">
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  transition={{ type: 'spring', duration: 0.5 }}
                >
                  <div className="text-6xl mb-4">👨‍🚀</div>
                  <h2 className="text-3xl font-bold text-blue-900 mb-3">Suit Balance Challenge</h2>
                  <p className="text-blue-700 mb-6">
                    Train like a NASA astronaut in the Neutral Buoyancy Laboratory!
                  </p>
                </motion.div>

                <div className="bg-blue-50 rounded-xl p-6 mb-6 text-left">
                  <h3 className="font-bold text-blue-900 mb-3 flex items-center gap-2">
                    <Target className="w-5 h-5" />
                    Mission Objectives:
                  </h3>
                  <ul className="space-y-2 text-blue-800">
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500">•</span>
                      <span>Keep the astronaut balanced upright for <strong>10 seconds</strong></span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500">•</span>
                      <span>Use ⬅️ ➡️ buttons to control balance OR <strong>WASD</strong> / arrow keys ⬅️ ➡️ ⬆️ ⬇️ to move freely</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500">•</span>
                      <span>Adjust weight (1-10) - lighter = faster movement, heavier = slower</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-blue-500">•</span>
                      <span>Complete the task (drag panel or rotate valve)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <span className="text-red-500">•</span>
                      <span>Don't stay tilted for more than <strong>3 seconds!</strong></span>
                    </li>
                  </ul>
                </div>

                <Button
                  onClick={startGame}
                  className="bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white px-8 py-3"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Start Mission
                </Button>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Success Screen */}
      <AnimatePresence>
        {gameState === 'success' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <Card className="p-8 max-w-md bg-white shadow-2xl text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', duration: 0.6 }}
              >
                <Trophy className="w-20 h-20 text-yellow-500 mx-auto mb-4" />
              </motion.div>
              
              <h2 className="text-3xl font-bold text-green-600 mb-2">Mission Success!</h2>
              <p className="text-gray-700 mb-4">Outstanding balance control, astronaut!</p>
              
              <div className="bg-gradient-to-r from-green-50 to-emerald-50 rounded-xl p-4 mb-6">
                <div className="text-4xl font-bold text-green-600 mb-1">{score}</div>
                <div className="text-gray-600">Final Score</div>
              </div>

              <div className="space-y-2 mb-6">
                <Badge className="bg-green-100 text-green-700 border-green-300">✓ Balance Maintained</Badge>
                <Badge className="bg-blue-100 text-blue-700 border-blue-300">✓ Task Completed</Badge>
                <Badge className="bg-purple-100 text-purple-700 border-purple-300">✓ NBL Certified</Badge>
              </div>

              <div className="flex gap-3">
                <Button
                  onClick={startGame}
                  variant="outline"
                  className="flex-1"
                >
                  <RotateCw className="w-4 h-4 mr-2" />
                  Try Again
                </Button>
                <Button
                  onClick={onBack}
                  className="flex-1 bg-blue-500 hover:bg-blue-600"
                >
                  Exit
                </Button>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Failed Screen */}
      <AnimatePresence>
        {gameState === 'failed' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <Card className="p-8 max-w-md bg-white shadow-2xl text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', duration: 0.6 }}
              >
                <AlertTriangle className="w-20 h-20 text-red-500 mx-auto mb-4" />
              </motion.div>
              
              <h2 className="text-3xl font-bold text-red-600 mb-2">Mission Failed</h2>
              <p className="text-gray-700 mb-6">
                The astronaut lost balance. Training is essential for success in the NBL!
              </p>

              <div className="flex gap-3">
                <Button
                  onClick={startGame}
                  className="flex-1 bg-blue-500 hover:bg-blue-600"
                >
                  <RotateCw className="w-4 h-4 mr-2" />
                  Retry Mission
                </Button>
                <Button
                  onClick={onBack}
                  variant="outline"
                  className="flex-1"
                >
                  Exit
                </Button>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Game Area */}
      {gameState === 'playing' && (
        <div className="max-w-5xl mx-auto">
          {/* Instructions */}
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center mb-4"
          >
            <Card className="inline-block px-6 py-3 bg-white/90 backdrop-blur-sm shadow-lg">
              <p className="text-blue-900 font-medium">
                🏊 Swim with <strong>WASD</strong> or ⬅️ ➡️ ⬆️ ⬇️ arrow keys! Lighter weight = faster swimming! Keep balanced while completing the task!
              </p>
            </Card>
          </motion.div>

          {/* Weight Control */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-4 max-w-md mx-auto"
          >
            <Card className="p-4 bg-white/90 backdrop-blur-sm shadow-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-blue-900">Astronaut Weight</span>
                <Badge className={astronautWeight >= 4 && astronautWeight <= 6 ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}>
                  {astronautWeight}/10 {astronautWeight >= 4 && astronautWeight <= 6 ? '(Neutral)' : ''}
                </Badge>
              </div>
              <div className="flex items-center gap-3">
                <Button
                  onClick={() => setAstronautWeight(prev => Math.max(1, prev - 1))}
                  size="sm"
                  variant="outline"
                  className="bg-blue-100 hover:bg-blue-200"
                >
                  -
                </Button>
                <div className="flex-1">
                  <div className="w-full h-3 bg-gray-200 rounded-full relative">
                    <div 
                      className="absolute top-0 left-0 h-full bg-gradient-to-r from-green-400 via-yellow-400 to-red-400 rounded-full transition-all"
                      style={{ width: `${(astronautWeight / 10) * 100}%` }}
                    />
                  </div>
                  <div className="flex justify-between text-xs text-gray-600 mt-1">
                    <span>Fast</span>
                    <span>Slow</span>
                  </div>
                </div>
                <Button
                  onClick={() => setAstronautWeight(prev => Math.min(10, prev + 1))}
                  size="sm"
                  variant="outline"
                  className="bg-blue-100 hover:bg-blue-200"
                >
                  +
                </Button>
              </div>
              <p className="text-xs text-gray-600 mt-2 text-center">
                Lighter weight = faster movement. Neutral (4-6) recommended for balance.
              </p>
            </Card>
          </motion.div>

          {/* Progress Bar */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-4"
          >
            <Card className="p-4 bg-white/90 backdrop-blur-sm shadow-lg">
              <div className="flex justify-between items-center mb-2">
                <span className="text-sm font-medium text-blue-900">Balance Progress</span>
                <span className="text-sm text-blue-700">
                  {balanceTime.toFixed(1)}s / {BALANCE_WIN_TIME}s
                </span>
              </div>
              <Progress 
                value={(balanceTime / BALANCE_WIN_TIME) * 100} 
                className="h-3 mb-2"
              />
              
              {/* Unbalanced warning */}
              {!isBalanced && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex items-center gap-2 text-red-600 text-sm mt-2"
                >
                  <AlertTriangle className="w-4 h-4" />
                  <span>Too tilted! {(UNBALANCE_FAIL_TIME - unbalancedTime).toFixed(1)}s remaining</span>
                  <Progress 
                    value={(unbalancedTime / UNBALANCE_FAIL_TIME) * 100}
                    className="h-2 flex-1"
                  />
                </motion.div>
              )}
            </Card>
          </motion.div>

          {/* Main Game Container */}
          <div className="grid lg:grid-cols-12 gap-4">
            {/* Left Control Button */}
            <div className="lg:col-span-2 flex items-center justify-center">
              <motion.div whileTap={{ scale: 0.9 }}>
                <Button
                  onMouseDown={tiltLeft}
                  onTouchStart={tiltLeft}
                  className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 shadow-2xl"
                  size="lg"
                >
                  <ChevronLeft className="w-12 h-12" />
                </Button>
              </motion.div>
            </div>

            {/* Game Canvas */}
            <div className="lg:col-span-8">
              <Card 
                id="game-container"
                className="relative h-[500px] bg-gradient-to-b from-blue-100 to-cyan-50 overflow-hidden shadow-2xl"
              >
                {/* Water effect lines */}
                <div className="absolute inset-0 opacity-20">
                  {[...Array(20)].map((_, i) => (
                    <div
                      key={i}
                      className="absolute w-full h-px bg-blue-300"
                      style={{ top: `${i * 5}%` }}
                    />
                  ))}
                </div>

                {/* Swimming bubbles when moving */}
                {isMoving && (
                  <>
                    {[...Array(6)].map((_, i) => (
                      <motion.div
                        key={`bubble-${i}`}
                        className="absolute w-2 h-2 rounded-full bg-white/40"
                        style={{
                          left: astronautPosition.x + (Math.random() - 0.5) * 80,
                          top: astronautPosition.y + (Math.random() - 0.5) * 80,
                        }}
                        animate={{
                          y: [0, -30, -60],
                          x: [(Math.random() - 0.5) * 20, (Math.random() - 0.5) * 20],
                          opacity: [0.6, 0.4, 0],
                          scale: [0.5, 1, 1.2],
                        }}
                        transition={{
                          duration: 1.5 + Math.random(),
                          repeat: Infinity,
                          delay: i * 0.2,
                        }}
                      />
                    ))}
                  </>
                )}

                {/* Task Target (Panel) */}
                {taskType === 'panel' && (
                  <>
                    <motion.div
                      className="absolute w-20 h-20 rounded-lg border-4 border-dashed border-green-400 bg-green-100/50"
                      style={{
                        left: panelTargetPosition.x,
                        top: panelTargetPosition.y,
                      }}
                      animate={{
                        scale: [1, 1.05, 1],
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                      }}
                    >
                      <div className="absolute inset-0 flex items-center justify-center">
                        <Target className="w-8 h-8 text-green-500" />
                      </div>
                    </motion.div>

                    {/* Draggable Panel */}
                    <motion.div
                      className="absolute w-20 h-20 rounded-lg bg-gradient-to-br from-orange-400 to-orange-600 shadow-xl cursor-move flex items-center justify-center"
                      style={{
                        left: panelPosition.x,
                        top: panelPosition.y,
                      }}
                      onMouseDown={handlePanelDragStart}
                      onTouchStart={handlePanelDragStart}
                      whileHover={{ scale: 1.05 }}
                      whileTap={{ scale: 0.95 }}
                    >
                      <div className="text-white text-xs font-bold text-center">
                        SOLAR<br/>PANEL
                      </div>
                    </motion.div>
                  </>
                )}

                {/* Task (Valve) */}
                {taskType === 'valve' && (
                  <div className="absolute bottom-20 left-1/2 transform -translate-x-1/2">
                    <div className="text-center mb-2">
                      <Badge className="bg-blue-100 text-blue-700">Rotate to Open</Badge>
                    </div>
                    <motion.div
                      id="valve"
                      className="w-32 h-32 rounded-full bg-gradient-to-br from-gray-400 to-gray-600 shadow-2xl cursor-grab active:cursor-grabbing relative"
                      style={{
                        transform: `rotate(${valveRotation}deg)`,
                      }}
                      onMouseDown={handleValveDragStart}
                      onTouchStart={handleValveDragStart}
                      whileHover={{ scale: 1.05 }}
                    >
                      {/* Valve handle */}
                      <div className="absolute top-1/2 left-1/2 w-3 h-20 bg-red-500 rounded-full transform -translate-x-1/2 -translate-y-1/2" />
                      <div className="absolute inset-0 flex items-center justify-center">
                        <RotateCw className="w-8 h-8 text-white/50" />
                      </div>
                    </motion.div>
                  </div>
                )}

                {/* Astronaut */}
                <motion.div
                  className="absolute transition-all duration-75 ease-linear"
                  style={{
                    left: astronautPosition.x,
                    top: astronautPosition.y,
                    transform: `translate(-50%, -50%) rotate(${astronautRotation}deg)`,
                  }}
                >
                  {/* Movement indicator - Swimming effect */}
                  {isMoving && (
                    <>
                      <motion.div
                        className="absolute inset-0 rounded-full bg-cyan-400/40 blur-2xl"
                        style={{ transform: 'scale(1.5)' }}
                        animate={{
                          scale: [1.5, 2, 1.5],
                          opacity: [0.4, 0.6, 0.4],
                        }}
                        transition={{
                          duration: 0.6,
                          repeat: Infinity,
                        }}
                      />
                      {/* Wake/trail effect */}
                      <motion.div
                        className="absolute -z-10 w-32 h-32 rounded-full bg-blue-300/20 blur-xl"
                        style={{ 
                          left: '50%',
                          top: '50%',
                          transform: 'translate(-50%, -50%)'
                        }}
                        animate={{
                          scale: [1, 1.5, 2],
                          opacity: [0.3, 0.1, 0],
                        }}
                        transition={{
                          duration: 1,
                          repeat: Infinity,
                        }}
                      />
                    </>
                  )}
                  
                  {/* Astronaut SVG */}
                  <motion.div 
                    className="relative"
                    animate={isMoving ? {
                      rotate: [0, -2, 2, 0],
                      y: [0, -3, 0, 3, 0],
                    } : {
                      y: [0, -5, 0],
                    }}
                    transition={isMoving ? {
                      duration: 1.5,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    } : {
                      duration: 3,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                  >
                    {/* Shadow/glow */}
                    <div 
                      className={`absolute inset-0 blur-xl transition-colors ${
                        isBalanced ? 'bg-green-400/50' : 'bg-red-400/50'
                      }`}
                      style={{ transform: 'scale(1.2)' }}
                    />
                    
                    {/* Astronaut body */}
                    <svg width="120" height="180" viewBox="0 0 120 180" className="relative">
                      {/* Body */}
                      <ellipse cx="60" cy="90" rx="35" ry="50" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="2"/>
                      
                      {/* Helmet */}
                      <circle cx="60" cy="40" r="28" fill="#e0e7ff" stroke="#cbd5e1" strokeWidth="2"/>
                      <circle cx="60" cy="40" r="20" fill="#93c5fd" opacity="0.4"/>
                      
                      {/* Visor reflection */}
                      <circle cx="54" cy="34" r="8" fill="white" opacity="0.7"/>
                      
                      {/* PLSS Backpack */}
                      <rect x="38" y="75" width="44" height="35" rx="4" fill="#334155"/>
                      <rect x="42" y="80" width="12" height="12" rx="2" fill="#475569"/>
                      <rect x="66" y="80" width="12" height="12" rx="2" fill="#475569"/>
                      
                      {/* Arms */}
                      <rect x="20" y="70" width="12" height="40" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1"/>
                      <rect x="88" y="70" width="12" height="40" rx="6" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1"/>
                      
                      {/* Legs */}
                      <rect x="42" y="130" width="14" height="45" rx="7" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1"/>
                      <rect x="64" y="130" width="14" height="45" rx="7" fill="#f8fafc" stroke="#cbd5e1" strokeWidth="1"/>
                      
                      {/* Suit lights */}
                      <circle cx="50" cy="85" r="4" fill="#fbbf24"/>
                      <circle cx="70" cy="85" r="4" fill="#fbbf24"/>
                    </svg>
                  </motion.div>
                </motion.div>

                {/* Task Progress Indicator */}
                <div className="absolute top-4 right-4 space-y-2">
                  <Card className="p-3 bg-white/90 backdrop-blur-sm">
                    <div className="text-xs text-gray-600 mb-1">Task Progress</div>
                    <Progress value={taskProgress} className="h-2 w-24" />
                    <div className="text-xs text-gray-600 mt-1 text-center">
                      {Math.floor(taskProgress)}%
                    </div>
                  </Card>
                  
                  <Card className="p-3 bg-white/90 backdrop-blur-sm">
                    <div className="text-xs text-gray-600 mb-1">Movement</div>
                    <div className="text-sm font-bold text-blue-700 text-center">
                      {calculateSpeed().toFixed(1)}px/f
                    </div>
                    <div className="text-xs text-gray-500 text-center">
                      Weight: {astronautWeight}
                    </div>
                    {isMoving && (
                      <div className="text-xs text-green-600 text-center mt-1 font-semibold">
                        🏊 Swimming
                      </div>
                    )}
                  </Card>
                </div>
              </Card>
            </div>

            {/* Right Control Button */}
            <div className="lg:col-span-2 flex items-center justify-center">
              <motion.div whileTap={{ scale: 0.9 }}>
                <Button
                  onMouseDown={tiltRight}
                  onTouchStart={tiltRight}
                  className="w-24 h-24 rounded-full bg-gradient-to-br from-blue-400 to-blue-600 hover:from-blue-500 hover:to-blue-700 shadow-2xl"
                  size="lg"
                >
                  <ChevronRight className="w-12 h-12" />
                </Button>
              </motion.div>
            </div>
          </div>

          {/* Balance Indicator */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 text-center"
          >
            <Card className="inline-block px-8 py-3 bg-white/90 backdrop-blur-sm shadow-lg">
              <div className="flex items-center gap-4">
                <span className="text-sm text-gray-600">Tilt:</span>
                <div className="w-48 h-3 bg-gray-200 rounded-full relative overflow-hidden">
                  <div 
                    className="absolute top-0 h-full w-1 bg-blue-500 transition-all"
                    style={{ 
                      left: `${50 + (tilt / 2)}%`,
                      transform: 'translateX(-50%)'
                    }}
                  />
                  <div className="absolute left-1/2 top-0 h-full w-px bg-green-500" />
                </div>
                <Badge className={isBalanced ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}>
                  {isBalanced ? '✓ Balanced' : '⚠ Unbalanced'}
                </Badge>
              </div>
            </Card>
          </motion.div>

          {/* Keyboard Controls Hint */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-4 text-center"
          >
            <Card className="inline-block px-6 py-3 bg-blue-50/90 backdrop-blur-sm shadow-lg border-blue-200">
              <div className="flex items-center gap-3 text-sm">
                <span className="text-blue-700 font-medium">🏊 Swimming Controls:</span>
                <div className="flex gap-2">
                  <Badge className="bg-white text-blue-700 border-blue-300">⬅️</Badge>
                  <Badge className="bg-white text-blue-700 border-blue-300">⬆️</Badge>
                  <Badge className="bg-white text-blue-700 border-blue-300">⬇️</Badge>
                  <Badge className="bg-white text-blue-700 border-blue-300">➡️</Badge>
                </div>
                <span className={`text-xs font-medium transition-colors ${isMoving ? 'text-cyan-600' : 'text-blue-600'}`}>
                  {isMoving ? '🌊 Swimming!' : 'Press arrows to swim'}
                </span>
              </div>
            </Card>
          </motion.div>
        </div>
      )}
    </div>
  );
}
