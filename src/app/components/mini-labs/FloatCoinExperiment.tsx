import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { ArrowLeft, Play, Pause, RotateCcw, Trash2, Info } from 'lucide-react';
import astronautImage from 'figma:asset/7e94e187fe5148382ca6058469b8c587b87b4462.png';

interface FloatCoinExperimentProps {
  onBack: () => void;
}

interface SimulationObject {
  x: number;
  y: number;
  vx: number;
  vy: number;
  type: 'coin' | 'water' | 'ball' | 'multiple';
  radius: number;
  color: string;
  rotation: number;
  rotationSpeed: number;
  originalX: number;
  originalY: number;
  droplets: WaterDroplet[];
  lastCollision: number;
}

interface WaterDroplet {
  x: number;
  y: number;
  vx: number;
  vy: number;
  radius: number;
  life: number;
  decay: number;
}

export function FloatCoinExperiment({ onBack }: FloatCoinExperimentProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  const [objects, setObjects] = useState<SimulationObject[]>([]);
  const [gravity, setGravity] = useState(0);
  const [isRunning, setIsRunning] = useState(true);
  const [selectedObjectType, setSelectedObjectType] = useState<'coin' | 'water' | 'ball' | 'multiple'>('coin');
  const [objectCount, setObjectCount] = useState(0);
  const originalPositionsRef = useRef(new Map<SimulationObject, {x: number, y: number, vx: number, vy: number}>());

  const getRadiusForType = (type: string) => {
    const sizes = {
      'coin': 15,
      'water': 12,
      'ball': 20,
      'multiple': 8
    };
    return sizes[type] || 15;
  };

  const getColorForType = (type: string) => {
    const colors = {
      'coin': '#FFD700',
      'water': '#87CEEB',
      'ball': '#FF4444',
      'multiple': '#87CEEB'
    };
    return colors[type] || '#FFFFFF';
  };

  const createWaterSplash = (x: number, y: number, count = 3): WaterDroplet[] => {
    const droplets: WaterDroplet[] = [];
    for (let i = 0; i < count; i++) {
      droplets.push({
        x: x,
        y: y,
        vx: (Math.random() - 0.5) * 8,
        vy: (Math.random() - 0.5) * 8,
        radius: Math.random() * 3 + 1,
        life: 1.0,
        decay: 0.02 + Math.random() * 0.02
      });
    }
    return droplets;
  };

  const addObject = useCallback((x: number, y: number, type: 'coin' | 'water' | 'ball' | 'multiple') => {
    const newObject: SimulationObject = {
      x, y,
      vx: (Math.random() - 0.5) * 4,
      vy: (Math.random() - 0.5) * 4,
      type: type,
      radius: getRadiusForType(type),
      color: getColorForType(type),
      rotation: 0,
      rotationSpeed: (Math.random() - 0.5) * 0.1,
      originalX: x,
      originalY: y,
      droplets: [],
      lastCollision: 0
    };
    
    setObjects(prev => {
      const updated = [...prev, newObject];
      originalPositionsRef.current.set(newObject, {x, y, vx: newObject.vx, vy: newObject.vy});
      setObjectCount(updated.length);
      return updated;
    });
  }, []);

  const addMultipleWaterDrops = useCallback((x: number, y: number) => {
    for (let i = 0; i < 5; i++) {
      setTimeout(() => {
        addObject(
          x + (Math.random() - 0.5) * 50,
          y + (Math.random() - 0.5) * 50,
          'water'
        );
      }, i * 100);
    }
  }, [addObject]);

  const handleCanvasClick = useCallback((e: React.MouseEvent<HTMLCanvasElement>) => {
    if (!canvasRef.current) return;
    
    const rect = canvasRef.current.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;
    
    if (selectedObjectType === 'multiple') {
      addMultipleWaterDrops(x, y);
    } else {
      addObject(x, y, selectedObjectType);
    }
  }, [selectedObjectType, addObject, addMultipleWaterDrops]);

  const resetSimulation = useCallback(() => {
    setObjects(prev => prev.map(obj => {
      const original = originalPositionsRef.current.get(obj);
      if (original) {
        return {
          ...obj,
          x: original.x,
          y: original.y,
          vx: original.vx,
          vy: original.vy,
          rotation: 0,
          droplets: []
        };
      }
      return obj;
    }));
  }, []);

  const clearAll = useCallback(() => {
    setObjects([]);
    originalPositionsRef.current.clear();
    setObjectCount(0);
  }, []);

  const drawCoin = (ctx: CanvasRenderingContext2D, obj: SimulationObject) => {
    // Coin body
    ctx.fillStyle = obj.color;
    ctx.beginPath();
    ctx.ellipse(0, 0, obj.radius, obj.radius / 3, 0, 0, Math.PI * 2);
    ctx.fill();
    
    // Coin edge
    ctx.strokeStyle = '#B8860B';
    ctx.lineWidth = 2;
    ctx.stroke();
    
    // Coin details
    ctx.fillStyle = '#FFEBCD';
    ctx.beginPath();
    ctx.arc(0, 0, obj.radius - 4, 0, Math.PI * 2);
    ctx.fill();
  };

  const drawWaterDrop = (ctx: CanvasRenderingContext2D, obj: SimulationObject) => {
    // Water sphere with reflection
    const gradient = ctx.createRadialGradient(-5, -5, 0, 0, 0, obj.radius);
    gradient.addColorStop(0, 'rgba(135, 206, 235, 0.9)');
    gradient.addColorStop(1, 'rgba(70, 130, 180, 0.7)');
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(0, 0, obj.radius, 0, Math.PI * 2);
    ctx.fill();
    
    // Highlight
    ctx.fillStyle = 'rgba(255, 255, 255, 0.4)';
    ctx.beginPath();
    ctx.arc(-obj.radius/3, -obj.radius/3, obj.radius/4, 0, Math.PI * 2);
    ctx.fill();

    // Ripples/surface tension effect
    if (gravity < 0.1) {
      ctx.strokeStyle = 'rgba(255, 255, 255, 0.3)';
      ctx.lineWidth = 1;
      ctx.beginPath();
      ctx.arc(0, 0, obj.radius + 2, 0, Math.PI * 2);
      ctx.stroke();
    }
  };

  const drawBall = (ctx: CanvasRenderingContext2D, obj: SimulationObject) => {
    const gradient = ctx.createRadialGradient(-5, -5, 0, 0, 0, obj.radius);
    gradient.addColorStop(0, '#FF6B6B');
    gradient.addColorStop(1, '#CC0000');
    
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(0, 0, obj.radius, 0, Math.PI * 2);
    ctx.fill();
  };

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // Clear canvas with space background
    ctx.fillStyle = 'rgba(15, 26, 47, 0.1)';
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    // Draw gravity indicator
    ctx.fillStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.fillRect(20, 20, 200, 10);
    ctx.fillStyle = gravity === 0 ? '#87CEEB' : '#FC3D21';
    ctx.fillRect(20, 20, 200 * gravity, 10);
    
    ctx.fillStyle = 'white';
    ctx.font = '12px Arial';
    ctx.fillText(`Gravity: ${(gravity * 100).toFixed(0)}%`, 20, 15);
    
    // Draw objects
    objects.forEach(obj => {
      // Draw water droplets first (so they appear behind)
      if (obj.droplets && obj.droplets.length > 0) {
        obj.droplets.forEach(droplet => {
          ctx.save();
          ctx.translate(droplet.x, droplet.y);
          ctx.globalAlpha = droplet.life;
          ctx.fillStyle = 'rgba(135, 206, 235, 0.8)';
          ctx.beginPath();
          ctx.arc(0, 0, droplet.radius, 0, Math.PI * 2);
          ctx.fill();
          ctx.restore();
        });
      }

      // Draw main object
      ctx.save();
      ctx.translate(obj.x, obj.y);
      
      if (obj.type === 'coin') {
        ctx.rotate(obj.rotation);
        drawCoin(ctx, obj);
      } else if (obj.type === 'water') {
        drawWaterDrop(ctx, obj);
      } else if (obj.type === 'ball') {
        drawBall(ctx, obj);
      }
      
      ctx.restore();
    });
  }, [objects, gravity]);

  const update = useCallback(() => {
    if (!isRunning) return;

    const canvas = canvasRef.current;
    if (!canvas) return;

    const currentTime = Date.now();
    
    setObjects(prev => prev.map(obj => {
      const updatedObj = { ...obj };
      
      // Update water droplets (splash effects)
      if (updatedObj.droplets) {
        updatedObj.droplets = updatedObj.droplets.filter(droplet => {
          droplet.x += droplet.vx;
          droplet.y += droplet.vy;
          droplet.life -= droplet.decay;
          droplet.vy += gravity * 0.3;
          return droplet.life > 0;
        });
      }

      // Apply gravity (inverted for canvas coordinates)
      updatedObj.vy += gravity * 0.5;
      
      // Update position
      updatedObj.x += updatedObj.vx;
      updatedObj.y += updatedObj.vy;
      
      // Rotation for coins
      if (updatedObj.type === 'coin') {
        updatedObj.rotation += updatedObj.rotationSpeed;
      }
      
      // Check for collisions with walls
      let collided = false;
      
      if (updatedObj.x - updatedObj.radius < 0) {
        updatedObj.vx = Math.abs(updatedObj.vx) * 0.8;
        updatedObj.x = updatedObj.radius;
        collided = true;
      }
      if (updatedObj.x + updatedObj.radius > canvas.width) {
        updatedObj.vx = -Math.abs(updatedObj.vx) * 0.8;
        updatedObj.x = canvas.width - updatedObj.radius;
        collided = true;
      }
      
      if (updatedObj.y - updatedObj.radius < 0) {
        updatedObj.vy = Math.abs(updatedObj.vy) * 0.8;
        updatedObj.y = updatedObj.radius;
        collided = true;
      }
      if (updatedObj.y + updatedObj.radius > canvas.height) {
        updatedObj.vy = -Math.abs(updatedObj.vy) * 0.8;
        updatedObj.y = canvas.height - updatedObj.radius;
        collided = true;
      }

      // Create splash effect when water hits walls (only in gravity)
      if (collided && updatedObj.type === 'water' && gravity > 0.1 && currentTime - updatedObj.lastCollision > 500) {
        updatedObj.droplets = [...(updatedObj.droplets || []), ...createWaterSplash(updatedObj.x, updatedObj.y)];
        updatedObj.lastCollision = currentTime;
      }
      
      // Air resistance
      updatedObj.vx *= 0.995;
      updatedObj.vy *= 0.995;
      
      return updatedObj;
    }));
  }, [isRunning, gravity]);

  const animate = useCallback(() => {
    update();
    draw();
    animationRef.current = requestAnimationFrame(animate);
  }, [update, draw]);

  // Resize canvas
  const resizeCanvas = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const container = canvas.parentElement;
    if (container) {
      canvas.width = container.clientWidth;
      canvas.height = container.clientHeight;
    }
  }, []);

  useEffect(() => {
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    return () => window.removeEventListener('resize', resizeCanvas);
  }, [resizeCanvas]);

  useEffect(() => {
    animationRef.current = requestAnimationFrame(animate);
    return () => {
      if (animationRef.current) {
        cancelAnimationFrame(animationRef.current);
      }
    };
  }, [animate]);

  const showInfo = () => {
    alert(`🧪 Float a Coin - NASA Microgravity Experiment

This simulation shows how fluids and objects behave in weightlessness:

• Click anywhere to add objects
• Use "Multiple Drops" to create water clusters
• Adjust gravity from 0g (space) to 1g (Earth)
• Watch water droplets form perfect spheres in zero-g
• See splash effects when water hits surfaces with gravity
• Reset button returns objects to their starting positions

Try different objects and gravity levels to see the effects!`);
  };

  const gravityText = gravity === 0 ? '(Space)' : gravity === 1 ? '(Earth)' : '';

  return (
    <div className="min-h-screen p-4 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      {/* Header */}
      <motion.div 
        className="flex justify-between items-center mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Button
          onClick={onBack}
          variant="outline"
          className="border-white/30 text-[rgba(0,0,0,1)] hover:bg-white/10"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Mini Labs
        </Button>
        
        <div className="text-center">
          <h1 className="text-3xl font-bold text-red-400">Float a Coin</h1>
          <p className="text-blue-300">Fluids in Weightlessness - A NASA Microgravity Simulation</p>
        </div>
        
        <div className="w-32"></div>
      </motion.div>

      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-4 gap-6">
          {/* Main Simulation Area */}
          <div className="lg:col-span-3">
            <div className="relative bg-white/10 backdrop-blur-md border-white/20 border-2 rounded-2xl h-[500px] overflow-hidden">
              <canvas
                ref={canvasRef}
                onClick={handleCanvasClick}
                className="w-full h-full cursor-crosshair"
              />
              
              {/* Astronaut Display */}
              <div className="absolute bottom-4 right-4 w-32 text-center bg-black/50 p-3 rounded-lg">
                <div className="w-20 h-24 mx-auto relative flex items-center justify-center">
                  <img 
                    src={astronautImage} 
                    alt="Astronaut" 
                    className={`w-16 h-16 object-contain transition-all duration-500 ${
                      gravity === 0 ? 'scale-125 brightness-110' : 'scale-100 brightness-100'
                    }`}
                  />
                  {/* Health indicator */}
                  <div 
                    className={`absolute -top-2 -right-2 w-4 h-4 rounded-full transition-all duration-500 ${
                      gravity === 0 ? 'bg-orange-300 animate-pulse' : 'bg-orange-200'
                    }`}
                  />
                </div>
                <p className="text-white text-xs mt-2">Astronaut Health Monitor</p>
              </div>
            </div>
          </div>

          {/* Controls Panel */}
          <div className="lg:col-span-1">
            <Card className="p-6 bg-white/10 backdrop-blur-md border-white/20">
              {/* Gravity Control */}
              <div className="mb-6">
                <h3 className="text-red-400 font-bold mb-3">🌍 Gravity Control</h3>
                <input
                  type="range"
                  min="0"
                  max="100"
                  value={gravity * 100}
                  onChange={(e) => setGravity(Number(e.target.value) / 100)}
                  className="w-full mb-2"
                />
                <div className="text-blue-300 text-center font-bold">
                  {gravity.toFixed(2)}g {gravityText}
                </div>
              </div>

              {/* Add Objects */}
              <div className="mb-6">
                <h3 className="text-red-400 font-bold mb-3">🎯 Add Objects</h3>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    onClick={() => setSelectedObjectType('coin')}
                    className={`text-sm ${selectedObjectType === 'coin' ? 'bg-red-500' : 'bg-blue-600 hover:bg-red-500'}`}
                  >
                    🪙 Coin
                  </Button>
                  <Button
                    onClick={() => setSelectedObjectType('water')}
                    className={`text-sm ${selectedObjectType === 'water' ? 'bg-red-500' : 'bg-blue-600 hover:bg-red-500'}`}
                  >
                    💧 Water Drop
                  </Button>
                  <Button
                    onClick={() => setSelectedObjectType('ball')}
                    className={`text-sm ${selectedObjectType === 'ball' ? 'bg-red-500' : 'bg-blue-600 hover:bg-red-500'}`}
                  >
                    🔴 Rubber Ball
                  </Button>
                  <Button
                    onClick={() => setSelectedObjectType('multiple')}
                    className={`text-sm ${selectedObjectType === 'multiple' ? 'bg-red-500' : 'bg-blue-600 hover:bg-red-500'}`}
                  >
                    ✨ Multiple Drops
                  </Button>
                </div>
              </div>

              {/* Actions */}
              <div className="mb-6">
                <h3 className="text-red-400 font-bold mb-3">⚡ Actions</h3>
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    onClick={() => setIsRunning(!isRunning)}
                    className="text-sm bg-blue-600 hover:bg-blue-700"
                  >
                    {isRunning ? <Pause className="w-4 h-4" /> : <Play className="w-4 h-4" />}
                    {isRunning ? 'Pause' : 'Play'}
                  </Button>
                  <Button
                    onClick={resetSimulation}
                    className="text-sm bg-blue-600 hover:bg-blue-700"
                  >
                    <RotateCcw className="w-4 h-4" />
                    Reset
                  </Button>
                  <Button
                    onClick={clearAll}
                    className="text-sm bg-blue-600 hover:bg-blue-700"
                  >
                    <Trash2 className="w-4 h-4" />
                    Clear
                  </Button>
                  <Button
                    onClick={showInfo}
                    className="text-sm bg-blue-600 hover:bg-blue-700"
                  >
                    <Info className="w-4 h-4" />
                    Info
                  </Button>
                </div>
              </div>

              {/* Simulation Info */}
              <div>
                <h3 className="text-red-400 font-bold mb-3">📊 Simulation Info</h3>
                <div className="space-y-2 text-sm text-gray-300">
                  <div className="flex justify-between">
                    <span>Objects:</span>
                    <Badge className="bg-blue-600">{objectCount}</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Gravity:</span>
                    <Badge className="bg-blue-600">{gravity.toFixed(2)}g</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span>Status:</span>
                    <Badge className={isRunning ? "bg-green-600" : "bg-yellow-600"}>
                      {isRunning ? 'Running' : 'Paused'}
                    </Badge>
                  </div>
                </div>
              </div>
            </Card>
          </div>
        </div>

        {/* Educational Content */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="mt-8"
        >
          <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20">
            <h3 className="text-2xl font-bold text-white mb-6">🧬 The Science Behind Microgravity Fluids</h3>
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <Card className="p-4 bg-white/15 border-l-4 border-red-400">
                <h4 className="text-blue-300 font-bold mb-2">🪙 Why Objects Float</h4>
                <p className="text-gray-300 text-sm">In microgravity, there's no "up" or "down." Objects don't fall because gravity isn't pulling them toward a surface.</p>
              </Card>
              <Card className="p-4 bg-white/15 border-l-4 border-red-400">
                <h4 className="text-blue-300 font-bold mb-2">💧 Surface Tension Rules</h4>
                <p className="text-gray-300 text-sm">Without gravity, surface tension dominates. Water forms perfect spheres as it tries to minimize surface area.</p>
              </Card>
              <Card className="p-4 bg-white/15 border-l-4 border-red-400">
                <h4 className="text-blue-300 font-bold mb-2">💦 Water Behavior in Space</h4>
                <p className="text-gray-300 text-sm">Water droplets merge, bounce, and form larger spheres. In microgravity, they don't "splash" like on Earth.</p>
              </Card>
              <Card className="p-4 bg-white/15 border-l-4 border-red-400">
                <h4 className="text-blue-300 font-bold mb-2">👨‍🚀 Puffy Face Syndrome</h4>
                <p className="text-gray-300 text-sm">In space, body fluids redistribute upward, causing facial swelling, stuffy noses, and reduced leg volume.</p>
              </Card>
            </div>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}