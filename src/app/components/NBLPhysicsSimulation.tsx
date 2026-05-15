import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Slider } from './ui/slider';
import { 
  ArrowLeft, 
  ArrowRight, 
  ArrowUp, 
  ArrowDown, 
  RotateCcw, 
  Settings, 
  Users, 
  Gauge,
  Waves,
  Weight,
  Zap,
  Target,
  CheckCircle,
  AlertTriangle
} from 'lucide-react';

interface PhysicsState {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
  angularVelocity: number;
}

interface SimulationSettings {
  suitWeight: number; // kg
  ballastWeight: number; // kg
  waterDensity: number;
  dragCoefficient: number;
  suitVolume: number; // liters
  targetDepth: number; // meters
}

interface NBLPhysicsSimulationProps {
  onComplete: (score: number) => void;
  onBack: () => void;
  exerciseType: 'basic-translation' | 'tool-operations' | 'emergency-procedures' | 'iss-maintenance';
  suitType: 'emu' | 'orlan' | 'xemu';
}

const SUIT_PROPERTIES = {
  emu: {
    baseWeight: 113, // kg
    volume: 180, // liters
    dragCoeff: 0.8,
    mobility: 0.7,
    name: 'EMU (Extravehicular Mobility Unit)'
  },
  orlan: {
    baseWeight: 112, // kg
    volume: 175, // liters
    dragCoeff: 0.75,
    mobility: 0.8,
    name: 'Russian Orlan MKS'
  },
  xemu: {
    baseWeight: 64, // kg
    volume: 160, // liters
    dragCoeff: 0.6,
    mobility: 0.9,
    name: 'xEMU (Next-Gen Suit)'
  }
};

const EXERCISE_OBJECTIVES = {
  'basic-translation': {
    name: 'Basic Translation & Orientation',
    objectives: [
      'Achieve neutral buoyancy (±0.5m depth)',
      'Complete 360° rotation in all axes',
      'Navigate to 4 different targets',
      'Maintain stable position for 30 seconds'
    ],
    timeLimit: 300, // seconds
    passingScore: 70
  },
  'tool-operations': {
    name: 'EVA Tool Operations',
    objectives: [
      'Achieve neutral buoyancy while handling tools',
      'Complete precision tool manipulation tasks',
      'Maintain body position during tool use',
      'Demonstrate proper tethering technique'
    ],
    timeLimit: 450,
    passingScore: 75
  },
  'emergency-procedures': {
    name: 'Emergency Response Training',
    objectives: [
      'Execute emergency ascent procedure',
      'Demonstrate SAFER jetpack simulation',
      'Complete rescue maneuver simulation',
      'Maintain composure under stress'
    ],
    timeLimit: 600,
    passingScore: 80
  },
  'iss-maintenance': {
    name: 'ISS Component Maintenance',
    objectives: [
      'Navigate to ISS mockup components',
      'Complete component replacement simulation',
      'Maintain neutral buoyancy near structures',
      'Execute precision movements'
    ],
    timeLimit: 540,
    passingScore: 85
  }
};

export function NBLPhysicsSimulation({ onComplete, onBack, exerciseType, suitType }: NBLPhysicsSimulationProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const lastTimeRef = useRef<number>(0);
  
  const [physics, setPhysics] = useState<PhysicsState>({
    x: 400, // Starting position (center of pool)
    y: 300,
    vx: 0,
    vy: 0,
    rotation: 0,
    angularVelocity: 0
  });

  const [settings, setSettings] = useState<SimulationSettings>({
    suitWeight: SUIT_PROPERTIES[suitType].baseWeight,
    ballastWeight: 15,
    waterDensity: 1000, // kg/m³
    dragCoefficient: SUIT_PROPERTIES[suitType].dragCoeff,
    suitVolume: SUIT_PROPERTIES[suitType].volume,
    targetDepth: 10 // meters below surface
  });

  const [gameState, setGameState] = useState({
    score: 0,
    timeElapsed: 0,
    isRunning: true,
    buoyancyStatus: 'sinking' as 'floating' | 'neutral' | 'sinking',
    objectivesCompleted: 0,
    thrusterPower: 0,
    stabilityScore: 100
  });

  const [controls, setControls] = useState({
    forward: false,
    backward: false,
    left: false,
    right: false,
    up: false,
    down: false,
    rotateLeft: false,
    rotateRight: false
  });

  const [targets, setTargets] = useState([
    { x: 200, y: 200, reached: false, id: 1 },
    { x: 600, y: 200, reached: false, id: 2 },
    { x: 600, y: 400, reached: false, id: 3 },
    { x: 200, y: 400, reached: false, id: 4 }
  ]);

  // Calculate buoyancy force based on Archimedes' principle
  const calculateBuoyancy = useCallback(() => {
    const totalWeight = settings.suitWeight + settings.ballastWeight;
    const volumeDisplaced = settings.suitVolume / 1000; // Convert to m³
    const buoyantForce = settings.waterDensity * 9.81 * volumeDisplaced; // N
    const weightForce = totalWeight * 9.81; // N
    
    const netForce = buoyantForce - weightForce;
    
    // Determine buoyancy status
    if (netForce > 5) {
      setGameState(prev => ({ ...prev, buoyancyStatus: 'floating' }));
    } else if (netForce < -5) {
      setGameState(prev => ({ ...prev, buoyancyStatus: 'sinking' }));
    } else {
      setGameState(prev => ({ ...prev, buoyancyStatus: 'neutral' }));
    }
    
    return netForce / totalWeight; // acceleration due to buoyancy
  }, [settings]);

  // Physics simulation step
  const updatePhysics = useCallback((deltaTime: number) => {
    if (!gameState.isRunning) return;

    setPhysics(prev => {
      const dt = deltaTime / 1000; // Convert to seconds
      
      // Calculate forces
      const buoyancyAccel = calculateBuoyancy();
      const mobility = SUIT_PROPERTIES[suitType].mobility;
      
      // Thruster forces (simulating swimmer propulsion)
      let thrusterX = 0;
      let thrusterY = 0;
      let thrusterTorque = 0;
      const thrusterForce = 50 * mobility; // Adjusted by suit mobility
      
      if (controls.forward) {
        thrusterX += Math.cos(prev.rotation) * thrusterForce;
        thrusterY += Math.sin(prev.rotation) * thrusterForce;
        setGameState(gs => ({ ...gs, thrusterPower: Math.min(100, gs.thrusterPower + 2) }));
      }
      if (controls.backward) {
        thrusterX -= Math.cos(prev.rotation) * thrusterForce * 0.7;
        thrusterY -= Math.sin(prev.rotation) * thrusterForce * 0.7;
        setGameState(gs => ({ ...gs, thrusterPower: Math.min(100, gs.thrusterPower + 1) }));
      }
      if (controls.left) {
        thrusterX += Math.cos(prev.rotation - Math.PI/2) * thrusterForce * 0.8;
        thrusterY += Math.sin(prev.rotation - Math.PI/2) * thrusterForce * 0.8;
      }
      if (controls.right) {
        thrusterX += Math.cos(prev.rotation + Math.PI/2) * thrusterForce * 0.8;
        thrusterY += Math.sin(prev.rotation + Math.PI/2) * thrusterForce * 0.8;
      }
      if (controls.up) {
        thrusterY -= thrusterForce;
      }
      if (controls.down) {
        thrusterY += thrusterForce;
      }
      if (controls.rotateLeft) {
        thrusterTorque -= 5 * mobility;
      }
      if (controls.rotateRight) {
        thrusterTorque += 5 * mobility;
      }

      // Water drag (proportional to velocity squared)
      const speed = Math.sqrt(prev.vx * prev.vx + prev.vy * prev.vy);
      const dragForce = 0.5 * settings.dragCoefficient * speed * speed;
      const dragX = speed > 0 ? -(prev.vx / speed) * dragForce : 0;
      const dragY = speed > 0 ? -(prev.vy / speed) * dragForce : 0;
      
      // Angular drag
      const angularDrag = -prev.angularVelocity * 0.8;

      // Update velocities
      const newVx = prev.vx + (thrusterX + dragX) * dt;
      const newVy = prev.vy + (thrusterY + dragY + buoyancyAccel * 10) * dt;
      const newAngVel = prev.angularVelocity + (thrusterTorque + angularDrag) * dt;

      // Update positions
      const newX = Math.max(20, Math.min(780, prev.x + newVx * dt));
      const newY = Math.max(20, Math.min(580, prev.y + newVy * dt));
      const newRotation = prev.rotation + newAngVel * dt;

      // Reduce thruster power over time
      setGameState(gs => ({ 
        ...gs, 
        thrusterPower: Math.max(0, gs.thrusterPower - 1),
        stabilityScore: Math.max(0, gs.stabilityScore - Math.abs(newAngVel) * 0.1)
      }));

      return {
        x: newX,
        y: newY,
        vx: newVx * 0.98, // Slight velocity damping
        vy: newVy * 0.98,
        rotation: newRotation,
        angularVelocity: newAngVel * 0.95 // Angular damping
      };
    });
  }, [gameState.isRunning, controls, calculateBuoyancy, settings, suitType]);

  // Check objectives
  useEffect(() => {
    const exercise = EXERCISE_OBJECTIVES[exerciseType];
    
    // Check target reaching
    const targetDistance = 30; // pixels
    targets.forEach(target => {
      if (!target.reached) {
        const distance = Math.sqrt(
          Math.pow(physics.x - target.x, 2) + 
          Math.pow(physics.y - target.y, 2)
        );
        
        if (distance < targetDistance) {
          setTargets(prev => 
            prev.map(t => 
              t.id === target.id ? { ...t, reached: true } : t
            )
          );
          setGameState(prev => ({ 
            ...prev, 
            score: prev.score + 25,
            objectivesCompleted: prev.objectivesCompleted + 1
          }));
        }
      }
    });

    // Check for exercise completion
    const reachedTargets = targets.filter(t => t.reached).length;
    const hasNeutralBuoyancy = gameState.buoyancyStatus === 'neutral';
    const timeBonus = Math.max(0, exercise.timeLimit - gameState.timeElapsed);
    
    if (reachedTargets >= 4 && hasNeutralBuoyancy) {
      const finalScore = gameState.score + timeBonus + gameState.stabilityScore;
      setTimeout(() => onComplete(finalScore), 1000);
    }
  }, [physics, targets, gameState, exerciseType, onComplete]);

  // Animation loop
  useEffect(() => {
    const animate = (currentTime: number) => {
      const deltaTime = currentTime - lastTimeRef.current;
      lastTimeRef.current = currentTime;
      
      updatePhysics(deltaTime);
      
      // Update game timer
      setGameState(prev => ({
        ...prev,
        timeElapsed: prev.timeElapsed + deltaTime / 1000
      }));
      
      animationRef.current = requestAnimationFrame(animate);
    };
    
    animationRef.current = requestAnimationFrame(animate);
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [updatePhysics]);

  // Canvas rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Clear canvas
    ctx.fillStyle = '#0f172a'; // Deep water blue
    ctx.fillRect(0, 0, 800, 600);
    
    // Draw water effects
    ctx.fillStyle = 'rgba(59, 130, 246, 0.1)';
    for (let i = 0; i < 10; i++) {
      const waveY = Math.sin((Date.now() / 1000 + i * 0.5)) * 10 + i * 60;
      ctx.fillRect(0, waveY, 800, 20);
    }
    
    // Draw pool boundaries
    ctx.strokeStyle = '#374151';
    ctx.lineWidth = 3;
    ctx.strokeRect(10, 10, 780, 580);
    
    // Draw ISS mockup structures
    ctx.fillStyle = '#6b7280';
    ctx.fillRect(50, 150, 100, 20); // Solar panel mockup
    ctx.fillRect(650, 350, 100, 30); // Module mockup
    ctx.fillRect(300, 500, 200, 25); // Truss segment
    
    // Draw targets
    targets.forEach(target => {
      ctx.beginPath();
      ctx.arc(target.x, target.y, 20, 0, 2 * Math.PI);
      ctx.fillStyle = target.reached ? '#10b981' : '#f59e0b';
      ctx.fill();
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.stroke();
      
      // Target number
      ctx.fillStyle = '#ffffff';
      ctx.font = '14px Arial';
      ctx.textAlign = 'center';
      ctx.fillText(target.id.toString(), target.x, target.y + 5);
    });
    
    // Draw astronaut
    ctx.save();
    ctx.translate(physics.x, physics.y);
    ctx.rotate(physics.rotation);
    
    // Astronaut body (simplified representation)
    const suitColor = suitType === 'emu' ? '#e5e7eb' : 
                     suitType === 'orlan' ? '#3b82f6' : '#f97316';
    
    ctx.fillStyle = suitColor;
    ctx.fillRect(-15, -25, 30, 50);
    
    // Helmet
    ctx.beginPath();
    ctx.arc(0, -25, 18, 0, 2 * Math.PI);
    ctx.fillStyle = 'rgba(255, 255, 255, 0.8)';
    ctx.fill();
    ctx.strokeStyle = '#374151';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // PLSS (life support backpack)
    ctx.fillStyle = '#4b5563';
    ctx.fillRect(-10, -15, 20, 25);
    
    // Thruster effects
    if (gameState.thrusterPower > 0) {
      ctx.fillStyle = `rgba(59, 130, 246, ${gameState.thrusterPower / 100})`;
      if (controls.forward) {
        ctx.fillRect(-5, 25, 10, 15);
      }
      if (controls.backward) {
        ctx.fillRect(-5, -40, 10, 15);
      }
    }
    
    ctx.restore();
    
    // Draw buoyancy indicator
    const buoyancyY = physics.y + (gameState.buoyancyStatus === 'floating' ? -2 : 
                                  gameState.buoyancyStatus === 'sinking' ? 2 : 0);
    ctx.beginPath();
    ctx.arc(physics.x, buoyancyY, 25, 0, 2 * Math.PI);
    ctx.strokeStyle = gameState.buoyancyStatus === 'neutral' ? '#10b981' : 
                     gameState.buoyancyStatus === 'floating' ? '#f59e0b' : '#ef4444';
    ctx.lineWidth = 2;
    ctx.stroke();
    
  }, [physics, gameState, targets, controls, suitType]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      switch (e.key.toLowerCase()) {
        case 'w': case 'arrowup': setControls(c => ({ ...c, forward: true })); break;
        case 's': case 'arrowdown': setControls(c => ({ ...c, backward: true })); break;
        case 'a': case 'arrowleft': setControls(c => ({ ...c, left: true })); break;
        case 'd': case 'arrowright': setControls(c => ({ ...c, right: true })); break;
        case 'q': setControls(c => ({ ...c, rotateLeft: true })); break;
        case 'e': setControls(c => ({ ...c, rotateRight: true })); break;
        case ' ': setControls(c => ({ ...c, up: true })); break;
        case 'shift': setControls(c => ({ ...c, down: true })); break;
      }
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      switch (e.key.toLowerCase()) {
        case 'w': case 'arrowup': setControls(c => ({ ...c, forward: false })); break;
        case 's': case 'arrowdown': setControls(c => ({ ...c, backward: false })); break;
        case 'a': case 'arrowleft': setControls(c => ({ ...c, left: false })); break;
        case 'd': case 'arrowright': setControls(c => ({ ...c, right: false })); break;
        case 'q': setControls(c => ({ ...c, rotateLeft: false })); break;
        case 'e': setControls(c => ({ ...c, rotateRight: false })); break;
        case ' ': setControls(c => ({ ...c, up: false })); break;
        case 'shift': setControls(c => ({ ...c, down: false })); break;
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  const exercise = EXERCISE_OBJECTIVES[exerciseType];
  const progressPercentage = (gameState.objectivesCompleted / 4) * 100;

  return (
    <div className="min-h-screen p-4">
      {/* Header */}
      <motion.div 
        className="flex justify-between items-center mb-4"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Button
          onClick={onBack}
          variant="outline"
          className="border-white/30 text-white hover:bg-white/10"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back
        </Button>
        
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white">{exercise.name}</h1>
          <p className="text-gray-300">NBL Physics Simulation</p>
        </div>
        
        <Badge className="bg-blue-500 text-white px-4 py-2">
          Score: {Math.round(gameState.score)}
        </Badge>
      </motion.div>

      <div className="grid lg:grid-cols-4 gap-4 max-w-7xl mx-auto">
        {/* Simulation Canvas */}
        <div className="lg:col-span-3">
          <Card className="p-4 bg-slate-900/80 backdrop-blur-md border-slate-700">
            <canvas
              ref={canvasRef}
              width={800}
              height={600}
              className="w-full border border-slate-600 rounded-lg"
            />
            
            {/* Control Instructions */}
            <div className="mt-4 grid grid-cols-2 gap-4 text-sm">
              <div className="space-y-1">
                <p className="text-white font-medium">Movement Controls:</p>
                <p className="text-gray-300">W/↑ - Forward thrust</p>
                <p className="text-gray-300">S/↓ - Backward thrust</p>
                <p className="text-gray-300">A/D or ←/→ - Lateral thrust</p>
              </div>
              <div className="space-y-1">
                <p className="text-white font-medium">Advanced Controls:</p>
                <p className="text-gray-300">Q/E - Rotate left/right</p>
                <p className="text-gray-300">Space - Ascend</p>
                <p className="text-gray-300">Shift - Descend</p>
              </div>
            </div>
          </Card>
        </div>

        {/* Control Panel */}
        <div className="space-y-4">
          {/* Status Panel */}
          <Card className="p-4 bg-slate-900/80 backdrop-blur-md border-slate-700">
            <h3 className="text-white font-bold mb-3 flex items-center gap-2">
              <Gauge className="w-4 h-4" />
              Mission Status
            </h3>
            
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-1">
                  <span className="text-gray-300">Progress</span>
                  <span className="text-white">{Math.round(progressPercentage)}%</span>
                </div>
                <div className="w-full bg-slate-700 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${progressPercentage}%` }}
                  />
                </div>
              </div>
              
              <div className="grid grid-cols-2 gap-2 text-xs">
                <div className="flex justify-between">
                  <span className="text-gray-400">Time:</span>
                  <span className="text-white">{Math.round(gameState.timeElapsed)}s</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Targets:</span>
                  <span className="text-white">{targets.filter(t => t.reached).length}/4</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Buoyancy:</span>
                  <Badge className={`text-xs ${
                    gameState.buoyancyStatus === 'neutral' ? 'bg-green-500' :
                    gameState.buoyancyStatus === 'floating' ? 'bg-yellow-500' : 'bg-red-500'
                  }`}>
                    {gameState.buoyancyStatus}
                  </Badge>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-400">Stability:</span>
                  <span className="text-white">{Math.round(gameState.stabilityScore)}%</span>
                </div>
              </div>
            </div>
          </Card>

          {/* Weight Control */}
          <Card className="p-4 bg-slate-900/80 backdrop-blur-md border-slate-700">
            <h3 className="text-white font-bold mb-3 flex items-center gap-2">
              <Weight className="w-4 h-4" />
              Ballast Control
            </h3>
            
            <div className="space-y-3">
              <div>
                <div className="flex justify-between text-sm mb-2">
                  <span className="text-gray-300">Ballast Weight</span>
                  <span className="text-white">{settings.ballastWeight} kg</span>
                </div>
                <Slider
                  value={[settings.ballastWeight]}
                  onValueChange={(value) => setSettings(prev => ({ ...prev, ballastWeight: value[0] }))}
                  max={30}
                  min={0}
                  step={0.5}
                  className="w-full"
                />
              </div>
              
              <div className="text-xs text-gray-400">
                <p>Total Weight: {(settings.suitWeight + settings.ballastWeight).toFixed(1)} kg</p>
                <p>Suit: {SUIT_PROPERTIES[suitType].name}</p>
              </div>
            </div>
          </Card>

          {/* Objectives */}
          <Card className="p-4 bg-slate-900/80 backdrop-blur-md border-slate-700">
            <h3 className="text-white font-bold mb-3 flex items-center gap-2">
              <Target className="w-4 h-4" />
              Objectives
            </h3>
            
            <div className="space-y-2">
              {exercise.objectives.map((objective, idx) => {
                const isCompleted = idx < gameState.objectivesCompleted || 
                  (idx === 0 && gameState.buoyancyStatus === 'neutral') ||
                  (idx === 2 && targets.filter(t => t.reached).length >= 4);
                
                return (
                  <div key={idx} className="flex items-center gap-2 text-sm">
                    {isCompleted ? (
                      <CheckCircle className="w-4 h-4 text-green-500" />
                    ) : (
                      <div className="w-4 h-4 border border-gray-500 rounded-full" />
                    )}
                    <span className={isCompleted ? 'text-green-400' : 'text-gray-300'}>
                      {objective}
                    </span>
                  </div>
                );
              })}
            </div>
          </Card>

          {/* Touch Controls for Mobile */}
          <Card className="p-4 bg-slate-900/80 backdrop-blur-md border-slate-700 lg:hidden">
            <h3 className="text-white font-bold mb-3">Touch Controls</h3>
            <div className="grid grid-cols-3 gap-2">
              <Button 
                size="sm" 
                onTouchStart={() => setControls(c => ({ ...c, rotateLeft: true }))}
                onTouchEnd={() => setControls(c => ({ ...c, rotateLeft: false }))}
                className="bg-slate-700"
              >
                <RotateCcw className="w-4 h-4" />
              </Button>
              <Button 
                size="sm"
                onTouchStart={() => setControls(c => ({ ...c, forward: true }))}
                onTouchEnd={() => setControls(c => ({ ...c, forward: false }))}
                className="bg-slate-700"
              >
                <ArrowUp className="w-4 h-4" />
              </Button>
              <Button 
                size="sm"
                onTouchStart={() => setControls(c => ({ ...c, rotateRight: true }))}
                onTouchEnd={() => setControls(c => ({ ...c, rotateRight: false }))}
                className="bg-slate-700"
              >
                <RotateCcw className="w-4 h-4 scale-x-[-1]" />
              </Button>
              <Button 
                size="sm"
                onTouchStart={() => setControls(c => ({ ...c, left: true }))}
                onTouchEnd={() => setControls(c => ({ ...c, left: false }))}
                className="bg-slate-700"
              >
                <ArrowLeft className="w-4 h-4" />
              </Button>
              <Button 
                size="sm"
                onTouchStart={() => setControls(c => ({ ...c, down: true }))}
                onTouchEnd={() => setControls(c => ({ ...c, down: false }))}
                className="bg-slate-700"
              >
                <ArrowDown className="w-4 h-4" />
              </Button>
              <Button 
                size="sm"
                onTouchStart={() => setControls(c => ({ ...c, right: true }))}
                onTouchEnd={() => setControls(c => ({ ...c, right: false }))}
                className="bg-slate-700"
              >
                <ArrowRight className="w-4 h-4" />
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  );
}