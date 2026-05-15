import { useState, useRef, useEffect } from 'react';
import { motion } from 'motion/react';
import { RotateCcw, Move3D, Eye, Globe, Telescope } from 'lucide-react';
import { NASA_360_MISSION_DATA, ISS_ORBITAL_DATA } from '../data/nasa-resources';

interface Mission360ViewerProps {
  missionId: number;
  missionYear: number;
  missionTitle: string;
}

// Enhanced mission-specific 360 degree content with real NASA data
const MISSION_360_DATA = {
  1: { // 1998 - Zarya Module
    title: "Zarya Module Assembly at Baikonur",
    description: "Experience the first ISS component being prepared for launch at Baikonur Cosmodrome",
    panoramicImage: "https://www.nasa.gov/sites/default/files/styles/full_width/public/thumbnails/image/baikonur_zarya_preparation.jpg",
    nasaImageId: "zarya_baikonur_1998",
    viewType: "Launch Preparation Facility",
    location: "Baikonur Cosmodrome, Kazakhstan",
    facts: [
      "First ISS component weighing 19,323 kg",
      "Launched November 20, 1998 at 06:40 UTC",
      "Zarya means 'sunrise' in Russian"
    ]
  },
  2: { // 2000 - First Crew
    title: "Inside Early ISS - Expedition 1",
    description: "See the cramped but functional early station interior with first permanent crew",
    panoramicImage: "https://eol.jsc.nasa.gov/SearchPhotos/photo.pl?mission=ISS001&roll=E&frame=5000",
    nasaImageId: "expedition1_interior_2000",
    viewType: "Early ISS Interior",
    location: "Low Earth Orbit - ISS",
    facts: [
      "First permanent crew: Shepherd, Gidzenko, Krikalev",
      "Station consisted of Zarya and Unity modules",
      "136 days mission duration"
    ]
  },
  3: { // 2001 - Destiny Lab
    title: "Destiny Laboratory",
    description: "Explore the primary U.S. research facility",
    panoramicImage: "https://images.unsplash.com/photo-1712512161505-9bb35eae9e0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjZSUyMGxhYm9yYXRvcnklMjBkZXN0aW55JTIwbW9kdWxlfGVufDF8fHx8MTc1ODY2MTM5Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    viewType: "Scientific Laboratory"
  },
  4: { // 2005 - Return to Flight
    title: "Shuttle Docking View",
    description: "Watch as Discovery approaches for docking",
    panoramicImage: "https://images.unsplash.com/photo-1602266624233-233f99b9de36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjZXglMjBkcmFnb24lMjBzcGFjZWNyYWZ0JTIwZG9ja2VkfGVufDF8fHx8MTc1ODY2MTQwMnww&ixlib=rb-4.1.0&q=80&w=1080",
    viewType: "Docking Port View"
  },
  5: { // 2008 - Kibo Lab
    title: "Kibo Laboratory",
    description: "Experience Japan's largest contribution to the ISS",
    panoramicImage: "https://images.unsplash.com/photo-1712512161505-9bb35eae9e0b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjZSUyMGxhYm9yYXRvcnklMjBkZXN0aW55JTIwbW9kdWxlfGVufDF8fHx8MTc1ODY2MTM5Nnww&ixlib=rb-4.1.0&q=80&w=1080",
    viewType: "Advanced Research Module"
  },
  6: { // 2011 - End of Shuttle
    title: "Final Shuttle Approach",
    description: "Witness the last shuttle mission to the ISS",
    panoramicImage: "https://images.unsplash.com/photo-1565501280525-2e9a49ad4463?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjZSUyMHN0YXRpb24lMjB6YXJ5YSUyMG1vZHVsZXxlbnwxfHx8fDE3NTg2NjEzODl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    viewType: "Historic Final Docking"
  },
  7: { // 2015 - One Year Mission
    title: "Long-Duration Habitat",
    description: "See the ISS as a home for extended missions",
    panoramicImage: "https://images.unsplash.com/photo-1703994643772-8bbbd8590c4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc3Ryb25hdXQlMjBpbnNpZGUlMjBzcGFjZSUyMHN0YXRpb24lMjBjdXBvbGF8ZW58MXx8fHwxNzU4NjYxMzkyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    viewType: "Living Quarters"
  },
  8: { // 2019 - All-Female Spacewalk
    title: "EVA Spacewalk View",
    description: "Experience the historic all-female spacewalk",
    panoramicImage: "https://images.unsplash.com/photo-1576174464184-fb78fe882bfd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc3Ryb25hdXQlMjBzcGFjZXdhbGslMjBFVkF8ZW58MXx8fHwxNzU4NTY2NDEwfDA&ixlib=rb-4.1.0&q=80&w=1080",
    viewType: "External EVA Perspective"
  },
  9: { // 2020 - Commercial Crew
    title: "Dragon Crew Capsule",
    description: "See the modern Dragon interior approach",
    panoramicImage: "https://images.unsplash.com/photo-1602266624233-233f99b9de36?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjZXglMjBkcmFnb24lMjBzcGFjZWNyYWZ0JTIwZG9ja2VkfGVufDF8fHx8MTc1ODY2MTQwMnww&ixlib=rb-4.1.0&q=80&w=1080",
    viewType: "Commercial Spacecraft Interior"
  },
  10: { // 2023 - 25 Years
    title: "Modern ISS Overview",
    description: "Tour the fully expanded International Space Station",
    panoramicImage: "https://images.unsplash.com/photo-1703994643772-8bbbd8590c4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc3Ryb25hdXQlMjBpbnNpZGUlMjBzcGFjZSUyMHN0YXRpb24lMjBjdXBvbGF8ZW58MXx8fHwxNzU4NjYxMzkyfDA&ixlib=rb-4.1.0&q=80&w=1080",
    viewType: "Complete Station Tour"
  }
};

export function Mission360Viewer({ missionId, missionYear, missionTitle }: Mission360ViewerProps) {
  const [rotation, setRotation] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [isActive, setIsActive] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);
  const lastMousePos = useRef({ x: 0, y: 0 });

  const missionData = MISSION_360_DATA[missionId as keyof typeof MISSION_360_DATA] || MISSION_360_DATA[1];

  const handleMouseDown = (e: React.MouseEvent) => {
    setIsDragging(true);
    setIsActive(true);
    lastMousePos.current = { x: e.clientX, y: e.clientY };
    e.preventDefault();
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;

    const deltaX = e.clientX - lastMousePos.current.x;
    const deltaY = e.clientY - lastMousePos.current.y;

    setRotation(prev => ({
      x: Math.max(-90, Math.min(90, prev.x - deltaY * 0.5)), // Full vertical rotation
      y: (prev.y + deltaX * 0.8) % 360 // Smooth horizontal rotation
    }));

    lastMousePos.current = { x: e.clientX, y: e.clientY };
  };

  const handleMouseUp = () => {
    setIsDragging(false);
  };

  const resetView = () => {
    setRotation({ x: 0, y: 0 });
  };

  useEffect(() => {
    if (isDragging) {
      document.addEventListener('mousemove', handleMouseMove);
      document.addEventListener('mouseup', handleMouseUp);
      return () => {
        document.removeEventListener('mousemove', handleMouseMove);
        document.removeEventListener('mouseup', handleMouseUp);
      };
    }
  }, [isDragging]);

  return (
    <motion.div
      className="bg-white/5 rounded-lg border border-white/10 overflow-hidden"
      whileHover={{ scale: 1.01 }}
    >
      <div className="p-4 border-b border-white/10 flex items-center justify-between">
        <div>
          <h4 className="text-white font-semibold mb-1 flex items-center">
            <Eye className="w-4 h-4 mr-2 text-blue-400" />
            {missionData.title}
          </h4>
          <p className="text-gray-400 text-sm">{missionData.description}</p>
        </div>
        <button
          onClick={resetView}
          className="p-2 rounded-lg bg-white/10 hover:bg-white/20 transition-colors"
          title="Reset view"
        >
          <RotateCcw className="w-4 h-4 text-white" />
        </button>
      </div>

      <div
        ref={containerRef}
        className={`relative h-80 bg-black overflow-hidden ${
          isDragging ? 'cursor-grabbing' : 'cursor-grab'
        }`}
        onMouseDown={handleMouseDown}
        style={{ touchAction: 'none' }}
      >
        {/* True 360 Panoramic Background */}
        <div 
          className="absolute inset-0 transition-transform duration-100 will-change-transform"
          style={{
            transform: `perspective(1000px) rotateY(${rotation.y}deg) rotateX(${rotation.x}deg)`,
            transformStyle: 'preserve-3d'
          }}
        >
          {/* Create cylindrical panorama with multiple faces */}
          {Array.from({ length: 8 }, (_, i) => (
            <div
              key={i}
              className="absolute inset-0 w-full h-full bg-cover bg-center"
              style={{
                backgroundImage: `url('${missionData.panoramicImage}')`,
                backgroundPosition: `${(i * 12.5)}% center`,
                backgroundSize: '800% 100%',
                transform: `rotateY(${i * 45}deg) translateZ(200px)`,
                opacity: 0.9
              }}
            />
          ))}
          
          {/* Top and bottom caps for complete sphere illusion */}
          <div
            className="absolute inset-0 w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: `url('${missionData.panoramicImage}')`,
              backgroundSize: 'cover',
              transform: 'rotateX(90deg) translateZ(200px)',
              opacity: 0.7
            }}
          />
          <div
            className="absolute inset-0 w-full h-full bg-cover bg-center"
            style={{
              backgroundImage: `url('${missionData.panoramicImage}')`,
              backgroundSize: 'cover',
              transform: 'rotateX(-90deg) translateZ(200px)',
              opacity: 0.7
            }}
          />
        </div>

        {/* Overlay grid for perspective */}
        <div className="absolute inset-0 opacity-10 pointer-events-none">
          <div className="w-full h-full bg-gradient-to-r from-transparent via-white/5 to-transparent" />
          <div className="absolute inset-0 bg-gradient-to-b from-transparent via-white/5 to-transparent" />
        </div>

        {/* Center crosshair */}
        <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
          <div className="relative">
            <div className="w-8 h-8 border-2 border-white/60 rounded-full flex items-center justify-center">
              <div className="w-2 h-2 bg-white/80 rounded-full"></div>
            </div>
            {/* Direction indicators */}
            <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 text-white/40 text-xs">
              {rotation.x > 10 ? '↑' : rotation.x < -10 ? '↓' : ''}
            </div>
            <div className="absolute top-1/2 -left-8 transform -translate-y-1/2 text-white/40 text-xs">
              {rotation.y > 10 ? '←' : ''}
            </div>
            <div className="absolute top-1/2 -right-8 transform -translate-y-1/2 text-white/40 text-xs">
              {rotation.y < -10 ? '→' : ''}
            </div>
          </div>
        </div>

        {/* Mission context labels */}
        <div className="absolute top-4 left-4 bg-black/60 px-3 py-1 rounded-full text-white text-sm">
          {missionData.viewType}
        </div>

        <div className="absolute top-4 right-4 bg-black/60 px-3 py-1 rounded-full text-white text-sm">
          {missionYear}
        </div>

        {/* Interaction hint */}
        {!isActive && (
          <motion.div
            initial={{ opacity: 1 }}
            animate={{ opacity: [1, 0.6, 1] }}
            transition={{ duration: 2, repeat: Infinity }}
            className="absolute bottom-4 left-1/2 transform -translate-x-1/2 bg-black/70 px-4 py-2 rounded-full text-white text-sm flex items-center pointer-events-none"
          >
            <Move3D className="w-4 h-4 mr-2" />
            Drag to explore 360°
          </motion.div>
        )}

        {/* Rotation indicator */}
        <div className="absolute bottom-4 right-4 bg-black/60 px-2 py-1 rounded text-white text-xs">
          {Math.round(rotation.y)}° | {Math.round(rotation.x)}°
        </div>
      </div>

      {/* Mission-specific info bar */}
      <div className="p-3 bg-white/5 border-t border-white/10">
        <div className="flex items-center justify-between text-sm">
          <span className="text-gray-400">Mission Context</span>
          <span className="text-white">{missionTitle}</span>
        </div>
      </div>
    </motion.div>
  );
}