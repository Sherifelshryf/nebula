import { useEffect, useRef, useState } from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Slider } from './ui/slider';
import { ArrowLeft, RotateCcw, Info, Waves, Weight, Beaker } from 'lucide-react';
import * as THREE from 'three';

interface ThreeJSNBLSimulatorProps {
  onBack: () => void;
  onComplete?: (score: number) => void;
}

export function ThreeJSNBLSimulator({ onBack, onComplete }: ThreeJSNBLSimulatorProps) {
  const mountRef = useRef<HTMLDivElement>(null);
  const sceneRef = useRef<THREE.Scene | null>(null);
  const rendererRef = useRef<THREE.WebGLRenderer | null>(null);
  const cameraRef = useRef<THREE.PerspectiveCamera | null>(null);
  const diverRef = useRef<THREE.Group | null>(null);
  const animationIdRef = useRef<number>();

  // Simulation state
  const [diverWeight, setDiverWeight] = useState(70);
  const [waterDensity, setWaterDensity] = useState(1000);
  const [status, setStatus] = useState('Neutrally Buoyant');
  const [showInfo, setShowInfo] = useState(false);

  // Simulation constants
  const diverVolume = 0.07; // m³
  const gravity = 9.81;
  const maxDepth = 2.5;

  // Calculate buoyancy status
  const calculateBuoyancy = () => {
    const buoyantForce = waterDensity * gravity * diverVolume;
    const weightForce = diverWeight * gravity;
    const netForce = buoyantForce - weightForce;
    
    if (Math.abs(netForce) < 5) {
      return { status: 'Neutrally Buoyant', color: 'from-green-500 to-emerald-500', force: netForce };
    } else if (netForce > 0) {
      return { status: 'Floating', color: 'from-blue-500 to-cyan-500', force: netForce };
    } else {
      return { status: 'Sinking', color: 'from-red-500 to-orange-500', force: netForce };
    }
  };

  // Initialize Three.js scene
  useEffect(() => {
    if (!mountRef.current) return;

    // Scene setup
    const scene = new THREE.Scene();
    scene.background = new THREE.Color(0x001133);
    scene.fog = new THREE.Fog(0x001133, 10, 50);
    sceneRef.current = scene;

    // Camera setup
    const camera = new THREE.PerspectiveCamera(
      75, 
      mountRef.current.clientWidth / mountRef.current.clientHeight, 
      0.1, 
      1000
    );
    camera.position.set(0, 0, 8);
    cameraRef.current = camera;

    // Renderer setup
    const renderer = new THREE.WebGLRenderer({ 
      antialias: true,
      alpha: true 
    });
    renderer.setSize(mountRef.current.clientWidth, mountRef.current.clientHeight);
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    mountRef.current.appendChild(renderer.domElement);
    rendererRef.current = renderer;

    // Lighting setup
    const ambientLight = new THREE.AmbientLight(0x4080ff, 0.4);
    scene.add(ambientLight);

    const directionalLight = new THREE.DirectionalLight(0x80ccff, 1.2);
    directionalLight.position.set(10, 10, 5);
    directionalLight.castShadow = true;
    directionalLight.shadow.mapSize.width = 2048;
    directionalLight.shadow.mapSize.height = 2048;
    directionalLight.shadow.camera.near = 0.5;
    directionalLight.shadow.camera.far = 50;
    directionalLight.shadow.camera.left = -10;
    directionalLight.shadow.camera.right = 10;
    directionalLight.shadow.camera.top = 10;
    directionalLight.shadow.camera.bottom = -10;
    scene.add(directionalLight);

    // Pool lights
    const poolLight1 = new THREE.PointLight(0x4080ff, 0.8, 20);
    poolLight1.position.set(-3, 3, 2);
    scene.add(poolLight1);

    const poolLight2 = new THREE.PointLight(0x4080ff, 0.8, 20);
    poolLight2.position.set(3, 3, 2);
    scene.add(poolLight2);

    // Create water tank
    const waterGeometry = new THREE.BoxGeometry(8, 6, 8);
    const waterMaterial = new THREE.MeshPhongMaterial({
      color: 0x2080ff,
      transparent: true,
      opacity: 0.3,
      side: THREE.DoubleSide
    });
    const water = new THREE.Mesh(waterGeometry, waterMaterial);
    water.position.y = 0;
    water.receiveShadow = true;
    scene.add(water);

    // Water surface
    const surfaceGeometry = new THREE.PlaneGeometry(8, 8);
    const surfaceMaterial = new THREE.MeshPhongMaterial({
      color: 0x4080ff,
      transparent: true,
      opacity: 0.6
    });
    const surface = new THREE.Mesh(surfaceGeometry, surfaceMaterial);
    surface.rotation.x = -Math.PI / 2;
    surface.position.y = 3;
    scene.add(surface);

    // Pool floor with grid
    const floorGeometry = new THREE.PlaneGeometry(8, 8);
    const floorMaterial = new THREE.MeshLambertMaterial({ 
      color: 0x336699,
      transparent: true,
      opacity: 0.8 
    });
    const floor = new THREE.Mesh(floorGeometry, floorMaterial);
    floor.rotation.x = -Math.PI / 2;
    floor.position.y = -3;
    floor.receiveShadow = true;
    scene.add(floor);

    // Grid lines
    const gridHelper = new THREE.GridHelper(8, 16, 0x4080ff, 0x4080ff);
    gridHelper.position.y = -3;
    gridHelper.material.transparent = true;
    gridHelper.material.opacity = 0.4;
    scene.add(gridHelper);

    // Pool walls
    const wallMaterial = new THREE.MeshLambertMaterial({ 
      color: 0x445566,
      transparent: true,
      opacity: 0.3 
    });

    // Create walls
    const walls = [
      { size: [8, 6, 0.2], pos: [0, 0, 4] },  // Front
      { size: [8, 6, 0.2], pos: [0, 0, -4] }, // Back
      { size: [0.2, 6, 8], pos: [4, 0, 0] },  // Right
      { size: [0.2, 6, 8], pos: [-4, 0, 0] }  // Left
    ];

    walls.forEach(wall => {
      const geometry = new THREE.BoxGeometry(wall.size[0], wall.size[1], wall.size[2]);
      const mesh = new THREE.Mesh(geometry, wallMaterial);
      mesh.position.set(wall.pos[0], wall.pos[1], wall.pos[2]);
      mesh.receiveShadow = true;
      scene.add(mesh);
    });

    // Create enhanced diver
    const diverGroup = new THREE.Group();

    // Main body (capsule-like)
    const bodyGeometry = new THREE.CapsuleGeometry(0.4, 1.2);
    const bodyMaterial = new THREE.MeshStandardMaterial({ 
      color: 0xf0f0f0,
      metalness: 0.1,
      roughness: 0.8
    });
    const body = new THREE.Mesh(bodyGeometry, bodyMaterial);
    body.castShadow = true;
    diverGroup.add(body);

    // Helmet
    const helmetGeometry = new THREE.SphereGeometry(0.35);
    const helmetMaterial = new THREE.MeshStandardMaterial({ 
      color: 0xe0e0ff,
      transparent: true,
      opacity: 0.9,
      metalness: 0.3,
      roughness: 0.1
    });
    const helmet = new THREE.Mesh(helmetGeometry, helmetMaterial);
    helmet.position.y = 0.8;
    helmet.castShadow = true;
    diverGroup.add(helmet);

    // Visor (dark glass)
    const visorGeometry = new THREE.SphereGeometry(0.25);
    const visorMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x111133,
      transparent: true,
      opacity: 0.7,
      metalness: 0.8,
      roughness: 0.1
    });
    const visor = new THREE.Mesh(visorGeometry, visorMaterial);
    visor.position.set(0, 0.8, 0.15);
    visor.scale.z = 0.7;
    diverGroup.add(visor);

    // Reflection on visor
    const reflectionGeometry = new THREE.SphereGeometry(0.1);
    const reflectionMaterial = new THREE.MeshStandardMaterial({ 
      color: 0xffffff,
      transparent: true,
      opacity: 0.6,
      emissive: 0x444444
    });
    const reflection = new THREE.Mesh(reflectionGeometry, reflectionMaterial);
    reflection.position.set(-0.1, 0.9, 0.3);
    diverGroup.add(reflection);

    // PLSS Backpack
    const plssGeometry = new THREE.BoxGeometry(0.6, 0.8, 0.25);
    const plssMaterial = new THREE.MeshStandardMaterial({ 
      color: 0x333333,
      metalness: 0.6,
      roughness: 0.4
    });
    const plss = new THREE.Mesh(plssGeometry, plssMaterial);
    plss.position.set(0, 0.2, -0.4);
    plss.castShadow = true;
    diverGroup.add(plss);

    // Arms
    const armGeometry = new THREE.CapsuleGeometry(0.15, 0.8);
    const leftArm = new THREE.Mesh(armGeometry, bodyMaterial);
    leftArm.position.set(-0.6, 0.1, 0);
    leftArm.rotation.z = Math.PI / 6;
    leftArm.castShadow = true;
    diverGroup.add(leftArm);

    const rightArm = new THREE.Mesh(armGeometry, bodyMaterial);
    rightArm.position.set(0.6, 0.1, 0);
    rightArm.rotation.z = -Math.PI / 6;
    rightArm.castShadow = true;
    diverGroup.add(rightArm);

    // Legs
    const legGeometry = new THREE.CapsuleGeometry(0.18, 0.9);
    const leftLeg = new THREE.Mesh(legGeometry, bodyMaterial);
    leftLeg.position.set(-0.2, -0.8, 0);
    leftLeg.castShadow = true;
    diverGroup.add(leftLeg);

    const rightLeg = new THREE.Mesh(legGeometry, bodyMaterial);
    rightLeg.position.set(0.2, -0.8, 0);
    rightLeg.castShadow = true;
    diverGroup.add(rightLeg);

    // Suit lights
    const lightGeometry = new THREE.SphereGeometry(0.08);
    const lightMaterial = new THREE.MeshStandardMaterial({ 
      color: 0xffff00,
      emissive: 0xaaaa00,
      emissiveIntensity: 0.5
    });
    
    const leftLight = new THREE.Mesh(lightGeometry, lightMaterial);
    leftLight.position.set(-0.25, 0.3, 0.35);
    diverGroup.add(leftLight);

    const rightLight = new THREE.Mesh(lightGeometry, lightMaterial);
    rightLight.position.set(0.25, 0.3, 0.35);
    diverGroup.add(rightLight);

    // Add light sources for suit lights
    const leftLightSource = new THREE.PointLight(0xffff00, 0.5, 5);
    leftLightSource.position.set(-0.25, 0.3, 0.35);
    diverGroup.add(leftLightSource);

    const rightLightSource = new THREE.PointLight(0xffff00, 0.5, 5);
    rightLightSource.position.set(0.25, 0.3, 0.35);
    diverGroup.add(rightLightSource);

    // Equipment details
    const equipGeometry = new THREE.BoxGeometry(0.15, 0.1, 0.1);
    const equipMaterial = new THREE.MeshStandardMaterial({ color: 0x666666 });
    
    for (let i = 0; i < 3; i++) {
      const equip = new THREE.Mesh(equipGeometry, equipMaterial);
      equip.position.set(-0.2 + i * 0.2, 0.5, 0.35);
      diverGroup.add(equip);
    }

    diverGroup.position.y = 0;
    scene.add(diverGroup);
    diverRef.current = diverGroup;

    // Bubble system
    const bubbles: THREE.Mesh[] = [];
    const bubbleGeometry = new THREE.SphereGeometry(0.02, 8, 8);
    const bubbleMaterial = new THREE.MeshPhongMaterial({
      color: 0x88ccff,
      transparent: true,
      opacity: 0.6
    });

    for (let i = 0; i < 20; i++) {
      const bubble = new THREE.Mesh(bubbleGeometry, bubbleMaterial);
      bubble.position.set(
        (Math.random() - 0.5) * 6,
        Math.random() * 6 - 3,
        (Math.random() - 0.5) * 6
      );
      bubbles.push(bubble);
      scene.add(bubble);
    }

    // Animation loop
    const animate = () => {
      const buoyancy = calculateBuoyancy();
      const netForce = buoyancy.force;
      
      if (diverRef.current) {
        // Update diver position based on buoyancy
        diverRef.current.position.y += netForce * 0.0008;
        diverRef.current.position.y = Math.max(
          Math.min(diverRef.current.position.y, maxDepth), 
          -maxDepth
        );

        // Add slight rotation based on movement
        diverRef.current.rotation.z = Math.sin(Date.now() * 0.001) * 0.02;
        diverRef.current.rotation.x = Math.cos(Date.now() * 0.0015) * 0.01;
      }

      // Animate bubbles
      bubbles.forEach(bubble => {
        bubble.position.y += 0.01;
        if (bubble.position.y > 3) {
          bubble.position.y = -3;
          bubble.position.x = (Math.random() - 0.5) * 6;
          bubble.position.z = (Math.random() - 0.5) * 6;
        }
      });

      // Gentle camera movement
      if (cameraRef.current) {
        cameraRef.current.position.x = Math.sin(Date.now() * 0.0005) * 0.5;
        cameraRef.current.position.y = Math.cos(Date.now() * 0.0003) * 0.3;
        cameraRef.current.lookAt(0, 0, 0);
      }

      if (rendererRef.current && sceneRef.current && cameraRef.current) {
        rendererRef.current.render(sceneRef.current, cameraRef.current);
      }
      
      animationIdRef.current = requestAnimationFrame(animate);
    };

    animate();

    // Handle resize
    const handleResize = () => {
      if (mountRef.current && cameraRef.current && rendererRef.current) {
        const width = mountRef.current.clientWidth;
        const height = mountRef.current.clientHeight;
        
        cameraRef.current.aspect = width / height;
        cameraRef.current.updateProjectionMatrix();
        rendererRef.current.setSize(width, height);
      }
    };

    window.addEventListener('resize', handleResize);

    return () => {
      window.removeEventListener('resize', handleResize);
      if (animationIdRef.current) {
        cancelAnimationFrame(animationIdRef.current);
      }
      if (mountRef.current && rendererRef.current) {
        mountRef.current.removeChild(rendererRef.current.domElement);
      }
    };
  }, []);

  // Update status when parameters change
  useEffect(() => {
    const buoyancy = calculateBuoyancy();
    setStatus(buoyancy.status);
  }, [diverWeight, waterDensity]);

  const resetSimulation = () => {
    setDiverWeight(70);
    setWaterDensity(1000);
    if (diverRef.current) {
      diverRef.current.position.y = 0;
    }
  };

  const buoyancy = calculateBuoyancy();

  return (
    <div className="min-h-screen p-4">
      {/* Header */}
      <motion.div
        className="flex justify-between items-center mb-6 max-w-7xl mx-auto"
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
          <h1 className="text-3xl font-bold text-white mb-2">
            🌊 3D Neutral Buoyancy Lab Simulator
          </h1>
          <p className="text-gray-300">Interactive Physics-Based Training Environment</p>
        </div>

        <Button
          onClick={() => setShowInfo(!showInfo)}
          variant="outline"
          className="border-white/30 text-white hover:bg-white/10"
        >
          <Info className="w-4 h-4" />
        </Button>
      </motion.div>

      {/* Info Panel */}
      {showInfo && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-7xl mx-auto mb-6"
        >
          <Card className="p-6 bg-blue-500/20 backdrop-blur-md border-blue-400/30">
            <h3 className="text-white font-bold mb-3 flex items-center gap-2">
              <Info className="w-5 h-5" />
              About Neutral Buoyancy
            </h3>
            <div className="grid md:grid-cols-2 gap-4 text-gray-300">
              <div>
                <p className="mb-3">
                  <strong>Neutral buoyancy</strong> occurs when the buoyant force equals the weight force, 
                  causing the diver to neither sink nor float.
                </p>
                <p>
                  NASA uses the Neutral Buoyancy Laboratory (NBL) to train astronauts for spacewalks 
                  by simulating the weightless environment of space underwater.
                </p>
              </div>
              <div>
                <h4 className="font-bold mb-2">Physics Formula:</h4>
                <ul className="space-y-1 text-sm">
                  <li>• Buoyant Force = Water Density × Volume × Gravity</li>
                  <li>• Weight Force = Mass × Gravity</li>
                  <li>• Net Force = Buoyant Force - Weight Force</li>
                </ul>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      <div className="max-w-7xl mx-auto grid lg:grid-cols-4 gap-6">
        {/* Controls Panel */}
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="lg:col-span-1 space-y-4"
        >
          <Card className="p-6 bg-white/10 backdrop-blur-md border-white/20">
            <h3 className="text-white font-bold mb-6 flex items-center gap-2">
              <Beaker className="w-5 h-5" />
              Simulation Controls
            </h3>

            {/* Diver Weight Control */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between items-center">
                <label className="text-gray-300 flex items-center gap-2">
                  <Weight className="w-4 h-4" />
                  Diver Weight
                </label>
                <Badge className="bg-orange-500/20 text-orange-300">
                  {diverWeight} kg
                </Badge>
              </div>
              <Slider
                value={[diverWeight]}
                onValueChange={(value) => setDiverWeight(value[0])}
                min={50}
                max={120}
                step={1}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-400">
                <span>50 kg</span>
                <span>85 kg (avg)</span>
                <span>120 kg</span>
              </div>
            </div>

            {/* Water Density Control */}
            <div className="space-y-3 mb-6">
              <div className="flex justify-between items-center">
                <label className="text-gray-300 flex items-center gap-2">
                  <Waves className="w-4 h-4" />
                  Water Density
                </label>
                <Badge className="bg-blue-500/20 text-blue-300">
                  {waterDensity} kg/m³
                </Badge>
              </div>
              <Slider
                value={[waterDensity]}
                onValueChange={(value) => setWaterDensity(value[0])}
                min={950}
                max={1050}
                step={5}
                className="w-full"
              />
              <div className="flex justify-between text-xs text-gray-400">
                <span>950 kg/m³</span>
                <span>1000 kg/m³ (water)</span>
                <span>1050 kg/m³</span>
              </div>
            </div>

            {/* Reset Button */}
            <Button
              onClick={resetSimulation}
              className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset Simulation
            </Button>
          </Card>

          {/* Status Display */}
          <Card className="p-6 bg-white/10 backdrop-blur-md border-white/20">
            <h3 className="text-white font-bold mb-4">Buoyancy Status</h3>
            
            <div className="text-center mb-4">
              <Badge 
                className={`text-lg px-4 py-2 bg-gradient-to-r ${buoyancy.color} text-white border-0`}
              >
                {status}
              </Badge>
            </div>

            <div className="space-y-3 text-sm">
              <div className="flex justify-between">
                <span className="text-gray-300">Buoyant Force:</span>
                <span className="text-cyan-300">
                  {(waterDensity * gravity * diverVolume).toFixed(1)} N
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-gray-300">Weight Force:</span>
                <span className="text-orange-300">
                  {(diverWeight * gravity).toFixed(1)} N
                </span>
              </div>
              <div className="flex justify-between border-t border-white/20 pt-2">
                <span className="text-gray-300">Net Force:</span>
                <span className={`font-bold ${
                  Math.abs(buoyancy.force) < 5 ? 'text-green-300' :
                  buoyancy.force > 0 ? 'text-blue-300' : 'text-red-300'
                }`}>
                  {buoyancy.force > 0 ? '+' : ''}{buoyancy.force.toFixed(1)} N
                </span>
              </div>
            </div>

            <div className="mt-4 p-3 rounded-lg bg-white/5">
              <p className="text-xs text-gray-400">
                {status === 'Neutrally Buoyant' 
                  ? '✓ Perfect balance achieved! The astronaut maintains depth without effort.'
                  : status === 'Floating'
                  ? '↑ Diver rises to the surface due to positive buoyancy.'
                  : '↓ Diver sinks to the bottom due to negative buoyancy.'
                }
              </p>
            </div>
          </Card>
        </motion.div>

        {/* 3D Simulation View */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          className="lg:col-span-3"
        >
          <Card className="p-0 bg-slate-900/80 backdrop-blur-md border-slate-700 overflow-hidden">
            <div 
              ref={mountRef} 
              className="w-full h-[600px] rounded-lg overflow-hidden"
              style={{ background: 'linear-gradient(to bottom, #001133, #002266)' }}
            />
            
            {/* Overlay Controls */}
            <div className="absolute top-4 right-4 space-y-2">
              <div className="text-right">
                <Badge className="bg-black/60 text-white">
                  3D View
                </Badge>
              </div>
            </div>
          </Card>
          
          {/* Instructions */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="mt-4"
          >
            <Card className="p-4 bg-white/5 backdrop-blur-md border-white/10">
              <div className="grid md:grid-cols-3 gap-4 text-sm text-gray-300">
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-green-400"></div>
                  <span><strong>Neutral:</strong> Forces balanced</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-blue-400"></div>
                  <span><strong>Floating:</strong> Buoyancy &gt; Weight</span>
                </div>
                <div className="flex items-center gap-2">
                  <div className="w-3 h-3 rounded-full bg-red-400"></div>
                  <span><strong>Sinking:</strong> Weight &gt; Buoyancy</span>
                </div>
              </div>
            </Card>
          </motion.div>
        </motion.div>
      </div>
    </div>
  );
}