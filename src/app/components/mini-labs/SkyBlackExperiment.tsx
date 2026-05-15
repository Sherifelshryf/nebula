import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'motion/react';
import { Button } from '../ui/button';
import { Card } from '../ui/card';
import { Badge } from '../ui/badge';
import { ChevronLeft, Play, RotateCcw, Pause, Sun, Moon, CloudRain, Droplets } from 'lucide-react';

interface SkyBlackExperimentProps {
  onBack: () => void;
}

interface Photon {
  x: number;
  y: number;
  vx: number;
  vy: number;
  wavelength: number;
  color: string;
  size: number;
  scattered: boolean;
  scatterCount: number;
  maxScatters: number;
  travelDistance: number;
  originalWavelength: number;
}

interface AirMolecule {
  x: number;
  y: number;
  size: number;
  type: 'molecule' | 'aerosol';
}

export function SkyBlackExperiment({ onBack }: SkyBlackExperimentProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const animationRef = useRef<number>();
  
  // Use refs for animation state to avoid re-render loops
  const photonsRef = useRef<Photon[]>([]);
  const airMoleculesRef = useRef<AirMolecule[]>([]);
  const aerosolsRef = useRef<AirMolecule[]>([]);
  const isRunningRef = useRef(true);
  
  // Display state (for UI updates)
  const [isRunning, setIsRunning] = useState(true);
  const [detailedView, setDetailedView] = useState(false);
  
  // Controls
  const [sunAltitude, setSunAltitude] = useState(45);
  const [airDensity, setAirDensity] = useState(60);
  const [aerosolDensity, setAerosolDensity] = useState(20);
  const [selectedWavelength, setSelectedWavelength] = useState(475);
  
  // Stats
  const [photonCount, setPhotonCount] = useState(0);
  const [scatterCount, setScatterCount] = useState(0);
  const [skyColor, setSkyColor] = useState("Deep blue");

  // Initialize canvas and atmosphere
  useEffect(() => {
    if (canvasRef.current) {
      const canvas = canvasRef.current;
      const container = canvas.parentElement;
      if (container) {
        canvas.width = container.clientWidth;
        canvas.height = container.clientHeight;
      }
      createAtmosphere();
      
      // Start animation loop
      const animate = () => {
        if (isRunningRef.current) {
          updateSimulation();
          drawScene();
        }
        animationRef.current = requestAnimationFrame(animate);
      };
      
      animationRef.current = requestAnimationFrame(animate);
      
      // Start natural light generation
      const lightInterval = setInterval(() => {
        if (isRunningRef.current && photonsRef.current.length < 200) {
          addPhotonsToSimulation(2, 'white');
        }
      }, 100);
      
      return () => {
        if (animationRef.current) {
          cancelAnimationFrame(animationRef.current);
        }
        clearInterval(lightInterval);
      };
    }
  }, []);

  // Create atmospheric particles
  const createAtmosphere = useCallback(() => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const newAirMolecules: AirMolecule[] = [];
    const newAerosols: AirMolecule[] = [];
    
    const moleculeCount = 1500 + (airDensity * 25);
    const aerosolCount = aerosolDensity * 10;
    
    // Air molecules (N2, O2)
    for (let i = 0; i < moleculeCount; i++) {
      newAirMolecules.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height * 0.8,
        size: 0.8 + Math.random() * 0.4,
        type: 'molecule'
      });
    }
    
    // Aerosols (dust, water droplets)
    for (let i = 0; i < aerosolCount; i++) {
      newAerosols.push({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height * 0.7,
        size: 1.5 + Math.random() * 3,
        type: 'aerosol'
      });
    }
    
    airMoleculesRef.current = newAirMolecules;
    aerosolsRef.current = newAerosols;
  }, [airDensity, aerosolDensity]);

  // Add photons to simulation (for manual button presses)
  const addPhotons = useCallback((count: number, type: string) => {
    addPhotonsToSimulation(count, type);
  }, [selectedWavelength, sunAltitude]);

  // Internal function to add photons to ref array
  const addPhotonsToSimulation = useCallback((count: number, type: string) => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const sunX = canvas.width / 2;
    const baseSunY = -30;
    const sunY = baseSunY + (sunAltitude / 90) * 100;
    
    const newPhotons: Photon[] = [];
    
    for (let i = 0; i < count; i++) {
      let wavelength: number;
      
      switch (type) {
        case 'white':
          wavelength = 380 + Math.random() * 370;
          break;
        case 'monochromatic':
          wavelength = selectedWavelength;
          break;
        case 'blue':
          wavelength = 450 + Math.random() * 50;
          break;
        case 'red':
          wavelength = 620 + Math.random() * 50;
          break;
        default:
          wavelength = 380 + Math.random() * 370;
      }
      
      const color = wavelengthToColor(wavelength);
      
      newPhotons.push({
        x: sunX + (Math.random() - 0.5) * 120,
        y: sunY,
        vx: (Math.random() - 0.5) * 1.5,
        vy: 1.2 + Math.random() * 0.8,
        wavelength: wavelength,
        color: color,
        size: type === 'monochromatic' ? 3 : 2,
        scattered: false,
        scatterCount: 0,
        maxScatters: calculateMaxScatters(wavelength),
        travelDistance: 0,
        originalWavelength: wavelength
      });
    }
    
    photonsRef.current = [...photonsRef.current, ...newPhotons];
  }, [selectedWavelength, sunAltitude]);

  // Convert wavelength to RGB color
  const wavelengthToColor = (wavelength: number): string => {
    let r, g, b;
    
    if (wavelength >= 380 && wavelength < 440) {
      r = -(wavelength - 440) / (440 - 380);
      g = 0;
      b = 1;
    } else if (wavelength >= 440 && wavelength < 490) {
      r = 0;
      g = (wavelength - 440) / (490 - 440);
      b = 1;
    } else if (wavelength >= 490 && wavelength < 510) {
      r = 0;
      g = 1;
      b = -(wavelength - 510) / (510 - 490);
    } else if (wavelength >= 510 && wavelength < 580) {
      r = (wavelength - 510) / (580 - 510);
      g = 1;
      b = 0;
    } else if (wavelength >= 580 && wavelength < 645) {
      r = 1;
      g = -(wavelength - 645) / (645 - 580);
      b = 0;
    } else {
      r = 1;
      g = 0;
      b = 0;
    }
    
    // Intensity correction
    let intensity = 1.0;
    if (wavelength >= 380 && wavelength < 420) {
      intensity = 0.3 + 0.7 * (wavelength - 380) / (420 - 380);
    } else if (wavelength >= 420 && wavelength < 700) {
      intensity = 1.0;
    } else if (wavelength >= 700 && wavelength < 750) {
      intensity = 0.3 + 0.7 * (750 - wavelength) / (750 - 700);
    }
    
    r = Math.floor(r * intensity * 255);
    g = Math.floor(g * intensity * 255);
    b = Math.floor(b * intensity * 255);
    
    return `rgb(${r}, ${g}, ${b})`;
  };

  const calculateMaxScatters = (wavelength: number): number => {
    return wavelength < 500 ? 2 + Math.floor((500 - wavelength) / 100) : 1;
  };

  const calculateScatteringCoefficient = (wavelength: number): number => {
    const baseWavelength = 550;
    const baseCoefficient = 4.83e-28;
    return baseCoefficient * Math.pow(baseWavelength / wavelength, 4);
  };

  const calculateScatteringProbability = (wavelength: number, particleType: string): number => {
    let baseProbability;
    
    if (particleType === 'molecule') {
      baseProbability = 0.02 * Math.pow(550 / wavelength, 4);
    } else {
      baseProbability = 0.05;
    }
    
    return baseProbability * (airDensity / 60);
  };

  // Update simulation state
  const updateSimulation = useCallback(() => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const scatteringParticles = [...airMoleculesRef.current, ...aerosolsRef.current];
    
    // Update photons
    const updatedPhotons = photonsRef.current.filter(photon => {
      // Update position
      photon.x += photon.vx;
      photon.y += photon.vy;
      photon.travelDistance += Math.sqrt(photon.vx * photon.vx + photon.vy * photon.vy);

      // Scattering logic
      if (!photon.scattered || photon.scatterCount < photon.maxScatters) {
        for (const particle of scatteringParticles) {
          const dx = photon.x - particle.x;
          const dy = photon.y - particle.y;
          const distance = Math.sqrt(dx * dx + dy * dy);
          const interactionDistance = particle.size + photon.size;
          
          if (distance < interactionDistance) {
            const scatteringProb = calculateScatteringProbability(photon.wavelength, particle.type);
            
            if (Math.random() < scatteringProb) {
              photon.scattered = true;
              photon.scatterCount++;
              
              // Change direction (isotropic scattering)
              const angle = Math.random() * Math.PI * 2;
              const speed = Math.sqrt(photon.vx * photon.vx + photon.vy * photon.vy);
              photon.vx = Math.cos(angle) * speed * 0.8;
              photon.vy = Math.sin(angle) * speed * 0.8;
              
              break;
            }
          }
        }
      }

      // Remove photons that leave the scene
      return !(photon.y > canvas.height + 50 || 
              photon.x < -50 || 
              photon.x > canvas.width + 50 ||
              photon.travelDistance > 1000);
    });
    
    photonsRef.current = updatedPhotons;
    
    // Update display stats (throttled)
    if (Math.random() < 0.1) { // Update stats only 10% of frames for performance
      setPhotonCount(updatedPhotons.length);
      setScatterCount(updatedPhotons.filter(p => p.scattered).length);
      
      // Update sky color description
      let newSkyColor = "Deep blue";
      if (sunAltitude > 75) newSkyColor = "Red sunset";
      else if (sunAltitude > 60) newSkyColor = "Orange sunset";
      else if (sunAltitude > 45) newSkyColor = "Blue";
      else if (sunAltitude > 30) newSkyColor = "Light blue";
      else newSkyColor = "Pale blue";
      setSkyColor(newSkyColor);
    }
  }, [sunAltitude]);

  // Draw the scene
  const drawScene = useCallback(() => {
    if (!canvasRef.current) return;
    
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    draw(ctx, canvas, photonsRef.current);
  }, [detailedView]);

  // Update refs when running state changes
  useEffect(() => {
    isRunningRef.current = isRunning;
  }, [isRunning]);

  // Recreate atmosphere when density changes
  useEffect(() => {
    createAtmosphere();
  }, [createAtmosphere]);

  // Draw the simulation
  const draw = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement, currentPhotons: Photon[]) => {
    // Clear canvas
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    
    // Draw sky background
    drawSkyBackground(ctx, canvas);
    
    // Draw sun
    drawSun(ctx, canvas);
    
    // Draw atmospheric particles if in detailed view
    if (detailedView) {
      drawAtmosphericParticles(ctx);
    }
    
    // Draw photons
    drawPhotons(ctx, currentPhotons);
    
    // Draw ground and horizon
    drawGround(ctx, canvas);
  };

  const drawSkyBackground = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
    
    if (sunAltitude > 70) {
      // Sunset colors
      gradient.addColorStop(0, '#FF6B35');
      gradient.addColorStop(0.3, '#FF8E53');
      gradient.addColorStop(0.6, '#4A6572');
      gradient.addColorStop(1, '#2C3E50');
    } else {
      // Calculate blue intensity based on scattered blue light
      const bluePhotons = photonsRef.current.filter(p => p.wavelength < 500 && p.scattered).length;
      const blueIntensity = Math.min(0.8, bluePhotons / 50);
      
      gradient.addColorStop(0, `rgba(30, 144, 255, ${0.3 + blueIntensity})`);
      gradient.addColorStop(0.5, `rgba(135, 206, 235, ${0.2 + blueIntensity * 0.6})`);
      gradient.addColorStop(1, `rgba(224, 247, 250, ${0.1})`);
    }
    
    ctx.fillStyle = gradient;
    ctx.fillRect(0, 0, canvas.width, canvas.height);
  };

  const drawSun = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    const sunX = canvas.width / 2;
    const baseSunY = -40;
    const sunY = baseSunY + (sunAltitude / 90) * 120;
    const sunRadius = 35;
    
    // Sun glow
    const glowGradient = ctx.createRadialGradient(sunX, sunY, 0, sunX, sunY, sunRadius * 2);
    
    if (sunAltitude > 70) {
      glowGradient.addColorStop(0, '#FF6B35');
      glowGradient.addColorStop(0.7, '#FF8E53');
      glowGradient.addColorStop(1, 'rgba(255, 141, 83, 0)');
    } else {
      glowGradient.addColorStop(0, '#FFD700');
      glowGradient.addColorStop(0.7, '#FFA500');
      glowGradient.addColorStop(1, 'rgba(255, 165, 0, 0)');
    }
    
    ctx.fillStyle = glowGradient;
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunRadius * 2, 0, Math.PI * 2);
    ctx.fill();
    
    // Sun core
    ctx.fillStyle = sunAltitude > 70 ? '#FF4500' : '#FFA500';
    ctx.beginPath();
    ctx.arc(sunX, sunY, sunRadius, 0, Math.PI * 2);
    ctx.fill();
  };

  const drawAtmosphericParticles = (ctx: CanvasRenderingContext2D) => {
    // Draw aerosols
    aerosolsRef.current.forEach(particle => {
      ctx.fillStyle = 'rgba(200, 200, 200, 0.1)';
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
    });
    
    // Draw air molecules
    airMoleculesRef.current.forEach(particle => {
      ctx.fillStyle = 'rgba(255, 255, 255, 0.03)';
      ctx.beginPath();
      ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
      ctx.fill();
    });
  };

  const drawPhotons = (ctx: CanvasRenderingContext2D, currentPhotons: Photon[]) => {
    currentPhotons.forEach(photon => {
      ctx.fillStyle = photon.color;
      ctx.globalAlpha = photon.scattered ? 0.8 : 0.6;
      
      ctx.beginPath();
      ctx.arc(photon.x, photon.y, photon.size, 0, Math.PI * 2);
      ctx.fill();
      
      // Add glow for recently scattered photons
      if (photon.scattered && photon.scatterCount === 1) {
        const glow = ctx.createRadialGradient(photon.x, photon.y, 0, photon.x, photon.y, photon.size * 3);
        glow.addColorStop(0, photon.color);
        glow.addColorStop(1, 'rgba(255, 255, 255, 0)');
        
        ctx.fillStyle = glow;
        ctx.beginPath();
        ctx.arc(photon.x, photon.y, photon.size * 3, 0, Math.PI * 2);
        ctx.fill();
      }
      
      ctx.globalAlpha = 1.0;
    });
  };

  const drawGround = (ctx: CanvasRenderingContext2D, canvas: HTMLCanvasElement) => {
    const groundHeight = canvas.height * 0.15;
    const groundY = canvas.height - groundHeight;
    
    // Ground
    ctx.fillStyle = sunAltitude > 70 ? '#5D4037' : '#388E3C';
    ctx.fillRect(0, groundY, canvas.width, groundHeight);
    
    // Horizon line
    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 1;
    ctx.beginPath();
    ctx.moveTo(0, groundY);
    ctx.lineTo(canvas.width, groundY);
    ctx.stroke();
  };

  // Control handlers
  const togglePlay = () => {
    setIsRunning(!isRunning);
  };

  const resetSimulation = () => {
    photonsRef.current = [];
    createAtmosphere();
    setPhotonCount(0);
    setScatterCount(0);
  };

  const clearPhotons = () => {
    photonsRef.current = [];
    setPhotonCount(0);
    setScatterCount(0);
  };

  // Calculate scattering metrics
  const scatteringCoeff = calculateScatteringCoefficient(selectedWavelength);
  const redCoeff = calculateScatteringCoefficient(650);
  const scatteringRatio = (scatteringCoeff / redCoeff).toFixed(1);
  
  // Get density display value
  const densityValue = (1.225 * airDensity / 60).toFixed(3);
  
  // Get aerosol level
  let aerosolLevel = "Low";
  if (aerosolDensity > 66) aerosolLevel = "High";
  else if (aerosolDensity > 33) aerosolLevel = "Medium";

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8 max-w-7xl">
        {/* Header */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Button
            onClick={onBack}
            variant="outline"
            className="mb-6 border-purple-400/50 text-black hover:bg-purple-600/20 hover:border-purple-300"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back to Mini-Labs
          </Button>

          <div className="text-center">
            <h1 className="text-4xl font-bold text-blue-300 mb-2">
              Atmospheric Scattering Simulation
            </h1>
            <p className="text-xl text-gray-300 mb-4">
              Rayleigh Scattering and Sky Color Phenomena
            </p>
            <Badge className="bg-blue-500/20 text-blue-300 px-4 py-2">
              ⏱️ Interactive Physics Simulation
            </Badge>
          </div>
        </motion.div>

        {/* Main Simulation Container */}
        <div className="grid lg:grid-cols-3 gap-8">
          {/* Visualization */}
          <div className="lg:col-span-2">
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
            >
              <Card className="p-6 bg-black/50 backdrop-blur-md border-white/20 relative">
                <div className="relative h-[600px] rounded-lg overflow-hidden bg-black">
                  <canvas
                    ref={canvasRef}
                    className="w-full h-full"
                  />
                  
                  {/* Status Display */}
                  <div className="absolute top-4 left-4 bg-black/70 backdrop-blur-sm p-4 rounded-lg border border-white/10">
                    <div className="text-white text-sm space-y-2">
                      <div className="flex justify-between min-w-[200px]">
                        <span>Photons in simulation:</span>
                        <span className="text-blue-300">{photonCount}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Scattering events:</span>
                        <span className="text-green-300">{scatterCount}</span>
                      </div>
                      <div className="flex justify-between">
                        <span>Current sky color:</span>
                        <span className="text-yellow-300">{skyColor}</span>
                      </div>
                    </div>
                  </div>
                </div>
              </Card>
            </motion.div>
          </div>

          {/* Control Panel */}
          <div className="space-y-6">
            {/* Light Source Configuration */}
            <Card className="p-6 bg-white/10 backdrop-blur-md border-white/20">
              <h3 className="text-lg font-bold text-blue-300 mb-4 uppercase tracking-wide">
                Light Source Configuration
              </h3>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300 text-sm">Solar altitude</span>
                    <span className="text-white text-sm">{sunAltitude}°</span>
                  </div>
                  <input
                    type="range"
                    min="5"
                    max="85"
                    value={sunAltitude}
                    onChange={(e) => setSunAltitude(parseInt(e.target.value))}
                    className="w-full h-1 bg-blue-400/20 rounded appearance-none cursor-pointer slider"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-2">
                  <Button
                    onClick={() => addPhotons(15, 'white')}
                    size="sm"
                    className="bg-blue-600/30 hover:bg-blue-600/50 text-blue-100 border-blue-400/30"
                  >
                    White light
                  </Button>
                  <Button
                    onClick={() => addPhotons(10, 'monochromatic')}
                    size="sm"
                    className="bg-purple-600/30 hover:bg-purple-600/50 text-purple-100 border-purple-400/30"
                  >
                    Monochromatic
                  </Button>
                  <Button
                    onClick={() => addPhotons(10, 'blue')}
                    size="sm"
                    className="bg-blue-600/30 hover:bg-blue-600/50 text-blue-100 border-blue-400/30"
                  >
                    Blue spectrum
                  </Button>
                  <Button
                    onClick={() => addPhotons(10, 'red')}
                    size="sm"
                    className="bg-red-600/30 hover:bg-red-600/50 text-red-100 border-red-400/30"
                  >
                    Red spectrum
                  </Button>
                </div>
              </div>
            </Card>

            {/* Atmospheric Conditions */}
            <Card className="p-6 bg-white/10 backdrop-blur-md border-white/20">
              <h3 className="text-lg font-bold text-blue-300 mb-4 uppercase tracking-wide">
                Atmospheric Conditions
              </h3>
              
              <div className="space-y-4">
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300 text-sm">Air density</span>
                    <span className="text-white text-sm">{densityValue} kg/m³</span>
                  </div>
                  <input
                    type="range"
                    min="20"
                    max="100"
                    value={airDensity}
                    onChange={(e) => {
                      setAirDensity(parseInt(e.target.value));
                      createAtmosphere();
                    }}
                    className="w-full h-1 bg-blue-400/20 rounded appearance-none cursor-pointer"
                  />
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300 text-sm">Aerosol concentration</span>
                    <span className="text-white text-sm">{aerosolLevel}</span>
                  </div>
                  <input
                    type="range"
                    min="0"
                    max="100"
                    value={aerosolDensity}
                    onChange={(e) => {
                      setAerosolDensity(parseInt(e.target.value));
                      createAtmosphere();
                    }}
                    className="w-full h-1 bg-blue-400/20 rounded appearance-none cursor-pointer"
                  />
                </div>
              </div>
            </Card>

            {/* Wavelength Analysis */}
            <Card className="p-6 bg-white/10 backdrop-blur-md border-white/20">
              <h3 className="text-lg font-bold text-blue-300 mb-4 uppercase tracking-wide">
                Wavelength Analysis
              </h3>
              
              <div className="space-y-4">
                {/* Spectrum Display */}
                <div className="h-10 rounded-lg relative spectrum-gradient">
                  <div 
                    className="absolute top-0 w-0.5 h-full bg-white"
                    style={{
                      left: `${((selectedWavelength - 380) / (750 - 380)) * 100}%`,
                      transform: 'translateX(-1px)'
                    }}
                  />
                </div>
                
                <div>
                  <div className="flex justify-between mb-2">
                    <span className="text-gray-300 text-sm">Wavelength</span>
                    <span className="text-white text-sm">{selectedWavelength} nm</span>
                  </div>
                  <input
                    type="range"
                    min="380"
                    max="750"
                    value={selectedWavelength}
                    onChange={(e) => setSelectedWavelength(parseInt(e.target.value))}
                    className="w-full h-1 bg-blue-400/20 rounded appearance-none cursor-pointer"
                  />
                </div>
                
                <div className="grid grid-cols-2 gap-4 mt-4">
                  <div className="text-center p-3 bg-white/5 rounded-lg">
                    <div className="text-lg font-bold text-blue-300">{scatteringCoeff.toExponential(2)}</div>
                    <div className="text-xs text-gray-400 uppercase tracking-wide">Scattering coefficient</div>
                  </div>
                  <div className="text-center p-3 bg-white/5 rounded-lg">
                    <div className="text-lg font-bold text-blue-300">{scatteringRatio}x</div>
                    <div className="text-xs text-gray-400 uppercase tracking-wide">vs red light</div>
                  </div>
                </div>
              </div>
            </Card>

            {/* Simulation Control */}
            <Card className="p-6 bg-white/10 backdrop-blur-md border-white/20">
              <h3 className="text-lg font-bold text-blue-300 mb-4 uppercase tracking-wide">
                Simulation Control
              </h3>
              
              <div className="grid grid-cols-2 gap-3">
                <Button
                  onClick={togglePlay}
                  className={`${isRunning ? 'bg-red-600/30 hover:bg-red-600/50 text-red-100 border-red-400/30' : 'bg-green-600/30 hover:bg-green-600/50 text-green-100 border-green-400/30'}`}
                >
                  {isRunning ? (
                    <>
                      <Pause className="w-4 h-4 mr-2" />
                      Pause
                    </>
                  ) : (
                    <>
                      <Play className="w-4 h-4 mr-2" />
                      Resume
                    </>
                  )}
                </Button>
                <Button
                  onClick={resetSimulation}
                  className="bg-yellow-600/30 hover:bg-yellow-600/50 text-yellow-100 border-yellow-400/30"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Reset
                </Button>
                <Button
                  onClick={clearPhotons}
                  className="bg-gray-600/30 hover:bg-gray-600/50 text-gray-100 border-gray-400/30"
                >
                  Clear photons
                </Button>
                <Button
                  onClick={() => setDetailedView(!detailedView)}
                  className="bg-purple-600/30 hover:bg-purple-600/50 text-purple-100 border-purple-400/30"
                >
                  {detailedView ? 'Standard view' : 'Detailed view'}
                </Button>
              </div>
            </Card>
          </div>
        </div>

        {/* Science Information Panel */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mt-8"
        >
          <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20">
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
              <div className="bg-white/5 p-6 rounded-lg border-l-4 border-blue-400">
                <h4 className="text-blue-300 font-bold mb-3 text-lg">Rayleigh Scattering</h4>
                <p className="text-gray-300 text-sm leading-relaxed mb-3">
                  The scattering of light by particles much smaller than the wavelength of light. 
                  Intensity is proportional to 1/λ⁴, making blue light scatter ~4.7 times more than red light.
                </p>
                <div className="font-mono text-white bg-black/30 p-2 rounded text-sm">
                  I_scatter ∝ 1 / λ⁴
                </div>
              </div>
              
              <div className="bg-white/5 p-6 rounded-lg border-l-4 border-green-400">
                <h4 className="text-green-300 font-bold mb-3 text-lg">Sky Color Mechanism</h4>
                <p className="text-gray-300 text-sm leading-relaxed">
                  During daytime, scattered blue light from all directions reaches the observer, 
                  creating the blue sky appearance. Direct sunlight appears slightly yellow due to blue light removal.
                </p>
              </div>
              
              <div className="bg-white/5 p-6 rounded-lg border-l-4 border-orange-400">
                <h4 className="text-orange-300 font-bold mb-3 text-lg">Sunset Phenomenon</h4>
                <p className="text-gray-300 text-sm leading-relaxed">
                  At low sun angles, light travels through more atmosphere. Most blue light is scattered away, 
                  leaving predominantly red and orange wavelengths to reach the observer.
                </p>
              </div>
              
              <div className="bg-white/5 p-6 rounded-lg border-l-4 border-purple-400">
                <h4 className="text-purple-300 font-bold mb-3 text-lg">Atmospheric Optics</h4>
                <p className="text-gray-300 text-sm leading-relaxed">
                  The atmosphere acts as a giant prism. At zenith, light travels ~8 km equivalent atmosphere. 
                  At horizon, this increases to ~300 km, dramatically increasing scattering.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      </div>

      {/* Custom styles */}
      <style>{`
        .spectrum-gradient {
          background: linear-gradient(90deg, #8b0000, #ff0000, #ff4500, #ffa500, #ffff00, #adff2f, #00ff00, #00fa9a, #00ced1, #1e90ff, #0000ff, #4b0082, #8a2be2);
        }
        
        input[type="range"] {
          -webkit-appearance: none;
        }
        
        input[type="range"]::-webkit-slider-thumb {
          -webkit-appearance: none;
          width: 16px;
          height: 16px;
          background: #64b5f6;
          border-radius: 50%;
          cursor: pointer;
        }
        
        input[type="range"]::-moz-range-thumb {
          width: 16px;
          height: 16px;
          background: #64b5f6;
          border-radius: 50%;
          cursor: pointer;
          border: none;
        }
      `}</style>
    </div>
  );
}