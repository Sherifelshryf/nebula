import { useEffect, useRef, useState, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { 
  ArrowLeft, 
  Target, 
  CheckCircle,
  Clock,
  Gauge,
  AlertTriangle,
  Droplets,
  PlayCircle,
  Trophy,
  Zap
} from 'lucide-react';

interface AstronautConfig {
  suitType: 'eva-white' | 'training-orange' | 'custom';
  weight: number;
  oxygenTank: 'small' | 'medium' | 'large';
  equipment: string[];
}

interface EnhancedNBLGameProps {
  astronautConfig: AstronautConfig;
  onComplete: (score: number) => void;
  onBack: () => void;
}

interface GameState {
  score: number;
  timeElapsed: number;
  isRunning: boolean;
  currentTask: number;
  tasksCompleted: number;
  totalTasks: number;
  buoyancyStatus: 'floating' | 'neutral' | 'sinking';
  oxygenLevel: number;
}

interface Task {
  id: number;
  name: string;
  description: string;
  x: number;
  y: number;
  completed: boolean;
  type: 'solar-panel' | 'cable-connect' | 'maintenance' | 'sample-collection';
  color: string;
  icon: string;
}

interface Astronaut {
  x: number;
  y: number;
  vx: number;
  vy: number;
  rotation: number;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  vx: number;
  vy: number;
  size: number;
  opacity: number;
  life: number;
  color: string;
}

const SUIT_PROPERTIES = {
  'eva-white': {
    name: 'EVA White',
    baseMass: 113,
    mobility: 0.7,
    color: '#f8fafc'
  },
  'training-orange': {
    name: 'Training Orange',
    baseMass: 95,
    mobility: 0.8,
    color: '#f97316'
  },
  'custom': {
    name: 'Custom Suit',
    baseMass: 85,
    mobility: 0.9,
    color: '#6366f1'
  }
};

const OXYGEN_MASS = {
  small: 15,
  medium: 25,
  large: 35
};

const MISSION_TASKS: Task[] = [
  {
    id: 1,
    name: 'Install Solar Panel',
    description: 'Attach the solar panel array to the ISS mockup structure',
    x: 150,
    y: 200,
    completed: false,
    type: 'solar-panel',
    color: '#3b82f6',
    icon: '⚡'
  },
  {
    id: 2,
    name: 'Connect Power Cable',
    description: 'Route and secure the power cable between modules',
    x: 650,
    y: 300,
    completed: false,
    type: 'cable-connect',
    color: '#f59e0b',
    icon: '🔌'
  },
  {
    id: 3,
    name: 'Handrail Inspection',
    description: 'Inspect and test handrail structural integrity',
    x: 400,
    y: 150,
    completed: false,
    type: 'maintenance',
    color: '#10b981',
    icon: '🔧'
  },
  {
    id: 4,
    name: 'Sample Collection',
    description: 'Collect experimental samples from external platform',
    x: 550,
    y: 450,
    completed: false,
    type: 'sample-collection',
    color: '#8b5cf6',
    icon: '🧪'
  }
];

export function EnhancedNBLGame({ astronautConfig, onComplete, onBack }: EnhancedNBLGameProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const keysPressed = useRef<Set<string>>(new Set());
  const lastTimeRef = useRef<number>(0);
  const touchStartRef = useRef<{ x: number; y: number } | null>(null);

  const suitProps = SUIT_PROPERTIES[astronautConfig.suitType];
  const totalMass = astronautConfig.weight + suitProps.baseMass + OXYGEN_MASS[astronautConfig.oxygenTank];

  const [gamePhase, setGamePhase] = useState<'briefing' | 'active' | 'completed'>('briefing');
  const [tasks, setTasks] = useState<Task[]>(MISSION_TASKS);
  const [particles, setParticles] = useState<Particle[]>([]);
  const particleIdRef = useRef(0);
  
  const [astronaut, setAstronaut] = useState<Astronaut>({
    x: 400,
    y: 300,
    vx: 0,
    vy: 0,
    rotation: 0
  });

  const [gameState, setGameState] = useState<GameState>({
    score: 0,
    timeElapsed: 0,
    isRunning: false,
    currentTask: 1,
    tasksCompleted: 0,
    totalTasks: MISSION_TASKS.length,
    buoyancyStatus: 'neutral',
    oxygenLevel: 100
  });

  // Calculate buoyancy effect based on mass
  const buoyancyForce = useCallback(() => {
    const waterDensity = 1000;
    const suitVolume = 0.2;
    const buoyantForce = waterDensity * 9.82 * suitVolume;
    const weight = totalMass * 9.82;
    return (buoyantForce - weight) * 0.002;
  }, [totalMass]);

  // Create bubble particles
  const createBubbles = useCallback((x: number, y: number, count: number = 3) => {
    const newParticles: Particle[] = [];
    for (let i = 0; i < count; i++) {
      newParticles.push({
        id: particleIdRef.current++,
        x: x + (Math.random() - 0.5) * 30,
        y: y + (Math.random() - 0.5) * 30,
        vx: (Math.random() - 0.5) * 0.5,
        vy: -0.5 - Math.random() * 0.5,
        size: 3 + Math.random() * 5,
        opacity: 0.6,
        life: 1,
        color: '#60a5fa'
      });
    }
    setParticles(prev => [...prev, ...newParticles]);
  }, []);

  // Game loop
  const gameLoop = useCallback((timestamp: number) => {
    if (!canvasRef.current || gamePhase !== 'active') return;

    const deltaTime = timestamp - lastTimeRef.current;
    lastTimeRef.current = timestamp;

    if (deltaTime > 100) {
      animationRef.current = requestAnimationFrame(gameLoop);
      return;
    }

    const dt = deltaTime / 16.67; // Normalize to 60fps
    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    const width = canvasRef.current.width;
    const height = canvasRef.current.height;

    // Clear canvas with gradient background (underwater effect)
    const gradient = ctx.createLinearGradient(0, 0, 0, height);
    gradient.addColorStop(0, '#0c4a6e');
    gradient.addColorStop(0.5, '#075985');
    gradient.addColorStop(1, '#0e7490');
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, width, height);

    // Draw depth grid
    ctx.strokeStyle = 'rgba(96, 165, 250, 0.1)';
    ctx.lineWidth = 1;
    for (let i = 0; i < height; i += 50) {
      ctx.beginPath();
      ctx.moveTo(0, i);
      ctx.lineTo(width, i);
      ctx.stroke();
    }
    for (let i = 0; i < width; i += 50) {
      ctx.beginPath();
      ctx.moveTo(i, 0);
      ctx.lineTo(i, height);
      ctx.stroke();
    }

    // Draw pool walls
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.4)';
    ctx.lineWidth = 3;
    ctx.strokeRect(20, 20, width - 40, height - 40);

    // Draw ISS structure elements
    drawISSStructure(ctx, width, height);

    // Update and draw particles
    updateParticles(ctx, dt);

    // Handle input and update astronaut
    updateAstronaut(dt, width, height);

    // Draw astronaut
    drawAstronaut(ctx);

    // Draw tasks
    drawTasks(ctx);

    // Check task completion
    checkTaskCompletion();

    // Update game state
    setGameState(prev => ({
      ...prev,
      timeElapsed: prev.timeElapsed + deltaTime / 1000,
      oxygenLevel: Math.max(0, prev.oxygenLevel - (deltaTime / 1000) * 0.8)
    }));

    // Create occasional bubbles when moving
    if (Math.random() < 0.1 && (Math.abs(astronaut.vx) > 0.1 || Math.abs(astronaut.vy) > 0.1)) {
      createBubbles(astronaut.x, astronaut.y, 2);
    }

    animationRef.current = requestAnimationFrame(gameLoop);
  }, [gamePhase, astronaut, tasks, particles, gameState, createBubbles]);

  const drawISSStructure = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
    // Main ISS module (cylinder representation in 2D)
    ctx.fillStyle = 'rgba(156, 163, 175, 0.3)';
    ctx.fillRect(width / 2 - 100, height / 2 - 30, 200, 60);
    ctx.strokeStyle = 'rgba(209, 213, 219, 0.5)';
    ctx.lineWidth = 2;
    ctx.strokeRect(width / 2 - 100, height / 2 - 30, 200, 60);

    // Solar panels
    const drawSolarPanel = (x: number, y: number) => {
      ctx.fillStyle = 'rgba(26, 26, 46, 0.4)';
      ctx.fillRect(x, y, 80, 120);
      ctx.strokeStyle = 'rgba(59, 130, 246, 0.6)';
      ctx.lineWidth = 1;
      for (let i = 0; i < 4; i++) {
        for (let j = 0; j < 6; j++) {
          ctx.strokeRect(x + i * 20, y + j * 20, 20, 20);
        }
      }
    };

    drawSolarPanel(100, 150);
    drawSolarPanel(width - 180, 280);

    // Truss structures
    ctx.strokeStyle = 'rgba(148, 163, 184, 0.4)';
    ctx.lineWidth = 4;
    ctx.beginPath();
    ctx.moveTo(width / 2 - 150, height / 2);
    ctx.lineTo(width / 2 + 150, height / 2);
    ctx.stroke();

    // Handrails
    ctx.strokeStyle = 'rgba(251, 191, 36, 0.4)';
    ctx.lineWidth = 3;
    for (let i = 0; i < 6; i++) {
      const x = width / 2 - 120 + i * 50;
      const y = height / 2 - 60;
      ctx.beginPath();
      ctx.arc(x, y, 8, 0, Math.PI * 2);
      ctx.stroke();
    }

    // Equipment platforms
    ctx.fillStyle = 'rgba(100, 116, 139, 0.3)';
    ctx.fillRect(550, 430, 80, 15);
    ctx.fillRect(150, 180, 80, 15);
  };

  const updateParticles = (ctx: CanvasRenderingContext2D, dt: number) => {
    setParticles(prev => {
      return prev
        .map(p => ({
          ...p,
          x: p.x + p.vx * dt,
          y: p.y + p.vy * dt,
          life: p.life - 0.01 * dt,
          opacity: p.opacity * 0.99
        }))
        .filter(p => p.life > 0 && p.y > -20);
    });

    particles.forEach(particle => {
      ctx.save();
      ctx.globalAlpha = particle.opacity;
      ctx.fillStyle = particle.color;
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
      
      // Bubble shine
      ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
      ctx.beginPath();
      ctx.arc(particle.x - particle.size * 0.3, particle.y - particle.size * 0.3, particle.size * 0.3, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    });
  };

  const updateAstronaut = (dt: number, width: number, height: number) => {
    setAstronaut(prev => {
      let { x, y, vx, vy, rotation } = prev;

      // Apply input forces
      const force = 0.3 * suitProps.mobility;
      
      if (keysPressed.current.has('KeyW') || keysPressed.current.has('ArrowUp')) {
        vy -= force;
      }
      if (keysPressed.current.has('KeyS') || keysPressed.current.has('ArrowDown')) {
        vy += force;
      }
      if (keysPressed.current.has('KeyA') || keysPressed.current.has('ArrowLeft')) {
        vx -= force;
      }
      if (keysPressed.current.has('KeyD') || keysPressed.current.has('ArrowRight')) {
        vx += force;
      }
      if (keysPressed.current.has('Space')) {
        vy -= force * 1.5;
      }
      if (keysPressed.current.has('ShiftLeft')) {
        vy += force * 1.5;
      }

      // Apply buoyancy
      const buoyancy = buoyancyForce();
      vy += buoyancy * dt;

      // Update buoyancy status
      let status: 'floating' | 'neutral' | 'sinking' = 'neutral';
      if (buoyancy > 0.05) status = 'floating';
      else if (buoyancy < -0.05) status = 'sinking';
      
      if (gameState.buoyancyStatus !== status) {
        setGameState(gs => ({ ...gs, buoyancyStatus: status }));
      }

      // Apply drag
      vx *= 0.95;
      vy *= 0.95;

      // Update position
      x += vx * dt;
      y += vy * dt;

      // Boundaries
      const margin = 40;
      if (x < margin) { x = margin; vx = 0; }
      if (x > width - margin) { x = width - margin; vx = 0; }
      if (y < margin) { y = margin; vy = 0; }
      if (y > height - margin) { y = height - margin; vy = 0; }

      // Update rotation based on velocity
      if (Math.abs(vx) > 0.1 || Math.abs(vy) > 0.1) {
        rotation = Math.atan2(vy, vx);
      }

      return { x, y, vx, vy, rotation };
    });
  };

  const drawAstronaut = (ctx: CanvasRenderingContext2D) => {
    ctx.save();
    ctx.translate(astronaut.x, astronaut.y);

    // Shadow/glow effect
    ctx.shadowColor = suitProps.color;
    ctx.shadowBlur = 15;

    // Main body
    ctx.fillStyle = suitProps.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, 25, 35, 0, 0, Math.PI * 2);
    ctx.fill();

    // Helmet
    ctx.fillStyle = 'rgba(224, 224, 224, 0.9)';
    ctx.beginPath();
    ctx.arc(0, -25, 18, 0, Math.PI * 2);
    ctx.fill();

    // Helmet visor
    ctx.fillStyle = 'rgba(59, 130, 246, 0.4)';
    ctx.beginPath();
    ctx.arc(0, -25, 13, 0, Math.PI * 2);
    ctx.fill();

    // Visor reflection
    ctx.fillStyle = 'rgba(255, 255, 255, 0.6)';
    ctx.beginPath();
    ctx.arc(-4, -28, 5, 0, Math.PI * 2);
    ctx.fill();

    // PLSS Backpack
    ctx.fillStyle = '#333333';
    ctx.fillRect(-15, -5, 30, 25);
    
    // Backpack details
    ctx.fillStyle = '#555555';
    ctx.fillRect(-12, -2, 8, 8);
    ctx.fillRect(4, -2, 8, 8);

    // Arms
    ctx.strokeStyle = suitProps.color;
    ctx.lineWidth = 8;
    ctx.lineCap = 'round';
    
    ctx.beginPath();
    ctx.moveTo(-18, -5);
    ctx.lineTo(-28, 5);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(18, -5);
    ctx.lineTo(28, 5);
    ctx.stroke();

    // Legs
    ctx.beginPath();
    ctx.moveTo(-8, 25);
    ctx.lineTo(-12, 42);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(8, 25);
    ctx.lineTo(12, 42);
    ctx.stroke();

    // Suit lights
    ctx.fillStyle = '#fbbf24';
    ctx.beginPath();
    ctx.arc(-15, 0, 3, 0, Math.PI * 2);
    ctx.fill();
    ctx.beginPath();
    ctx.arc(15, 0, 3, 0, Math.PI * 2);
    ctx.fill();

    ctx.restore();
  };

  const drawTasks = (ctx: CanvasRenderingContext2D) => {
    tasks.forEach((task, index) => {
      const distance = Math.hypot(astronaut.x - task.x, astronaut.y - task.y);
      const isNear = distance < 60;
      const pulse = Math.sin(Date.now() / 500) * 0.2 + 0.8;

      ctx.save();

      if (!task.completed) {
        // Task ring (pulsing)
        ctx.strokeStyle = task.color;
        ctx.lineWidth = 3;
        ctx.globalAlpha = pulse * 0.6;
        ctx.beginPath();
        ctx.arc(task.x, task.y, 40 * pulse, 0, Math.PI * 2);
        ctx.stroke();

        // Inner glow
        ctx.fillStyle = task.color;
        ctx.globalAlpha = pulse * 0.3;
        ctx.beginPath();
        ctx.arc(task.x, task.y, 30, 0, Math.PI * 2);
        ctx.fill();

        // Task icon background
        ctx.globalAlpha = 1;
        ctx.fillStyle = task.color;
        ctx.beginPath();
        ctx.arc(task.x, task.y, 20, 0, Math.PI * 2);
        ctx.fill();

        // Task icon
        ctx.font = '24px Arial';
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillStyle = '#ffffff';
        ctx.fillText(task.icon, task.x, task.y);

        // Distance indicator when near
        if (isNear) {
          ctx.font = '14px Arial';
          ctx.fillStyle = '#ffffff';
          ctx.strokeStyle = '#000000';
          ctx.lineWidth = 3;
          ctx.strokeText('Press E to complete', task.x, task.y - 55);
          ctx.fillText('Press E to complete', task.x, task.y - 55);
        }
      } else {
        // Completed task
        ctx.fillStyle = 'rgba(16, 185, 129, 0.3)';
        ctx.beginPath();
        ctx.arc(task.x, task.y, 25, 0, Math.PI * 2);
        ctx.fill();

        // Checkmark
        ctx.strokeStyle = '#10b981';
        ctx.lineWidth = 4;
        ctx.lineCap = 'round';
        ctx.beginPath();
        ctx.moveTo(task.x - 10, task.y);
        ctx.lineTo(task.x - 3, task.y + 8);
        ctx.lineTo(task.x + 10, task.y - 8);
        ctx.stroke();
      }

      ctx.restore();
    });
  };

  const checkTaskCompletion = () => {
    if (keysPressed.current.has('KeyE')) {
      tasks.forEach((task, index) => {
        if (!task.completed) {
          const distance = Math.hypot(astronaut.x - task.x, astronaut.y - task.y);
          if (distance < 60) {
            setTasks(prev => {
              const updated = [...prev];
              updated[index] = { ...updated[index], completed: true };
              return updated;
            });

            setGameState(prev => ({
              ...prev,
              score: prev.score + 250,
              tasksCompleted: prev.tasksCompleted + 1,
              currentTask: Math.min(prev.currentTask + 1, prev.totalTasks)
            }));

            createBubbles(task.x, task.y, 10);

            // Check for completion
            const allCompleted = tasks.every((t, i) => i === index || t.completed);
            if (allCompleted) {
              setTimeout(() => {
                setGamePhase('completed');
                const timeBonus = Math.max(0, 1000 - gameState.timeElapsed * 2);
                const finalScore = gameState.score + 250 + timeBonus;
                setTimeout(() => onComplete(finalScore), 2000);
              }, 500);
            }
          }
        }
      });
    }
  };

  // Keyboard handlers
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysPressed.current.add(e.code);
    };

    const handleKeyUp = (e: KeyboardEvent) => {
      keysPressed.current.delete(e.code);
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Touch handlers for mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    const touch = e.touches[0];
    const rect = canvasRef.current?.getBoundingClientRect();
    if (rect) {
      touchStartRef.current = {
        x: touch.clientX - rect.left,
        y: touch.clientY - rect.top
      };
    }
  };

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!touchStartRef.current || !canvasRef.current) return;
    
    const touch = e.touches[0];
    const rect = canvasRef.current.getBoundingClientRect();
    const x = touch.clientX - rect.left;
    const y = touch.clientY - rect.top;

    const dx = x - touchStartRef.current.x;
    const dy = y - touchStartRef.current.y;

    // Simulate keys based on touch direction
    keysPressed.current.clear();
    if (Math.abs(dx) > 10) {
      keysPressed.current.add(dx > 0 ? 'KeyD' : 'KeyA');
    }
    if (Math.abs(dy) > 10) {
      keysPressed.current.add(dy > 0 ? 'KeyS' : 'KeyW');
    }
  };

  const handleTouchEnd = () => {
    touchStartRef.current = null;
    keysPressed.current.clear();
  };

  // Start game loop
  useEffect(() => {
    if (gamePhase === 'active') {
      lastTimeRef.current = performance.now();
      animationRef.current = requestAnimationFrame(gameLoop);
    }

    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [gamePhase, gameLoop]);

  // Resize canvas
  useEffect(() => {
    const updateCanvasSize = () => {
      if (canvasRef.current) {
        const container = canvasRef.current.parentElement;
        if (container) {
          canvasRef.current.width = container.clientWidth;
          canvasRef.current.height = container.clientHeight;
        }
      }
    };

    updateCanvasSize();
    window.addEventListener('resize', updateCanvasSize);
    return () => window.removeEventListener('resize', updateCanvasSize);
  }, []);

  return (
    <div className="min-h-screen p-4">
      {/* Mission Briefing */}
      <AnimatePresence>
        {gamePhase === 'briefing' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <Card className="p-8 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-md border-blue-400/30 max-w-3xl w-full">
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0.8, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ delay: 0.2 }}
                >
                  <h2 className="text-4xl font-bold text-white mb-2">🚀 Mission Briefing</h2>
                  <p className="text-blue-300 mb-6">
                    NBL Training Simulation - 2D Mode
                  </p>
                </motion.div>

                <motion.p
                  className="text-gray-300 mb-8 text-lg"
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 0.4 }}
                >
                  Welcome to your NBL training simulation. Navigate the underwater environment
                  and complete all EVA tasks while managing your buoyancy and oxygen levels.
                </motion.p>

                <div className="grid md:grid-cols-2 gap-6 mb-8">
                  <motion.div
                    initial={{ x: -20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    <h3 className="text-white font-bold mb-3 flex items-center justify-center gap-2">
                      <Target className="w-5 h-5" />
                      Mission Objectives
                    </h3>
                    <div className="space-y-2">
                      {MISSION_TASKS.map((task, index) => (
                        <motion.div
                          key={task.id}
                          className="flex items-center gap-3 text-sm p-2 rounded bg-white/5"
                          initial={{ x: -20, opacity: 0 }}
                          animate={{ x: 0, opacity: 1 }}
                          transition={{ delay: 0.7 + index * 0.1 }}
                        >
                          <span className="text-2xl">{task.icon}</span>
                          <span className="text-gray-300">{task.name}</span>
                        </motion.div>
                      ))}
                    </div>
                  </motion.div>

                  <motion.div
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: 0.6 }}
                  >
                    <h3 className="text-white font-bold mb-3">Your Configuration</h3>
                    <div className="space-y-3 text-sm">
                      <div className="flex justify-between items-center p-2 rounded bg-white/5">
                        <span className="text-gray-300">Suit Type:</span>
                        <Badge className="bg-blue-500/20 text-blue-300">{suitProps.name}</Badge>
                      </div>
                      <div className="flex justify-between items-center p-2 rounded bg-white/5">
                        <span className="text-gray-300">Total Mass:</span>
                        <Badge className="bg-purple-500/20 text-purple-300">{totalMass} kg</Badge>
                      </div>
                      <div className="flex justify-between items-center p-2 rounded bg-white/5">
                        <span className="text-gray-300">Oxygen Tank:</span>
                        <Badge className="bg-green-500/20 text-green-300">{astronautConfig.oxygenTank}</Badge>
                      </div>
                      <div className="flex justify-between items-center p-2 rounded bg-white/5">
                        <span className="text-gray-300">Mobility:</span>
                        <div className="flex gap-1">
                          {Array.from({ length: 10 }).map((_, i) => (
                            <div
                              key={i}
                              className={`w-2 h-2 rounded-full ${i < suitProps.mobility * 10 ? 'bg-green-400' : 'bg-gray-600'
                                }`}
                            />
                          ))}
                        </div>
                      </div>
                    </div>

                    <div className="mt-6 p-4 rounded bg-blue-500/10 border border-blue-400/20">
                      <h4 className="text-white font-bold mb-2 flex items-center gap-2">
                        <Zap className="w-4 h-4 text-yellow-400" />
                        Controls
                      </h4>
                      <div className="text-xs text-gray-300 space-y-1">
                        <p>• WASD / Arrow Keys - Move</p>
                        <p>• Space - Ascend</p>
                        <p>• Shift - Descend</p>
                        <p>• E - Complete Task (when near)</p>
                        <p>• Touch/Drag - Mobile Controls</p>
                      </div>
                    </div>
                  </motion.div>
                </div>

                <motion.div
                  initial={{ y: 20, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  transition={{ delay: 1.1 }}
                >
                  <Button
                    onClick={() => {
                      setGamePhase('active');
                      setGameState(prev => ({ ...prev, isRunning: true }));
                    }}
                    className="bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white px-8 py-3"
                  >
                    <PlayCircle className="w-5 h-5 mr-2" />
                    Begin Training Mission
                  </Button>
                </motion.div>
              </div>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Mission Complete */}
      <AnimatePresence>
        {gamePhase === 'completed' && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4"
          >
            <Card className="p-8 bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-md border-green-400/30 max-w-md w-full text-center">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ type: 'spring', duration: 0.6 }}
              >
                <Trophy className="w-20 h-20 text-yellow-400 mx-auto mb-4" />
              </motion.div>
              
              <h2 className="text-3xl font-bold text-white mb-2">Mission Complete!</h2>
              <p className="text-gray-300 mb-6">Outstanding work, astronaut!</p>

              <div className="space-y-3 mb-6">
                <div className="flex justify-between items-center p-3 rounded bg-white/5">
                  <span className="text-gray-300">Final Score:</span>
                  <Badge className="bg-yellow-500/20 text-yellow-300 text-lg">{gameState.score}</Badge>
                </div>
                <div className="flex justify-between items-center p-3 rounded bg-white/5">
                  <span className="text-gray-300">Time:</span>
                  <Badge className="bg-blue-500/20 text-blue-300">{Math.floor(gameState.timeElapsed)}s</Badge>
                </div>
                <div className="flex justify-between items-center p-3 rounded bg-white/5">
                  <span className="text-gray-300">Tasks Completed:</span>
                  <Badge className="bg-green-500/20 text-green-300">{gameState.tasksCompleted}/{gameState.totalTasks}</Badge>
                </div>
              </div>

              <Button
                onClick={onBack}
                className="w-full bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
              >
                Return to Menu
              </Button>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Game Header */}
      {gamePhase === 'active' && (
        <motion.div
          className="flex justify-between items-center mb-4"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Button
            onClick={onBack}
            variant="outline"
            className="border-white/30 text-black hover:bg-white/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Exit
          </Button>

          <div className="text-center">
            <h1 className="text-xl font-bold text-white">NBL Training Mission</h1>
            <p className="text-gray-300 text-sm">Task {gameState.currentTask} of {gameState.totalTasks}</p>
          </div>

          <div className="w-20" />
        </motion.div>
      )}

      {/* Game Area */}
      {gamePhase === 'active' && (
        <div className="grid lg:grid-cols-4 gap-4 max-w-7xl mx-auto">
          {/* Canvas */}
          <div className="lg:col-span-3">
            <Card className="p-0 bg-slate-900/80 backdrop-blur-md border-slate-700 overflow-hidden">
              <canvas
                ref={canvasRef}
                className="w-full h-[600px] cursor-crosshair"
                onTouchStart={handleTouchStart}
                onTouchMove={handleTouchMove}
                onTouchEnd={handleTouchEnd}
              />
            </Card>
          </div>

          {/* Status Panel */}
          <div className="lg:col-span-1 space-y-4">
            {/* Stats */}
            <Card className="p-4 bg-white/10 backdrop-blur-md border-white/20">
              <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                <Gauge className="w-4 h-4" />
                Status
              </h3>

              <div className="space-y-4">
                {/* Score */}
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-300">Score</span>
                    <span className="text-yellow-400 font-bold">{gameState.score}</span>
                  </div>
                </div>

                {/* Time */}
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-300 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      Time
                    </span>
                    <span className="text-blue-400">{Math.floor(gameState.timeElapsed)}s</span>
                  </div>
                </div>

                {/* Oxygen */}
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-300 flex items-center gap-1">
                      <Droplets className="w-3 h-3" />
                      Oxygen
                    </span>
                    <span className={gameState.oxygenLevel < 30 ? 'text-red-400' : 'text-green-400'}>
                      {Math.floor(gameState.oxygenLevel)}%
                    </span>
                  </div>
                  <Progress value={gameState.oxygenLevel} className="h-2" />
                </div>

                {/* Buoyancy */}
                <div>
                  <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-300">Buoyancy</span>
                    <Badge className={
                      gameState.buoyancyStatus === 'floating' ? 'bg-yellow-500/20 text-yellow-300' :
                        gameState.buoyancyStatus === 'sinking' ? 'bg-red-500/20 text-red-300' :
                          'bg-green-500/20 text-green-300'
                    }>
                      {gameState.buoyancyStatus}
                    </Badge>
                  </div>
                </div>

                {/* Tasks Progress */}
                <div>
                  <div className="flex justify-between text-sm mb-1">
                    <span className="text-gray-300">Progress</span>
                    <span className="text-purple-400">{gameState.tasksCompleted}/{gameState.totalTasks}</span>
                  </div>
                  <Progress value={(gameState.tasksCompleted / gameState.totalTasks) * 100} className="h-2" />
                </div>
              </div>
            </Card>

            {/* Task List */}
            <Card className="p-4 bg-white/10 backdrop-blur-md border-white/20">
              <h3 className="text-white font-bold mb-3 flex items-center gap-2">
                <Target className="w-4 h-4" />
                Tasks
              </h3>

              <div className="space-y-2">
                {tasks.map((task, index) => (
                  <motion.div
                    key={task.id}
                    className={`p-3 rounded-lg border ${task.completed
                        ? 'bg-green-500/10 border-green-500/30'
                        : 'bg-white/5 border-white/10'
                      }`}
                    initial={{ x: 20, opacity: 0 }}
                    animate={{ x: 0, opacity: 1 }}
                    transition={{ delay: index * 0.1 }}
                  >
                    <div className="flex items-start gap-3">
                      <span className="text-2xl">{task.icon}</span>
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center gap-2 mb-1">
                          <h4 className="text-white text-sm font-bold truncate">{task.name}</h4>
                          {task.completed && <CheckCircle className="w-4 h-4 text-green-400 flex-shrink-0" />}
                        </div>
                        <p className="text-gray-400 text-xs">{task.description}</p>
                      </div>
                    </div>
                  </motion.div>
                ))}
              </div>
            </Card>

            {/* Warning */}
            {gameState.oxygenLevel < 30 && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                className="p-3 rounded-lg bg-red-500/20 border border-red-500/30 flex items-center gap-2"
              >
                <AlertTriangle className="w-4 h-4 text-red-400" />
                <span className="text-red-300 text-sm">Low Oxygen!</span>
              </motion.div>
            )}
          </div>
        </div>
      )}
    </div>
  );
}
