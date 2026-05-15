import { useState, useEffect, useRef, useCallback } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { Slider } from './ui/slider';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { 
  ArrowLeft, 
  Settings, 
  User,
  Weight,
  Package,
  Info,
  Play,
  RotateCcw,
  Gauge,
  Target,
  CheckCircle,
  Clock,
  AlertTriangle,
  Droplets,
  Trophy,
  Zap,
  Eye,
  Volume2,
  VolumeX,
  Pause,
  RotateCw,
  Maximize,
  RefreshCw
} from 'lucide-react';

interface NASANBLSimulatorProps {
  onBack: () => void;
  onComplete: (score: number) => void;
}

interface AstronautConfig {
  suitType: 'eva-white' | 'training-orange' | 'custom';
  weight: number;
  oxygenTank: 'small' | 'medium' | 'large';
  equipment: string[];
}

interface PhysicsState {
  position: { x: number; y: number; z: number };
  velocity: { x: number; y: number; z: number };
  rotation: { x: number; y: number; z: number };
  angularVelocity: { x: number; y: number; z: number };
  buoyancyForce: number;
  dragForce: number;
  mass: number;
  isNeutral: boolean;
}

interface Particle {
  id: number;
  x: number;
  y: number;
  z: number;
  vx: number;
  vy: number;
  vz: number;
  size: number;
  opacity: number;
  life: number;
  maxLife: number;
  type: 'bubble' | 'current' | 'debris' | 'light';
  color: string;
}

interface Task {
  id: number;
  name: string;
  description: string;
  position: { x: number; y: number; z: number };
  completed: boolean;
  type: 'install' | 'inspect' | 'collect' | 'repair' | 'calibrate';
  difficulty: number;
  requiredPrecision: number;
  color: string;
  icon: string;
  isActive: boolean;
}

interface GameStats {
  score: number;
  timeElapsed: number;
  tasksCompleted: number;
  totalTasks: number;
  oxygenUsed: number;
  efficiency: number;
  buoyancyControl: number;
  movementPrecision: number;
}

const SUIT_CONFIGS = {
  'eva-white': {
    name: 'EVA White Suit',
    description: 'Standard Extravehicular Activity suit for spacewalks',
    baseMass: 113,
    volume: 0.185,
    color: '#f8fafc',
    mobility: 0.7,
    protection: 0.95,
    buoyancyAdjustment: 0,
    dragCoefficient: 0.8,
    features: ['PLSS Life Support', 'SAFER Backpack', 'Thermal Protection', 'EMU System']
  },
  'training-orange': {
    name: 'Training Orange Suit',
    description: 'High-visibility training suit for pool operations',
    baseMass: 95,
    volume: 0.175,
    color: '#f97316',
    mobility: 0.85,
    protection: 0.8,
    buoyancyAdjustment: 5,
    dragCoefficient: 0.7,
    features: ['Enhanced Visibility', 'Training Sensors', 'Lightweight Design', 'Quick-Release']
  },
  'custom': {
    name: 'Advanced Training Suit',
    description: 'Next-generation training suit with enhanced mobility',
    baseMass: 85,
    volume: 0.165,
    color: '#6366f1',
    mobility: 0.95,
    protection: 0.9,
    buoyancyAdjustment: 10,
    dragCoefficient: 0.6,
    features: ['Modular Components', 'Smart Buoyancy Control', 'Enhanced Mobility', 'Real-time Feedback']
  }
};

const OXYGEN_TANKS = {
  small: { mass: 15, capacity: 4, consumption: 1.2, name: 'Small Tank (4h)' },
  medium: { mass: 25, capacity: 6, consumption: 1.0, name: 'Medium Tank (6h)' },
  large: { mass: 35, capacity: 8, consumption: 0.8, name: 'Large Tank (8h)' }
};

const EQUIPMENT_OPTIONS = [
  { id: 'tools', name: 'EVA Tools Kit', mass: 8, buoyancy: -2, description: 'Essential tools for EVA tasks' },
  { id: 'camera', name: 'HD Camera System', mass: 3, buoyancy: -1, description: 'High-definition recording equipment' },
  { id: 'tether', name: 'Safety Tether', mass: 2, buoyancy: 0, description: 'Emergency safety line' },
  { id: 'lights', name: 'LED Light Array', mass: 1.5, buoyancy: 0, description: 'High-intensity work lights' },
  { id: 'sample-kit', name: 'Sample Collection Kit', mass: 4, buoyancy: -1.5, description: 'Scientific sample containers' },
  { id: 'repair-kit', name: 'Emergency Repair Kit', mass: 6, buoyancy: -2.5, description: 'Tools for emergency repairs' }
];

const MISSION_TASKS: Task[] = [
  {
    id: 1,
    name: 'Solar Panel Installation',
    description: 'Install and secure the new solar panel array to the ISS structure',
    position: { x: 200, y: 150, z: 50 },
    completed: false,
    type: 'install',
    difficulty: 3,
    requiredPrecision: 0.8,
    color: '#3b82f6',
    icon: '⚡',
    isActive: false
  },
  {
    id: 2,
    name: 'Power Cable Routing',
    description: 'Route and connect power cables between ISS modules',
    position: { x: 600, y: 200, z: 30 },
    completed: false,
    type: 'install',
    difficulty: 4,
    requiredPrecision: 0.9,
    color: '#f59e0b',
    icon: '🔌',
    isActive: false
  },
  {
    id: 3,
    name: 'Handrail Inspection',
    description: 'Perform detailed structural inspection of external handrails',
    position: { x: 400, y: 300, z: 40 },
    completed: false,
    type: 'inspect',
    difficulty: 2,
    requiredPrecision: 0.7,
    color: '#10b981',
    icon: '🔍',
    isActive: false
  },
  {
    id: 4,
    name: 'Scientific Sample Collection',
    description: 'Collect material samples from external experiment platform',
    position: { x: 500, y: 400, z: 60 },
    completed: false,
    type: 'collect',
    difficulty: 3,
    requiredPrecision: 0.85,
    color: '#8b5cf6',
    icon: '🧪',
    isActive: false
  },
  {
    id: 5,
    name: 'Antenna Calibration',
    description: 'Calibrate and align the high-gain communication antenna',
    position: { x: 350, y: 100, z: 80 },
    completed: false,
    type: 'calibrate',
    difficulty: 5,
    requiredPrecision: 0.95,
    color: '#ef4444',
    icon: '📡',
    isActive: false
  },
  {
    id: 6,
    name: 'Emergency Repair',
    description: 'Repair damaged thermal protection blanket',
    position: { x: 150, y: 350, z: 20 },
    completed: false,
    type: 'repair',
    difficulty: 4,
    requiredPrecision: 0.8,
    color: '#f97316',
    icon: '🛠️',
    isActive: false
  }
];

const PHYSICS_CONSTANTS = {
  WATER_DENSITY: 1000, // kg/m³
  GRAVITY: 9.81, // m/s²
  DRAG_COEFFICIENT: 0.47,
  BUOYANCY_FORCE_MULTIPLIER: 100,
  MOVEMENT_DAMPING: 0.95,
  ROTATION_DAMPING: 0.92,
  PRECISION_THRESHOLD: 20, // pixels
  NEUTRAL_BUOYANCY_RANGE: 2 // Newton force range for neutral buoyancy
};

export function NASANBLSimulator({ onBack, onComplete }: NASANBLSimulatorProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const lastTimeRef = useRef<number>(0);
  const keysRef = useRef<Set<string>>(new Set());
  
  const [phase, setPhase] = useState<'menu' | 'customize' | 'about' | 'simulation' | 'results'>('menu');
  const [isInitialized, setIsInitialized] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(true);
  const [showPhysicsDebug, setShowPhysicsDebug] = useState(false);
  
  const [astronautConfig, setAstronautConfig] = useState<AstronautConfig>({
    suitType: 'eva-white',
    weight: 75,
    oxygenTank: 'medium',
    equipment: []
  });

  const [physicsState, setPhysicsState] = useState<PhysicsState>({
    position: { x: 400, y: 300, z: 0 },
    velocity: { x: 0, y: 0, z: 0 },
    rotation: { x: 0, y: 0, z: 0 },
    angularVelocity: { x: 0, y: 0, z: 0 },
    buoyancyForce: 0,
    dragForce: 0,
    mass: 0,
    isNeutral: false
  });

  const [gameStats, setGameStats] = useState<GameStats>({
    score: 0,
    timeElapsed: 0,
    tasksCompleted: 0,
    totalTasks: MISSION_TASKS.length,
    oxygenUsed: 0,
    efficiency: 100,
    buoyancyControl: 100,
    movementPrecision: 100
  });

  const [tasks, setTasks] = useState<Task[]>(MISSION_TASKS.map(task => ({ ...task })));
  const [particles, setParticles] = useState<Particle[]>([]);
  const [activeTask, setActiveTask] = useState<number | null>(null);
  const [currentTarget, setCurrentTarget] = useState<{ x: number; y: number } | null>(null);

  // Calculate physics properties
  const calculatePhysicsProperties = useCallback(() => {
    const suitConfig = SUIT_CONFIGS[astronautConfig.suitType];
    const tankMass = OXYGEN_TANKS[astronautConfig.oxygenTank].mass;
    const equipmentMass = astronautConfig.equipment.reduce((total, equipId) => {
      const equip = EQUIPMENT_OPTIONS.find(e => e.id === equipId);
      return total + (equip?.mass || 0);
    }, 0);
    const equipmentBuoyancy = astronautConfig.equipment.reduce((total, equipId) => {
      const equip = EQUIPMENT_OPTIONS.find(e => e.id === equipId);
      return total + (equip?.buoyancy || 0);
    }, 0);

    const totalMass = astronautConfig.weight + suitConfig.baseMass + tankMass + equipmentMass;
    const totalVolume = suitConfig.volume + (equipmentMass * 0.001); // Approximate volume
    const buoyantForce = PHYSICS_CONSTANTS.WATER_DENSITY * totalVolume * PHYSICS_CONSTANTS.GRAVITY;
    const weight = totalMass * PHYSICS_CONSTANTS.GRAVITY;
    const netBuoyancy = buoyantForce - weight + suitConfig.buoyancyAdjustment + equipmentBuoyancy;

    return {
      mass: totalMass,
      buoyancy: netBuoyancy,
      drag: suitConfig.dragCoefficient,
      mobility: suitConfig.mobility,
      isNeutral: Math.abs(netBuoyancy) < PHYSICS_CONSTANTS.NEUTRAL_BUOYANCY_RANGE
    };
  }, [astronautConfig]);

  // Initialize physics state
  useEffect(() => {
    const props = calculatePhysicsProperties();
    setPhysicsState(prev => ({
      ...prev,
      mass: props.mass,
      buoyancyForce: props.buoyancy,
      dragForce: props.drag,
      isNeutral: props.isNeutral
    }));
  }, [calculatePhysicsProperties]);

  // Particle system
  const createParticle = useCallback((type: Particle['type'], x: number, y: number) => {
    const particle: Particle = {
      id: Math.random(),
      x,
      y,
      z: Math.random() * 100,
      vx: (Math.random() - 0.5) * 2,
      vy: type === 'bubble' ? -Math.random() * 3 - 1 : (Math.random() - 0.5) * 2,
      vz: (Math.random() - 0.5) * 1,
      size: type === 'bubble' ? Math.random() * 8 + 2 : Math.random() * 4 + 1,
      opacity: type === 'bubble' ? 0.7 : 0.5,
      life: 0,
      maxLife: type === 'bubble' ? 100 : 60,
      type,
      color: type === 'bubble' ? '#87ceeb' : type === 'current' ? '#4682b4' : type === 'light' ? '#ffff99' : '#666666'
    };
    return particle;
  }, []);

  // Update particles
  const updateParticles = useCallback(() => {
    setParticles(prev => {
      const updated = prev.map(particle => {
        const newParticle = { ...particle };
        newParticle.x += newParticle.vx;
        newParticle.y += newParticle.vy;
        newParticle.z += newParticle.vz;
        newParticle.life += 1;
        newParticle.opacity = 1 - (newParticle.life / newParticle.maxLife);
        
        // Apply physics based on type
        if (newParticle.type === 'bubble') {
          newParticle.vy -= 0.1; // Rise faster
          newParticle.vx *= 0.99; // Slight horizontal damping
        } else if (newParticle.type === 'current') {
          newParticle.vx *= 0.98;
          newParticle.vy *= 0.98;
        }
        
        return newParticle;
      }).filter(particle => particle.life < particle.maxLife && particle.y > -50);
      
      return updated;
    });
  }, []);

  // Generate ambient particles
  useEffect(() => {
    if (phase !== 'simulation') return;
    
    const interval = setInterval(() => {
      if (Math.random() < 0.3) {
        const x = Math.random() * 800;
        const y = Math.random() * 600;
        setParticles(prev => [...prev, createParticle('bubble', x, y)]);
      }
      if (Math.random() < 0.2) {
        const x = Math.random() * 800;
        const y = Math.random() * 600;
        setParticles(prev => [...prev, createParticle('current', x, y)]);
      }
    }, 200);
    
    return () => clearInterval(interval);
  }, [phase, createParticle]);

  // Keyboard controls
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      keysRef.current.add(e.key.toLowerCase());
    };
    
    const handleKeyUp = (e: KeyboardEvent) => {
      keysRef.current.delete(e.key.toLowerCase());
    };
    
    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);
    
    return () => {
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, []);

  // Main game loop
  const gameLoop = useCallback((currentTime: number) => {
    if (isPaused) return;
    
    const deltaTime = currentTime - lastTimeRef.current;
    lastTimeRef.current = currentTime;
    
    if (deltaTime > 16) { // Limit to ~60fps
      // Update physics
      setPhysicsState(prev => {
        const newState = { ...prev };
        const suitConfig = SUIT_CONFIGS[astronautConfig.suitType];
        
        // Handle input forces
        let forceX = 0;
        let forceY = 0;
        const moveForce = 50 * suitConfig.mobility;
        
        if (keysRef.current.has('arrowleft') || keysRef.current.has('a')) forceX -= moveForce;
        if (keysRef.current.has('arrowright') || keysRef.current.has('d')) forceX += moveForce;
        if (keysRef.current.has('arrowup') || keysRef.current.has('w')) forceY -= moveForce;
        if (keysRef.current.has('arrowdown') || keysRef.current.has('s')) forceY += moveForce;
        
        // Apply buoyancy force
        forceY += prev.buoyancyForce * PHYSICS_CONSTANTS.BUOYANCY_FORCE_MULTIPLIER;
        
        // Calculate drag
        const speed = Math.sqrt(prev.velocity.x ** 2 + prev.velocity.y ** 2);
        const dragMagnitude = 0.5 * PHYSICS_CONSTANTS.WATER_DENSITY * speed ** 2 * prev.dragForce;
        const dragX = prev.velocity.x > 0 ? -dragMagnitude : dragMagnitude;
        const dragY = prev.velocity.y > 0 ? -dragMagnitude : dragMagnitude;
        
        // Update velocity
        newState.velocity.x = (newState.velocity.x + forceX / prev.mass) * PHYSICS_CONSTANTS.MOVEMENT_DAMPING;
        newState.velocity.y = (newState.velocity.y + forceY / prev.mass) * PHYSICS_CONSTANTS.MOVEMENT_DAMPING;
        
        // Apply drag
        newState.velocity.x += dragX / prev.mass;
        newState.velocity.y += dragY / prev.mass;
        
        // Update position
        newState.position.x += newState.velocity.x;
        newState.position.y += newState.velocity.y;
        
        // Boundary constraints (adjusted for larger astronaut)
        newState.position.x = Math.max(40, Math.min(760, newState.position.x));
        newState.position.y = Math.max(60, Math.min(540, newState.position.y));
        
        // Update rotation based on movement
        if (Math.abs(newState.velocity.x) > 0.1 || Math.abs(newState.velocity.y) > 0.1) {
          newState.rotation.z = Math.atan2(newState.velocity.y, newState.velocity.x) * (180 / Math.PI);
        }
        
        // Check if neutral buoyancy
        newState.isNeutral = Math.abs(newState.buoyancyForce) < PHYSICS_CONSTANTS.NEUTRAL_BUOYANCY_RANGE;
        
        return newState;
      });
      
      // Update particles
      updateParticles();
      
      // Update game time
      setGameStats(prev => ({
        ...prev,
        timeElapsed: prev.timeElapsed + deltaTime / 1000
      }));
      
      // Create movement particles
      if (keysRef.current.size > 0 && Math.random() < 0.5) {
        setParticles(prev => [
          ...prev,
          createParticle('bubble', physicsState.position.x + (Math.random() - 0.5) * 40, physicsState.position.y + 20)
        ]);
      }
    }
    
    animationRef.current = requestAnimationFrame(gameLoop);
  }, [isPaused, astronautConfig.suitType, physicsState.position.x, physicsState.position.y, physicsState.buoyancyForce, physicsState.dragForce, physicsState.velocity.x, physicsState.velocity.y, updateParticles, createParticle]);

  // Start game loop
  useEffect(() => {
    if (phase === 'simulation' && !isPaused) {
      animationRef.current = requestAnimationFrame(gameLoop);
    } else if (animationRef.current) {
      cancelAnimationFrame(animationRef.current);
    }
    
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [phase, isPaused, gameLoop]);

  // Canvas rendering
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas || phase !== 'simulation') return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    const render = () => {
      // Clear canvas with underwater gradient
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, '#001122');
      gradient.addColorStop(0.3, '#003366');
      gradient.addColorStop(0.7, '#004488');
      gradient.addColorStop(1, '#0066aa');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);
      
      // Render NBL environment
      renderNBLEnvironment(ctx, canvas);
      
      // Render particles
      particles.forEach(particle => {
        ctx.save();
        ctx.globalAlpha = particle.opacity;
        ctx.fillStyle = particle.color;
        
        if (particle.type === 'bubble') {
          ctx.beginPath();
          ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
          ctx.fill();
          
          // Add highlight
          ctx.globalAlpha = particle.opacity * 0.6;
          ctx.fillStyle = '#ffffff';
          ctx.beginPath();
          ctx.arc(particle.x - particle.size * 0.3, particle.y - particle.size * 0.3, particle.size * 0.3, 0, Math.PI * 2);
          ctx.fill();
        } else {
          ctx.fillRect(particle.x, particle.y, particle.size, particle.size);
        }
        
        ctx.restore();
      });
      
      // Render tasks
      tasks.forEach(task => {
        renderTask(ctx, task);
      });
      
      // Render astronaut
      renderAstronaut(ctx, physicsState, astronautConfig);
      
      // Render target indicator
      if (currentTarget) {
        renderTargetIndicator(ctx, currentTarget);
      }
      
      requestAnimationFrame(render);
    };
    
    render();
  }, [phase, particles, tasks, physicsState, astronautConfig, currentTarget]);

  const renderNBLEnvironment = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    // Pool walls
    ctx.strokeStyle = '#333333';
    ctx.lineWidth = 4;
    ctx.strokeRect(0, 0, canvas.width, canvas.height);
    
    // ISS mockup structure
    ctx.fillStyle = '#666666';
    ctx.fillRect(100, 100, 600, 400);
    
    // Module sections
    ctx.fillStyle = '#888888';
    ctx.fillRect(120, 120, 160, 120);
    ctx.fillRect(300, 120, 180, 120);
    ctx.fillRect(500, 120, 160, 120);
    
    ctx.fillRect(120, 260, 160, 120);
    ctx.fillRect(300, 260, 180, 120);
    ctx.fillRect(500, 260, 160, 120);
    
    // Solar panels
    ctx.fillStyle = '#1e40af';
    ctx.fillRect(80, 80, 20, 60);
    ctx.fillRect(700, 80, 20, 60);
    ctx.fillRect(80, 460, 20, 60);
    ctx.fillRect(700, 460, 20, 60);
    
    // Handrails
    ctx.strokeStyle = '#ffff00';
    ctx.lineWidth = 3;
    ctx.beginPath();
    ctx.moveTo(100, 100);
    ctx.lineTo(700, 100);
    ctx.moveTo(100, 500);
    ctx.lineTo(700, 500);
    ctx.moveTo(100, 100);
    ctx.lineTo(100, 500);
    ctx.moveTo(700, 100);
    ctx.lineTo(700, 500);
    ctx.stroke();
    
    // Pool depth markers
    ctx.fillStyle = '#ffffff';
    ctx.font = '14px Arial';
    ctx.fillText('NBL Training Pool - 40ft Deep', 10, 30);
    ctx.fillText('ISS Mockup Facility', 10, 50);
  };

  const renderTask = (ctx: CanvasRenderingContext2D, task: Task) => {
    const { x, y } = task.position;
    const isActive = activeTask === task.id;
    const pulseScale = 1 + Math.sin(Date.now() / 200) * 0.1;
    
    ctx.save();
    
    if (isActive) {
      ctx.scale(pulseScale, pulseScale);
    }
    
    // Task indicator
    ctx.fillStyle = task.completed ? '#22c55e' : isActive ? task.color : task.color + '80';
    ctx.beginPath();
    ctx.arc(x, y, 15, 0, Math.PI * 2);
    ctx.fill();
    
    // Task icon
    ctx.fillStyle = '#ffffff';
    ctx.font = '16px Arial';
    ctx.textAlign = 'center';
    ctx.fillText(task.icon, x, y + 5);
    
    // Completion indicator
    if (task.completed) {
      ctx.fillStyle = '#ffffff';
      ctx.font = '12px Arial';
      ctx.fillText('✓', x, y + 4);
    }
    
    // Active task highlight
    if (isActive && !task.completed) {
      ctx.strokeStyle = '#ffffff';
      ctx.lineWidth = 2;
      ctx.setLineDash([5, 5]);
      ctx.beginPath();
      ctx.arc(x, y, 25, 0, Math.PI * 2);
      ctx.stroke();
      ctx.setLineDash([]);
    }
    
    ctx.restore();
  };

  const renderAstronaut = (ctx: CanvasRenderingContext2D, physics: PhysicsState, config: AstronautConfig) => {
    const { x, y } = physics.position;
    const suitConfig = SUIT_CONFIGS[config.suitType];
    
    ctx.save();
    ctx.translate(x, y);
    ctx.rotate((physics.rotation.z * Math.PI) / 180);
    
    // Suit body (increased size)
    ctx.fillStyle = suitConfig.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, 35, 45, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Helmet (increased size)
    ctx.fillStyle = '#e5e7eb';
    ctx.beginPath();
    ctx.arc(0, -25, 25, 0, Math.PI * 2);
    ctx.fill();
    
    // Helmet reflection (increased size)
    ctx.fillStyle = '#3b82f6' + '40';
    ctx.beginPath();
    ctx.arc(-8, -32, 14, 0, Math.PI * 2);
    ctx.fill();
    
    // PLSS (life support backpack) (increased size)
    ctx.fillStyle = '#374151';
    ctx.fillRect(-20, 18, 40, 25);
    
    // Arms (increased size)
    ctx.fillStyle = suitConfig.color;
    ctx.beginPath();
    ctx.ellipse(-28, 0, 10, 20, -0.3, 0, Math.PI * 2);
    ctx.ellipse(28, 0, 10, 20, 0.3, 0, Math.PI * 2);
    ctx.fill();
    
    // Legs (increased size)
    ctx.beginPath();
    ctx.ellipse(-12, 32, 8, 24, 0, 0, Math.PI * 2);
    ctx.ellipse(12, 32, 8, 24, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Buoyancy status indicator (increased size)
    const buoyancyColor = physics.isNeutral ? '#22c55e' : 
                          physics.buoyancyForce > 0 ? '#eab308' : '#ef4444';
    ctx.fillStyle = buoyancyColor;
    ctx.beginPath();
    ctx.arc(35, -35, 7, 0, Math.PI * 2);
    ctx.fill();
    
    // Movement trail
    if (Math.abs(physics.velocity.x) > 0.5 || Math.abs(physics.velocity.y) > 0.5) {
      for (let i = 0; i < 5; i++) {
        ctx.globalAlpha = 0.3 - (i * 0.05);
        ctx.fillStyle = '#87ceeb';
        ctx.beginPath();
        ctx.arc(-physics.velocity.x * (i + 1) * 2, -physics.velocity.y * (i + 1) * 2, 3 - i, 0, Math.PI * 2);
        ctx.fill();
      }
      ctx.globalAlpha = 1;
    }
    
    ctx.restore();
  };

  const renderTargetIndicator = (ctx: CanvasRenderingContext2D, target: { x: number; y: number }) => {
    const time = Date.now() / 100;
    const pulse = 1 + Math.sin(time) * 0.2;
    
    ctx.save();
    ctx.strokeStyle = '#22c55e';
    ctx.lineWidth = 3;
    ctx.scale(pulse, pulse);
    
    ctx.beginPath();
    ctx.arc(target.x / pulse, target.y / pulse, 30, 0, Math.PI * 2);
    ctx.stroke();
    
    // Crosshair
    ctx.beginPath();
    ctx.moveTo(target.x / pulse - 10, target.y / pulse);
    ctx.lineTo(target.x / pulse + 10, target.y / pulse);
    ctx.moveTo(target.x / pulse, target.y / pulse - 10);
    ctx.lineTo(target.x / pulse, target.y / pulse + 10);
    ctx.stroke();
    
    ctx.restore();
  };

  const startMission = () => {
    setPhase('simulation');
    setIsInitialized(true);
    setActiveTask(1);
    setCurrentTarget({ x: MISSION_TASKS[0].position.x, y: MISSION_TASKS[0].position.y });
  };

  const handleTaskCompletion = (taskId: number) => {
    setTasks(prev => prev.map(task => 
      task.id === taskId ? { ...task, completed: true } : task
    ));
    
    setGameStats(prev => ({
      ...prev,
      tasksCompleted: prev.tasksCompleted + 1,
      score: prev.score + 200
    }));
    
    // Move to next task
    const nextTask = tasks.find(task => !task.completed && task.id > taskId);
    if (nextTask) {
      setActiveTask(nextTask.id);
      setCurrentTarget({ x: nextTask.position.x, y: nextTask.position.y });
    } else {
      // Mission complete
      const finalScore = gameStats.score + Math.floor((1000 - gameStats.timeElapsed) * 10);
      setGameStats(prev => ({ ...prev, score: finalScore }));
      onComplete(finalScore);
      setPhase('results');
    }
  };

  const resetConfiguration = () => {
    setAstronautConfig({
      suitType: 'eva-white',
      weight: 75,
      oxygenTank: 'medium',
      equipment: []
    });
  };

  const handleEquipmentToggle = (equipmentId: string) => {
    setAstronautConfig(prev => ({
      ...prev,
      equipment: prev.equipment.includes(equipmentId)
        ? prev.equipment.filter(id => id !== equipmentId)
        : [...prev.equipment, equipmentId]
    }));
  };

  const calculateStats = () => {
    const props = calculatePhysicsProperties();
    return {
      mass: Math.round(props.mass * 10) / 10,
      buoyancy: Math.round(props.buoyancy * 10) / 10,
      drag: Math.round(props.drag * 100) / 100,
      mobility: Math.round(props.mobility * 100),
      isNeutral: props.isNeutral
    };
  };

  const stats = calculateStats();

  return (
    <div className="min-h-screen p-4 bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900">
      {/* Main Menu */}
      {phase === 'menu' && (
        <>
          <motion.div 
            className="flex justify-between items-center mb-8"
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
              <h1 className="text-4xl font-bold text-white mb-2">🚀 Advanced NBL Training Simulator</h1>
              <p className="text-blue-200">NASA Neutral Buoyancy Laboratory • Johnson Space Center</p>
              <p className="text-sm text-blue-300 mt-1">Enhanced Physics Engine • Real-time Buoyancy Control</p>
            </div>
            
            <div className="w-20" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-3xl mx-auto"
          >
            <Card className="p-8 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 backdrop-blur-md border-blue-400/30 text-center">
              <div className="mb-8">
                <div className="w-full h-64 bg-gradient-to-b from-blue-800/50 to-blue-900/80 rounded-lg mb-6 relative overflow-hidden">
                  <div className="absolute inset-0 bg-gradient-to-t from-transparent to-blue-400/20"></div>
                  <div className="absolute bottom-4 left-4 right-4">
                    <h3 className="text-xl text-white font-bold mb-2">Next-Generation Training Experience</h3>
                    <p className="text-blue-200 text-sm">
                      Experience advanced physics simulation with real-time buoyancy control, 
                      enhanced underwater graphics, and authentic EVA mission scenarios.
                    </p>
                  </div>
                </div>
              </div>

              <div className="grid md:grid-cols-2 gap-4 mb-8">
                <div className="p-4 bg-white/10 rounded-lg">
                  <h4 className="text-white font-bold mb-2">🌊 Advanced Physics</h4>
                  <p className="text-blue-200 text-sm">Real-time buoyancy, drag, and fluid dynamics simulation</p>
                </div>
                <div className="p-4 bg-white/10 rounded-lg">
                  <h4 className="text-white font-bold mb-2">🎯 Mission Training</h4>
                  <p className="text-blue-200 text-sm">6 authentic EVA missions with varying difficulty levels</p>
                </div>
                <div className="p-4 bg-white/10 rounded-lg">
                  <h4 className="text-white font-bold mb-2">👨‍🚀 Suit Customization</h4>
                  <p className="text-blue-200 text-sm">3 suit types with realistic mass and buoyancy properties</p>
                </div>
                <div className="p-4 bg-white/10 rounded-lg">
                  <h4 className="text-white font-bold mb-2">📊 Real-time Feedback</h4>
                  <p className="text-blue-200 text-sm">Live physics data and performance metrics</p>
                </div>
              </div>

              <div className="space-y-4">
                <Button
                  onClick={startMission}
                  className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white py-4 text-lg"
                >
                  <Play className="w-5 h-5 mr-2" />
                  Start Advanced Training
                </Button>
                
                <Button
                  onClick={() => setPhase('customize')}
                  variant="outline"
                  className="w-full border-white/30 text-white hover:bg-white/10 py-4 text-lg"
                >
                  <Settings className="w-5 h-5 mr-2" />
                  Customize Equipment
                </Button>
                
                <Button
                  onClick={() => setPhase('about')}
                  variant="outline"
                  className="w-full border-white/30 text-white hover:bg-white/10 py-4 text-lg"
                >
                  <Info className="w-5 h-5 mr-2" />
                  About Advanced NBL
                </Button>
              </div>
            </Card>
          </motion.div>
        </>
      )}

      {/* Customization Screen */}
      {phase === 'customize' && (
        <>
          <motion.div 
            className="flex justify-between items-center mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Button
              onClick={() => setPhase('menu')}
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Menu
            </Button>
            
            <div className="text-center">
              <h1 className="text-2xl font-bold text-white">Advanced Astronaut Configuration</h1>
              <p className="text-blue-200">Precision Equipment Setup for Optimal Performance</p>
            </div>
            
            <Button
              onClick={resetConfiguration}
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset
            </Button>
          </motion.div>

          <div className="grid lg:grid-cols-3 gap-6 max-w-7xl mx-auto">
            {/* Enhanced Astronaut Preview */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-1"
            >
              <Card className="p-6 bg-white/10 backdrop-blur-md border-white/20 sticky top-4">
                <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                  <User className="w-4 h-4" />
                  Configuration Preview
                </h3>
                
                <div className="text-center mb-6">
                  <div 
                    className="w-32 h-32 mx-auto mb-4 rounded-full flex items-center justify-center shadow-xl border-4 border-white/20"
                    style={{ 
                      background: `linear-gradient(135deg, ${SUIT_CONFIGS[astronautConfig.suitType].color}, ${SUIT_CONFIGS[astronautConfig.suitType].color}dd)` 
                    }}
                  >
                    <User className="w-16 h-16 text-gray-700" />
                  </div>
                  
                  <h4 className="text-white font-bold">{SUIT_CONFIGS[astronautConfig.suitType].name}</h4>
                  <p className="text-blue-200 text-sm">{SUIT_CONFIGS[astronautConfig.suitType].description}</p>
                </div>

                {/* Enhanced Stats Display */}
                <div className="space-y-4">
                  <div className="p-3 bg-white/5 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-blue-200">Total Mass:</span>
                      <Badge className="bg-blue-500/20 text-blue-300">{stats.mass} kg</Badge>
                    </div>
                    <Progress value={(stats.mass / 200) * 100} className="h-2" />
                  </div>
                  
                  <div className="p-3 bg-white/5 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-blue-200">Buoyancy Force:</span>
                      <Badge className={`${
                        stats.buoyancy > 5 ? 'bg-yellow-500/20 text-yellow-300' :
                        stats.buoyancy < -5 ? 'bg-red-500/20 text-red-300' :
                        'bg-green-500/20 text-green-300'
                      }`}>
                        {stats.buoyancy > 0 ? '+' : ''}{stats.buoyancy} N
                      </Badge>
                    </div>
                    <div className="text-xs text-blue-300">
                      {stats.isNeutral ? '✅ Neutral Buoyancy Achieved' : '⚠️ Adjust configuration for neutral buoyancy'}
                    </div>
                  </div>
                  
                  <div className="p-3 bg-white/5 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-blue-200">Drag Coefficient:</span>
                      <Badge className="bg-purple-500/20 text-purple-300">{stats.drag}</Badge>
                    </div>
                    <Progress value={stats.drag * 100} className="h-2" />
                  </div>
                  
                  <div className="p-3 bg-white/5 rounded-lg">
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-blue-200">Mobility Rating:</span>
                      <Badge className="bg-green-500/20 text-green-300">{stats.mobility}%</Badge>
                    </div>
                    <div className="flex gap-1">
                      {Array.from({ length: 10 }).map((_, i) => (
                        <div
                          key={i}
                          className={`w-3 h-3 rounded-full ${
                            i < stats.mobility / 10 ? 'bg-green-400' : 'bg-gray-600'
                          }`}
                        />
                      ))}
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>

            {/* Enhanced Configuration Options */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              className="lg:col-span-2 space-y-6"
            >
              {/* Enhanced Suit Selection */}
              <Card className="p-6 bg-white/10 backdrop-blur-md border-white/20">
                <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                  <Settings className="w-4 h-4" />
                  Advanced Suit Selection
                </h3>
                
                <div className="grid md:grid-cols-3 gap-4">
                  {Object.entries(SUIT_CONFIGS).map(([key, config]) => (
                    <motion.div
                      key={key}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <Card 
                        className={`p-4 cursor-pointer transition-all ${
                          astronautConfig.suitType === key
                            ? 'bg-blue-500/30 border-blue-400 shadow-lg'
                            : 'bg-white/5 border-white/10 hover:bg-white/10'
                        }`}
                        onClick={() => setAstronautConfig(prev => ({ ...prev, suitType: key as any }))}
                      >
                        <div 
                          className="w-16 h-16 mx-auto mb-3 rounded-full flex items-center justify-center shadow-lg"
                          style={{ backgroundColor: config.color }}
                        >
                          <User className="w-8 h-8 text-gray-700" />
                        </div>
                        
                        <h4 className="text-white font-bold text-sm text-center mb-2">{config.name}</h4>
                        
                        <div className="space-y-1 mb-3">
                          <div className="flex justify-between text-xs">
                            <span className="text-blue-200">Mass:</span>
                            <span className="text-white">{config.baseMass}kg</span>
                          </div>
                          <div className="flex justify-between text-xs">
                            <span className="text-blue-200">Mobility:</span>
                            <span className="text-white">{Math.round(config.mobility * 100)}%</span>
                          </div>
                        </div>
                        
                        <div className="space-y-1">
                          {config.features.slice(0, 2).map((feature, idx) => (
                            <p key={idx} className="text-blue-200 text-xs">• {feature}</p>
                          ))}
                        </div>
                      </Card>
                    </motion.div>
                  ))}
                </div>
              </Card>

              {/* Enhanced Weight Configuration */}
              <Card className="p-6 bg-white/10 backdrop-blur-md border-white/20">
                <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                  <Weight className="w-4 h-4" />
                  Astronaut Body Mass Configuration
                </h3>
                
                <div className="space-y-4">
                  <div className="flex justify-between items-center">
                    <span className="text-blue-200">Body Weight:</span>
                    <div className="flex items-center gap-2">
                      <span className="text-white font-bold">{astronautConfig.weight} kg</span>
                      <Badge className="text-xs">
                        {astronautConfig.weight < 65 ? 'Light' : astronautConfig.weight > 85 ? 'Heavy' : 'Average'}
                      </Badge>
                    </div>
                  </div>
                  
                  <Slider
                    value={[astronautConfig.weight]}
                    onValueChange={(value) => setAstronautConfig(prev => ({ ...prev, weight: value[0] }))}
                    max={120}
                    min={50}
                    step={1}
                    className="w-full"
                  />
                  
                  <div className="flex justify-between text-xs text-blue-300">
                    <span>50 kg (Min)</span>
                    <span>75 kg (NASA Avg)</span>
                    <span>120 kg (Max)</span>
                  </div>
                  
                  <div className="text-xs text-blue-200 p-2 bg-blue-900/20 rounded">
                    Impact: Heavier astronauts require more buoyancy compensation but provide better stability.
                  </div>
                </div>
              </Card>

              {/* Enhanced Equipment Selection */}
              <Card className="p-6 bg-white/10 backdrop-blur-md border-white/20">
                <h3 className="text-white font-bold mb-4 flex items-center gap-2">
                  <Package className="w-4 h-4" />
                  Mission Equipment Configuration
                </h3>
                
                {/* Oxygen Tank Selection */}
                <div className="mb-6">
                  <label className="text-blue-200 block mb-3 font-medium">Life Support System:</label>
                  <Select 
                    value={astronautConfig.oxygenTank} 
                    onValueChange={(value: any) => setAstronautConfig(prev => ({ ...prev, oxygenTank: value }))}
                  >
                    <SelectTrigger className="w-full bg-white/5 border-white/20 text-white">
                      <SelectValue />
                    </SelectTrigger>
                    <SelectContent>
                      {Object.entries(OXYGEN_TANKS).map(([key, tank]) => (
                        <SelectItem key={key} value={key}>
                          <div className="flex justify-between items-center w-full">
                            <span>{tank.name}</span>
                            <span className="text-sm text-gray-400 ml-4">{tank.mass}kg • {tank.capacity}h</span>
                          </div>
                        </SelectItem>
                      ))}
                    </SelectContent>
                  </Select>
                </div>

                {/* Enhanced Equipment Grid */}
                <div>
                  <label className="text-blue-200 block mb-3 font-medium">Additional Equipment:</label>
                  <div className="grid md:grid-cols-2 gap-3">
                    {EQUIPMENT_OPTIONS.map((equipment) => (
                      <Card
                        key={equipment.id}
                        className={`p-4 cursor-pointer transition-all ${
                          astronautConfig.equipment.includes(equipment.id)
                            ? 'bg-green-500/20 border-green-400 shadow-lg'
                            : 'bg-white/5 border-white/10 hover:bg-white/10'
                        }`}
                        onClick={() => handleEquipmentToggle(equipment.id)}
                      >
                        <div className="flex justify-between items-start mb-2">
                          <span className="text-white font-medium">{equipment.name}</span>
                          <div className="flex gap-2">
                            <Badge className="bg-gray-500/20 text-gray-300 text-xs">
                              {equipment.mass}kg
                            </Badge>
                            <Badge className={`text-xs ${
                              equipment.buoyancy > 0 ? 'bg-yellow-500/20 text-yellow-300' :
                              equipment.buoyancy < 0 ? 'bg-red-500/20 text-red-300' :
                              'bg-green-500/20 text-green-300'
                            }`}>
                              {equipment.buoyancy > 0 ? '+' : ''}{equipment.buoyancy}N
                            </Badge>
                          </div>
                        </div>
                        <p className="text-blue-200 text-xs">{equipment.description}</p>
                      </Card>
                    ))}
                  </div>
                </div>
              </Card>

              {/* Start Mission Button */}
              <div className="text-center">
                <Button
                  onClick={startMission}
                  className="bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white px-8 py-4 text-lg"
                  disabled={!stats.isNeutral}
                >
                  <Play className="w-5 h-5 mr-2" />
                  {stats.isNeutral ? 'Start Advanced Training Mission' : 'Achieve Neutral Buoyancy First'}
                </Button>
                
                {!stats.isNeutral && (
                  <p className="text-yellow-300 text-sm mt-2">
                    ⚠️ Adjust suit configuration to achieve neutral buoyancy for optimal training
                  </p>
                )}
              </div>
            </motion.div>
          </div>
        </>
      )}

      {/* About Screen */}
      {phase === 'about' && (
        <>
          <motion.div 
            className="flex justify-between items-center mb-6"
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <Button
              onClick={() => setPhase('menu')}
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Menu
            </Button>
            
            <div className="text-center">
              <h1 className="text-2xl font-bold text-white">Advanced NBL Training Technology</h1>
              <p className="text-blue-200">Next-Generation Astronaut Preparation</p>
            </div>
            
            <div className="w-16" />
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-6xl mx-auto"
          >
            <div className="grid lg:grid-cols-2 gap-8">
              <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20">
                <h2 className="text-2xl font-bold text-white mb-4">🌊 Enhanced Physics Engine</h2>
                <div className="space-y-4">
                  <div>
                    <h3 className="text-white font-bold mb-2">Real-time Fluid Dynamics</h3>
                    <p className="text-blue-200 mb-3">
                      Our advanced simulator calculates buoyancy forces, drag coefficients, and water resistance 
                      in real-time, providing the most accurate underwater EVA training experience.
                    </p>
                    <ul className="text-blue-200 space-y-1 text-sm">
                      <li>• Dynamic buoyancy calculation based on suit volume and mass</li>
                      <li>• Realistic drag forces affecting movement speed and direction</li>
                      <li>• Neutral buoyancy detection with precision feedback</li>
                      <li>• Multi-axis rotation and angular momentum simulation</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-white font-bold mb-2">Mission Scenarios</h3>
                    <ul className="text-blue-200 space-y-1 text-sm">
                      <li>• 6 authentic EVA mission types with varying complexity</li>
                      <li>• Progressive difficulty system</li>
                      <li>• Real-time performance metrics and scoring</li>
                      <li>• Precision-based task completion requirements</li>
                    </ul>
                  </div>
                </div>
              </Card>
              
              <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20">
                <h2 className="text-2xl font-bold text-white mb-4">🚀 Technical Specifications</h2>
                
                <div className="grid grid-cols-2 gap-6 mb-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-blue-400">40ft</div>
                    <div className="text-blue-200 text-sm">Pool Depth</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-cyan-400">6.2M</div>
                    <div className="text-blue-200 text-sm">Gallons</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-400">3</div>
                    <div className="text-blue-200 text-sm">Suit Types</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-purple-400">60fps</div>
                    <div className="text-blue-200 text-sm">Physics Rate</div>
                  </div>
                </div>
                
                <div className="space-y-4">
                  <div>
                    <h3 className="text-white font-bold mb-2">Equipment Systems</h3>
                    <ul className="text-blue-200 space-y-1 text-sm">
                      <li>• EVA White Suit: Standard spacewalk configuration</li>
                      <li>• Training Orange: Enhanced visibility for pool ops</li>
                      <li>• Advanced Custom: Next-gen mobility and control</li>
                      <li>• Modular equipment with realistic mass properties</li>
                    </ul>
                  </div>
                  
                  <div>
                    <h3 className="text-white font-bold mb-2">Training Benefits</h3>
                    <ul className="text-blue-200 space-y-1 text-sm">
                      <li>• Master precise buoyancy control techniques</li>
                      <li>• Develop spatial awareness in 3D environment</li>
                      <li>• Practice complex EVA procedures safely</li>
                      <li>• Build confidence for actual spacewalk operations</li>
                    </ul>
                  </div>
                </div>
              </Card>
            </div>
            
            <div className="text-center mt-8">
              <Button
                onClick={startMission}
                className="bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white px-8 py-4 text-xl"
              >
                <Play className="w-6 h-6 mr-2" />
                Experience Advanced Training
              </Button>
            </div>
          </motion.div>
        </>
      )}

      {/* Enhanced Simulation Screen */}
      {phase === 'simulation' && (
        <div className="fixed inset-0 bg-black">
          {/* Game Canvas */}
          <canvas
            ref={canvasRef}
            width={800}
            height={600}
            className="absolute inset-0 m-auto border-2 border-blue-400/50"
            style={{ maxWidth: '100vw', maxHeight: '100vh' }}
          />
          
          {/* HUD Overlay */}
          <div className="absolute inset-0 pointer-events-none">
            {/* Top HUD */}
            <div className="absolute top-4 left-4 right-4 flex justify-between items-start pointer-events-auto">
              <Card className="p-4 bg-black/70 backdrop-blur-sm border-blue-400/30">
                <div className="flex items-center gap-4">
                  <Button
                    onClick={() => setPhase('menu')}
                    variant="outline"
                    size="sm"
                    className="border-white/30 text-white hover:bg-white/10"
                  >
                    <ArrowLeft className="w-4 h-4 mr-1" />
                    Exit
                  </Button>
                  
                  <Button
                    onClick={() => setIsPaused(!isPaused)}
                    variant="outline"
                    size="sm"
                    className="border-white/30 text-white hover:bg-white/10"
                  >
                    {isPaused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
                  </Button>
                  
                  <Button
                    onClick={() => setSoundEnabled(!soundEnabled)}
                    variant="outline"
                    size="sm"
                    className="border-white/30 text-white hover:bg-white/10"
                  >
                    {soundEnabled ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
                  </Button>
                  
                  <Button
                    onClick={() => setShowPhysicsDebug(!showPhysicsDebug)}
                    variant="outline"
                    size="sm"
                    className="border-white/30 text-white hover:bg-white/10"
                  >
                    <Eye className="w-4 h-4" />
                  </Button>
                </div>
              </Card>
              
              {/* Mission Info */}
              <Card className="p-4 bg-black/70 backdrop-blur-sm border-blue-400/30">
                <div className="text-center text-white">
                  <h3 className="font-bold mb-1">Mission Progress</h3>
                  <div className="flex items-center gap-2">
                    <Badge className="bg-blue-500/20 text-blue-300">
                      {gameStats.tasksCompleted}/{gameStats.totalTasks}
                    </Badge>
                    <Badge className="bg-green-500/20 text-green-300">
                      {Math.floor(gameStats.score)} pts
                    </Badge>
                    <Badge className="bg-yellow-500/20 text-yellow-300">
                      {Math.floor(gameStats.timeElapsed)}s
                    </Badge>
                  </div>
                </div>
              </Card>
            </div>
            
            {/* Physics Debug Panel */}
            {showPhysicsDebug && (
              <Card className="absolute top-20 right-4 p-4 bg-black/80 backdrop-blur-sm border-green-400/30 pointer-events-auto">
                <h4 className="text-green-300 font-bold mb-2">Physics Debug</h4>
                <div className="space-y-1 text-xs text-green-200">
                  <div>Position: ({Math.round(physicsState.position.x)}, {Math.round(physicsState.position.y)})</div>
                  <div>Velocity: ({physicsState.velocity.x.toFixed(2)}, {physicsState.velocity.y.toFixed(2)})</div>
                  <div>Buoyancy: {physicsState.buoyancyForce.toFixed(2)}N</div>
                  <div>Mass: {physicsState.mass.toFixed(1)}kg</div>
                  <div>Status: {physicsState.isNeutral ? '✅ Neutral' : '⚠️ Not Neutral'}</div>
                  <div>Particles: {particles.length}</div>
                </div>
              </Card>
            )}
            
            {/* Active Task Display */}
            {activeTask && (
              <Card className="absolute bottom-4 left-4 right-4 p-4 bg-black/70 backdrop-blur-sm border-blue-400/30 pointer-events-auto">
                <div className="flex items-center justify-between">
                  <div>
                    <h3 className="text-white font-bold">
                      Active Mission: {tasks.find(t => t.id === activeTask)?.name}
                    </h3>
                    <p className="text-blue-200 text-sm">
                      {tasks.find(t => t.id === activeTask)?.description}
                    </p>
                  </div>
                  
                  <div className="text-right">
                    <div className="text-2xl mb-1">{tasks.find(t => t.id === activeTask)?.icon}</div>
                    <Badge className="bg-blue-500/20 text-blue-300">
                      Precision: {Math.round(((PHYSICS_CONSTANTS.PRECISION_THRESHOLD - Math.min(PHYSICS_CONSTANTS.PRECISION_THRESHOLD, Math.sqrt(
                        Math.pow(physicsState.position.x - (currentTarget?.x || 0), 2) + 
                        Math.pow(physicsState.position.y - (currentTarget?.y || 0), 2)
                      ))) / PHYSICS_CONSTANTS.PRECISION_THRESHOLD) * 100)}%
                    </Badge>
                  </div>
                </div>
                
                <div className="mt-3">
                  <div className="flex justify-between text-xs text-blue-200 mb-1">
                    <span>Task Progress</span>
                    <span>{Math.round(((PHYSICS_CONSTANTS.PRECISION_THRESHOLD - Math.min(PHYSICS_CONSTANTS.PRECISION_THRESHOLD, Math.sqrt(
                      Math.pow(physicsState.position.x - (currentTarget?.x || 0), 2) + 
                      Math.pow(physicsState.position.y - (currentTarget?.y || 0), 2)
                    ))) / PHYSICS_CONSTANTS.PRECISION_THRESHOLD) * 100)}%</span>
                  </div>
                  <Progress 
                    value={((PHYSICS_CONSTANTS.PRECISION_THRESHOLD - Math.min(PHYSICS_CONSTANTS.PRECISION_THRESHOLD, Math.sqrt(
                      Math.pow(physicsState.position.x - (currentTarget?.x || 0), 2) + 
                      Math.pow(physicsState.position.y - (currentTarget?.y || 0), 2)
                    ))) / PHYSICS_CONSTANTS.PRECISION_THRESHOLD) * 100} 
                    className="h-2"
                  />
                </div>
              </Card>
            )}
            
            {/* Controls Help */}
            <div className="absolute bottom-4 right-4 pointer-events-auto">
              <Card className="p-3 bg-black/70 backdrop-blur-sm border-blue-400/30">
                <div className="text-xs text-blue-200">
                  <div className="font-bold mb-1">Controls:</div>
                  <div>WASD / Arrow Keys: Move</div>
                  <div>Hold near targets to complete tasks</div>
                </div>
              </Card>
            </div>
          </div>
          
          {/* Task Completion Detection */}
          {currentTarget && Math.sqrt(
            Math.pow(physicsState.position.x - currentTarget.x, 2) + 
            Math.pow(physicsState.position.y - currentTarget.y, 2)
          ) < PHYSICS_CONSTANTS.PRECISION_THRESHOLD && activeTask && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                className="text-center"
              >
                <div className="text-6xl mb-4">✅</div>
                <div className="text-2xl text-white font-bold">Task Completed!</div>
                <Button
                  onClick={() => handleTaskCompletion(activeTask)}
                  className="mt-4 bg-green-500 hover:bg-green-600 text-white pointer-events-auto"
                >
                  Continue Mission
                </Button>
              </motion.div>
            </div>
          )}
        </div>
      )}

      {/* Results Screen */}
      {phase === 'results' && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="flex items-center justify-center min-h-screen"
        >
          <Card className="p-8 bg-gradient-to-r from-blue-600/20 to-cyan-600/20 backdrop-blur-md border-blue-400/30 text-center max-w-2xl">
            <div className="text-6xl mb-4">🏆</div>
            <h1 className="text-3xl font-bold text-white mb-4">Mission Complete!</h1>
            <p className="text-blue-200 mb-6">Outstanding performance in the Advanced NBL Training Simulator</p>
            
            <div className="grid grid-cols-2 gap-4 mb-8">
              <div>
                <div className="text-3xl font-bold text-blue-400">{gameStats.score}</div>
                <div className="text-blue-200">Final Score</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-green-400">{gameStats.tasksCompleted}/{gameStats.totalTasks}</div>
                <div className="text-blue-200">Tasks Completed</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-yellow-400">{Math.floor(gameStats.timeElapsed)}s</div>
                <div className="text-blue-200">Mission Time</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-400">{Math.round(gameStats.efficiency)}%</div>
                <div className="text-blue-200">Efficiency</div>
              </div>
            </div>
            
            <div className="space-y-3">
              <Button
                onClick={() => {
                  setPhase('menu');
                  // Reset game state
                  setGameStats({
                    score: 0,
                    timeElapsed: 0,
                    tasksCompleted: 0,
                    totalTasks: MISSION_TASKS.length,
                    oxygenUsed: 0,
                    efficiency: 100,
                    buoyancyControl: 100,
                    movementPrecision: 100
                  });
                  setTasks(MISSION_TASKS.map(task => ({ ...task, completed: false })));
                  setActiveTask(null);
                  setCurrentTarget(null);
                }}
                className="w-full bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white py-3"
              >
                <RefreshCw className="w-5 h-5 mr-2" />
                Train Again
              </Button>
              
              <Button
                onClick={onBack}
                variant="outline"
                className="w-full border-white/30 text-white hover:bg-white/10 py-3"
              >
                <ArrowLeft className="w-5 h-5 mr-2" />
                Return to Home
              </Button>
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
}