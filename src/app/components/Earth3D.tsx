import { useState, useEffect, useRef, useCallback } from 'react';
import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { MapPin, Eye, AlertTriangle, Waves, TreePine, Sun, Wind, RotateCcw } from 'lucide-react';

interface Earth3DProps {
  onLocationSelect: (location: NASALocation) => void;
}

interface NASALocation {
  id: string;
  name: string;
  coordinates: { lat: number; lng: number };
  type: 'hurricane' | 'wildfire' | 'drought' | 'flood' | 'earthquake' | 'climate';
  title: string;
  description: string;
  nasaResponse: string;
  impact: string;
  technology: string;
  year: string;
  image: string;
  x: number; // Position on 2D projection
  y: number;
}

const nasaLocations: NASALocation[] = [
  {
    id: 'hurricane-katrina',
    name: 'Hurricane Katrina',
    coordinates: { lat: 29.95, lng: -90.07 },
    type: 'hurricane',
    title: 'Hurricane Katrina Response',
    description: 'NASA satellites provided critical data for Hurricane Katrina response and recovery efforts in 2005.',
    nasaResponse: 'NASA\'s Terra, Aqua, and TRMM satellites tracked the hurricane\'s formation, intensity, and path. The data helped emergency responders coordinate evacuations and assess damage.',
    impact: 'Enabled better coordination of rescue operations and damage assessment, helping save thousands of lives.',
    technology: 'MODIS imaging, TRMM precipitation radar, and advanced atmospheric monitoring',
    year: '2005',
    image: 'https://images.unsplash.com/photo-1632395627760-72e6eca7f9c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    x: 25,
    y: 45
  },
  {
    id: 'australia-fires',
    name: 'Australian Bushfires',
    coordinates: { lat: -33.87, lng: 151.21 },
    type: 'wildfire',
    title: 'Australian Bushfire Monitoring',
    description: 'NASA satellites monitored the devastating 2019-2020 Australian bushfire season from space.',
    nasaResponse: 'NASA\'s MODIS and VIIRS instruments detected fire hotspots, tracked smoke plumes, and measured air quality impacts across the Pacific.',
    impact: 'Provided real-time fire mapping that helped coordinate firefighting efforts and public safety warnings.',
    technology: 'MODIS active fire detection, VIIRS night-time imagery, and aerosol monitoring',
    year: '2019-2020',
    image: 'https://images.unsplash.com/photo-1632395627760-72e6eca7f9c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    x: 85,
    y: 70
  },
  {
    id: 'sahel-drought',
    name: 'Sahel Drought',
    coordinates: { lat: 15.0, lng: 0.0 },
    type: 'drought',
    title: 'Sahel Drought Monitoring',
    description: 'NASA satellites monitor ongoing drought conditions across Africa\'s Sahel region.',
    nasaResponse: 'NASA\'s GRACE satellites measure groundwater depletion while MODIS monitors vegetation health and crop conditions.',
    impact: 'Early warning systems help communities prepare for food shortages and manage water resources.',
    technology: 'GRACE groundwater monitoring, MODIS vegetation indices, and precipitation analysis',
    year: '2010-present',
    image: 'https://images.unsplash.com/photo-1632395627760-72e6eca7f9c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    x: 50,
    y: 35
  },
  {
    id: 'haiti-earthquake',
    name: 'Haiti Earthquake',
    coordinates: { lat: 18.54, lng: -72.34 },
    type: 'earthquake',
    title: 'Haiti Earthquake Response',
    description: 'NASA provided crucial satellite imagery for Haiti earthquake disaster response in 2010.',
    nasaResponse: 'NASA quickly deployed emergency satellite imaging to assess damage and support rescue operations coordination.',
    impact: 'Rapid damage assessment helped international relief efforts reach the most affected areas quickly.',
    technology: 'High-resolution optical imaging, SAR damage detection, and emergency response protocols',
    year: '2010',
    image: 'https://images.unsplash.com/photo-1632395627760-72e6eca7f9c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    x: 20,
    y: 40
  },
  {
    id: 'pakistan-floods',
    name: 'Pakistan Floods',
    coordinates: { lat: 30.38, lng: 69.35 },
    type: 'flood',
    title: 'Pakistan Flood Monitoring',
    description: 'NASA satellites tracked the massive 2022 Pakistan floods that affected 33 million people.',
    nasaResponse: 'NASA\'s MODIS and Landsat satellites mapped flood extent while TRMM measured precipitation patterns.',
    impact: 'Flood mapping helped humanitarian organizations plan relief operations and assess agricultural damage.',
    technology: 'MODIS flood mapping, Landsat change detection, and precipitation monitoring',
    year: '2022',
    image: 'https://images.unsplash.com/photo-1632395627760-72e6eca7f9c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    x: 70,
    y: 30
  },
  {
    id: 'arctic-ice',
    name: 'Arctic Ice Loss',
    coordinates: { lat: 85.0, lng: 0.0 },
    type: 'climate',
    title: 'Arctic Sea Ice Monitoring',
    description: 'NASA tracks Arctic sea ice decline as a critical indicator of climate change.',
    nasaResponse: 'NASA\'s ICESat and MODIS monitor ice thickness, extent, and seasonal changes with unprecedented accuracy.',
    impact: 'Data helps climate scientists understand global warming impacts and inform policy decisions.',
    technology: 'ICESat laser altimetry, MODIS ice mapping, and long-term climate monitoring',
    year: '1979-present',
    image: 'https://images.unsplash.com/photo-1632395627760-72e6eca7f9c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=800',
    x: 50,
    y: 5
  }
];

const getLocationIcon = (type: string) => {
  switch (type) {
    case 'hurricane': return Wind;
    case 'wildfire': return Sun;
    case 'drought': return Sun;
    case 'flood': return Waves;
    case 'earthquake': return AlertTriangle;
    case 'climate': return TreePine;
    default: return MapPin;
  }
};

const getLocationColor = (type: string) => {
  switch (type) {
    case 'hurricane': return 'from-blue-500 to-cyan-500';
    case 'wildfire': return 'from-red-500 to-orange-500';
    case 'drought': return 'from-yellow-500 to-orange-500';
    case 'flood': return 'from-blue-600 to-blue-800';
    case 'earthquake': return 'from-gray-500 to-gray-700';
    case 'climate': return 'from-green-500 to-emerald-500';
    default: return 'from-purple-500 to-pink-500';
  }
};

export function Earth3D({ onLocationSelect }: Earth3DProps) {
  const [selectedLocation, setSelectedLocation] = useState<NASALocation | null>(null);
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isRotating, setIsRotating] = useState(true);
  const [isDragging, setIsDragging] = useState(false);
  const [lastMousePos, setLastMousePos] = useState({ x: 0, y: 0 });
  const earthRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!isRotating || isDragging) return;
    
    const interval = setInterval(() => {
      setRotation(prev => ({ ...prev, y: (prev.y + 0.5) % 360 }));
    }, 50);

    return () => clearInterval(interval);
  }, [isRotating, isDragging]);

  const handleMouseDown = useCallback((e: React.MouseEvent) => {
    setIsDragging(true);
    setIsRotating(false);
    setLastMousePos({ x: e.clientX, y: e.clientY });
  }, []);

  const handleMouseMove = useCallback((e: MouseEvent) => {
    if (!isDragging) return;
    
    const deltaX = e.clientX - lastMousePos.x;
    const deltaY = e.clientY - lastMousePos.y;
    
    setRotation(prev => ({
      x: Math.max(-90, Math.min(90, prev.x - deltaY * 0.5)),
      y: (prev.y + deltaX * 0.5) % 360
    }));
    
    setLastMousePos({ x: e.clientX, y: e.clientY });
  }, [isDragging, lastMousePos]);

  const handleMouseUp = useCallback(() => {
    setIsDragging(false);
  }, []);

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging, handleMouseMove, handleMouseUp]);

  const handleLocationClick = (location: NASALocation) => {
    setSelectedLocation(location);
    setIsRotating(false);
    onLocationSelect(location);
  };

  const resumeRotation = () => {
    setIsRotating(true);
    setSelectedLocation(null);
  };

  const resetRotation = () => {
    setRotation({ x: 0, y: 0 });
    setIsRotating(true);
  };

  return (
    <div className="w-full h-full">
      <Card className="p-6 bg-white/10 backdrop-blur-md border-white/20 h-full">
        <div className="flex justify-between items-center mb-4">
          <h3 className="text-xl font-bold text-white">🌍 Interactive Earth Model</h3>
          <div className="flex gap-2">
            <Button
              onClick={resetRotation}
              size="sm"
              className="bg-gray-500 hover:bg-gray-600 text-white"
            >
              <RotateCcw className="w-4 h-4 mr-2" />
              Reset
            </Button>
            <Button
              onClick={resumeRotation}
              size="sm"
              className="bg-blue-500 hover:bg-blue-600 text-white"
            >
              <Eye className="w-4 h-4 mr-2" />
              Auto Rotate
            </Button>
          </div>
        </div>
        
        {/* 3D Earth Container */}
        <div className="relative w-full h-80 mb-6">
          <motion.div
            ref={earthRef}
            className="relative w-full h-full rounded-full mx-auto cursor-grab active:cursor-grabbing"
            style={{
              background: 'radial-gradient(circle at 30% 30%, #4f46e5, #1e40af, #1e3a8a)',
              boxShadow: 'inset -20px -20px 50px rgba(0,0,0,0.5), 0 0 50px rgba(59,130,246,0.3)',
              perspective: '1000px',
              transformStyle: 'preserve-3d'
            }}
            animate={{
              rotateX: rotation.x,
              rotateY: rotation.y,
            }}
            transition={{
              duration: isDragging ? 0 : 0.1,
              ease: "linear"
            }}
            onMouseDown={handleMouseDown}
          >
            {/* Earth Surface with Continents */}
            <div 
              className="absolute inset-0 rounded-full opacity-60"
              style={{
                background: `
                  radial-gradient(ellipse at 20% 30%, #22c55e 10%, transparent 25%),
                  radial-gradient(ellipse at 60% 20%, #16a34a 8%, transparent 20%),
                  radial-gradient(ellipse at 80% 60%, #22c55e 12%, transparent 30%),
                  radial-gradient(ellipse at 30% 80%, #15803d 15%, transparent 35%),
                  radial-gradient(ellipse at 70% 70%, #166534 8%, transparent 25%)
                `
              }}
            />
            
            {/* Cloud Layer */}
            <motion.div 
              className="absolute inset-0 rounded-full opacity-30"
              style={{
                background: `
                  radial-gradient(ellipse at 40% 20%, rgba(255,255,255,0.8) 5%, transparent 15%),
                  radial-gradient(ellipse at 70% 40%, rgba(255,255,255,0.6) 8%, transparent 20%),
                  radial-gradient(ellipse at 20% 70%, rgba(255,255,255,0.7) 6%, transparent 18%),
                  radial-gradient(ellipse at 90% 30%, rgba(255,255,255,0.5) 4%, transparent 12%)
                `
              }}
              animate={{
                rotateY: isRotating ? rotation * 0.7 : rotation * 0.7,
              }}
              transition={{
                duration: 0.1,
                ease: "linear"
              }}
            />

            {/* NASA Monitoring Locations */}
            {nasaLocations.map((location) => {
              const Icon = getLocationIcon(location.type);
              // Calculate 3D position based on rotation
              const rotationRad = rotation.y * Math.PI / 180;
              const adjustedX = location.x + Math.sin(rotationRad + location.x * 0.05) * 3;
              const adjustedY = location.y + Math.sin(rotation.x * Math.PI / 180) * 2;
              const visible = Math.cos((rotationRad + location.x * 0.05)) > -0.4;
              
              return visible ? (
                <motion.button
                  key={location.id}
                  className={`absolute w-6 h-6 rounded-full bg-gradient-to-r ${getLocationColor(location.type)} flex items-center justify-center border-2 border-white/50 cursor-pointer z-10`}
                  style={{
                    left: `${adjustedX}%`,
                    top: `${adjustedY}%`,
                    transform: 'translate(-50%, -50%)',
                    zIndex: visible ? 10 : 1,
                    opacity: visible ? 1 : 0.3,
                  }}
                  whileHover={{ scale: 1.5 }}
                  whileTap={{ scale: 0.9 }}
                  animate={{
                    scale: selectedLocation?.id === location.id ? 1.3 : 1,
                    boxShadow: selectedLocation?.id === location.id 
                      ? '0 0 20px rgba(59, 130, 246, 0.8)' 
                      : '0 0 10px rgba(0, 0, 0, 0.3)',
                  }}
                  onClick={() => handleLocationClick(location)}
                >
                  <Icon className="w-3 h-3 text-white" />
                </motion.button>
              ) : null;
            })}

            {/* Atmosphere Glow */}
            <div 
              className="absolute inset-[-5px] rounded-full"
              style={{
                background: 'radial-gradient(circle, transparent 80%, rgba(59, 130, 246, 0.3) 90%, rgba(59, 130, 246, 0.1) 100%)',
              }}
            />
          </motion.div>
        </div>

        {/* Location Information */}
        {selectedLocation && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-4"
          >
            <Card className={`p-4 bg-gradient-to-r ${getLocationColor(selectedLocation.type)}/20 border-white/20`}>
              <div className="flex items-center gap-3 mb-3">
                {(() => {
                  const Icon = getLocationIcon(selectedLocation.type);
                  return <Icon className="w-5 h-5 text-white" />;
                })()}
                <h4 className="text-white font-bold">{selectedLocation.title}</h4>
                <Badge className="bg-white/20 text-white text-xs">
                  {selectedLocation.year}
                </Badge>
              </div>
              
              <p className="text-gray-300 text-sm mb-3">
                {selectedLocation.description}
              </p>
              
              <div className="grid grid-cols-1 gap-3 text-xs">
                <div>
                  <span className="text-blue-400 font-medium">NASA Response: </span>
                  <span className="text-gray-300">{selectedLocation.nasaResponse}</span>
                </div>
                
                <div>
                  <span className="text-green-400 font-medium">Impact: </span>
                  <span className="text-gray-300">{selectedLocation.impact}</span>
                </div>
                
                <div>
                  <span className="text-purple-400 font-medium">Technology: </span>
                  <span className="text-gray-300">{selectedLocation.technology}</span>
                </div>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Legend */}
        <div className="mt-4">
          <h5 className="text-white font-medium mb-2">NASA Disaster Response Types:</h5>
          <div className="grid grid-cols-2 gap-2 text-xs">
            {[
              { type: 'hurricane', label: 'Hurricanes', icon: Wind },
              { type: 'wildfire', label: 'Wildfires', icon: Sun },
              { type: 'flood', label: 'Floods', icon: Waves },
              { type: 'drought', label: 'Droughts', icon: Sun },
              { type: 'earthquake', label: 'Earthquakes', icon: AlertTriangle },
              { type: 'climate', label: 'Climate', icon: TreePine },
            ].map(({ type, label, icon: Icon }) => (
              <div key={type} className="flex items-center gap-2">
                <div className={`w-3 h-3 rounded-full bg-gradient-to-r ${getLocationColor(type)}`} />
                <Icon className="w-3 h-3 text-gray-400" />
                <span className="text-gray-400">{label}</span>
              </div>
            ))}
          </div>
        </div>
        
        <div className="text-gray-400 text-xs mt-4 space-y-1">
          <p>🖱️ <strong>Click and drag</strong> to rotate the Earth and explore different angles</p>
          <p>📍 <strong>Click locations</strong> to learn how NASA monitors disasters worldwide</p>
          <p>🔄 Use controls above to auto-rotate or reset the view</p>
        </div>
      </Card>
    </div>
  );
}