import { motion } from 'motion/react';

interface AstronautAvatarProps {
  size?: number;
  className?: string;
  animate?: boolean;
}

interface ObserverAvatarProps {
  size?: number;
  className?: string;
  animate?: boolean;
  type?: 'earth' | 'space';
}

interface RealisticSunProps {
  size?: number;
  className?: string;
  animate?: boolean;
}

export function AstronautAvatar({ size = 64, className = "", animate = true }: AstronautAvatarProps) {
  return (
    <motion.div 
      className={`relative ${className} group cursor-help`}
      style={{ width: size, height: size }}
      animate={animate ? {
        y: [0, -4, 0],
      } : {}}
      transition={{
        duration: 3,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      title="Astronaut in microgravity"
    >
      <svg viewBox="0 0 100 100" className="w-full h-full">
        {/* Enhanced definitions */}
        <defs>
          <radialGradient id="helmetGlow" cx="50%" cy="30%" r="70%">
            <stop offset="0%" stopColor="rgba(255,255,255,0.4)" />
            <stop offset="100%" stopColor="rgba(255,255,255,0)" />
          </radialGradient>
          <linearGradient id="suitGradient" x1="0%" y1="0%" x2="0%" y2="100%">
            <stop offset="0%" stopColor="#f8f8f8" />
            <stop offset="50%" stopColor="#e8e8e8" />
            <stop offset="100%" stopColor="#d8d8d8" />
          </linearGradient>
          <radialGradient id="faceGradient" cx="40%" cy="30%" r="70%">
            <stop offset="0%" stopColor="#ffe4c4" />
            <stop offset="100%" stopColor="#ffd4a3" />
          </radialGradient>
        </defs>
        
        {/* Space suit body with better shading */}
        <ellipse cx="50" cy="70" rx="25" ry="22" fill="url(#suitGradient)" stroke="#b0b0b0" strokeWidth="1.5"/>
        
        {/* Suit joint details */}
        <ellipse cx="50" cy="50" rx="26" ry="8" fill="#e0e0e0" stroke="#b0b0b0" strokeWidth="1"/>
        
        {/* Enhanced chest control panel */}
        <rect x="40" y="60" width="20" height="14" fill="#2c5aa0" stroke="#1e3a8a" strokeWidth="1" rx="3"/>
        <circle cx="44" cy="65" r="2" fill="#dc2626"/>
        <circle cx="50" cy="65" r="2" fill="#16a34a"/>
        <circle cx="56" cy="65" r="2" fill="#eab308"/>
        <rect x="42" y="69" width="16" height="3" fill="#374151" rx="1"/>
        <rect x="44" y="70" width="3" height="1" fill="#4ade80"/>
        <rect x="48" y="70" width="3" height="1" fill="#60a5fa"/>
        <rect x="52" y="70" width="3" height="1" fill="#f59e0b"/>
        
        {/* Arms with joint details */}
        <ellipse cx="28" cy="65" rx="9" ry="16" fill="url(#suitGradient)" stroke="#b0b0b0" strokeWidth="1"/>
        <ellipse cx="72" cy="65" rx="9" ry="16" fill="url(#suitGradient)" stroke="#b0b0b0" strokeWidth="1"/>
        <circle cx="28" cy="55" r="4" fill="#d0d0d0" stroke="#a0a0a0" strokeWidth="1"/>
        <circle cx="72" cy="55" r="4" fill="#d0d0d0" stroke="#a0a0a0" strokeWidth="1"/>
        
        {/* Enhanced gloves */}
        <circle cx="28" cy="79" r="7" fill="#f8f8f8" stroke="#b0b0b0" strokeWidth="1"/>
        <circle cx="72" cy="79" r="7" fill="#f8f8f8" stroke="#b0b0b0" strokeWidth="1"/>
        <circle cx="28" cy="79" r="4" fill="#e8e8e8"/>
        <circle cx="72" cy="79" r="4" fill="#e8e8e8"/>
        
        {/* Helmet with more realistic transparency */}
        <circle cx="50" cy="40" r="29" fill="rgba(200,220,255,0.08)" stroke="#808080" strokeWidth="2.5"/>
        <circle cx="50" cy="40" r="27" fill="rgba(240,248,255,0.05)" stroke="none"/>
        
        {/* More expressive face inside helmet */}
        <circle cx="50" cy="42" r="13" fill="url(#faceGradient)"/>
        
        {/* More detailed eyes with expressions */}
        <ellipse cx="45" cy="38" rx="2.5" ry="2" fill="#fff"/>
        <ellipse cx="55" cy="38" rx="2.5" ry="2" fill="#fff"/>
        <circle cx="45" cy="38" r="1.5" fill="#4a5568"/>
        <circle cx="55" cy="38" r="1.5" fill="#4a5568"/>
        <circle cx="45.5" cy="37.5" r="0.5" fill="#fff"/>
        <circle cx="55.5" cy="37.5" r="0.5" fill="#fff"/>
        
        {/* Eyebrows for expression */}
        <path d="M 42 35 Q 45 34 48 35" stroke="#8b4513" strokeWidth="1" fill="none"/>
        <path d="M 52 35 Q 55 34 58 35" stroke="#8b4513" strokeWidth="1" fill="none"/>
        
        {/* More expressive mouth */}
        <path d="M 46 46 Q 50 49 54 46" stroke="#8b4513" strokeWidth="1.5" fill="none"/>
        <path d="M 48 47 Q 50 48 52 47" stroke="#d4351c" strokeWidth="0.8" fill="none"/>
        
        {/* Nose */}
        <path d="M 49 42 L 50 45 L 51 42" stroke="#deb887" strokeWidth="0.8" fill="none"/>
        
        {/* Enhanced helmet reflection */}
        <ellipse cx="42" cy="28" rx="18" ry="22" fill="url(#helmetGlow)"/>
        
        {/* More detailed helmet tubes and connections */}
        <path d="M 24 42 Q 18 48 22 54" stroke="#4a5568" strokeWidth="4" fill="none"/>
        <path d="M 76 42 Q 82 48 78 54" stroke="#4a5568" strokeWidth="4" fill="none"/>
        <circle cx="24" cy="42" r="3" fill="#6b7280"/>
        <circle cx="76" cy="42" r="3" fill="#6b7280"/>
        
        {/* Suit name badge */}
        <rect x="45" y="52" width="10" height="4" fill="#1f2937" rx="1"/>
        <rect x="46" y="53" width="8" height="2" fill="#3b82f6" opacity="0.8"/>
      </svg>
      
      {/* Tooltip */}
      <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-slate-900/90 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
        Astronaut
      </div>
    </motion.div>
  );
}

export function ObserverAvatar({ size = 48, className = "", animate = true, type = 'earth' }: ObserverAvatarProps) {
  return (
    <motion.div 
      className={`relative ${className} group cursor-help`}
      style={{ width: size, height: size }}
      animate={animate ? {
        scale: [1, 1.05, 1],
      } : {}}
      transition={{
        duration: 2,
        repeat: Infinity,
        ease: "easeInOut"
      }}
      title={type === 'space' ? "Astronaut observing from space" : "Human eye observing from Earth"}
    >
      {type === 'space' ? (
        <div className="relative">
          <AstronautAvatar size={size} animate={false} />
          {/* Tooltip for space observer */}
          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-purple-900/90 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
            Space Observer
          </div>
        </div>
      ) : (
        <div className="relative">
          <svg viewBox="0 0 100 100" className="w-full h-full">
            <defs>
              <radialGradient id="eyeGradient" cx="50%" cy="30%" r="50%">
                <stop offset="0%" stopColor="#ffffff" />
                <stop offset="70%" stopColor="#e8f4fd" />
                <stop offset="100%" stopColor="#d1e7dd" />
              </radialGradient>
              <radialGradient id="irisGradient" cx="50%" cy="40%" r="60%">
                <stop offset="0%" stopColor="#87ceeb" />
                <stop offset="50%" stopColor="#4a90e2" />
                <stop offset="100%" stopColor="#2c5aa0" />
              </radialGradient>
            </defs>
            
            {/* Eye outline with more realistic shape */}
            <ellipse cx="50" cy="50" rx="35" ry="22" fill="url(#eyeGradient)" stroke="#8b4513" strokeWidth="1.5"/>
            
            {/* Iris with more detail */}
            <circle cx="50" cy="50" r="14" fill="url(#irisGradient)"/>
            
            {/* Iris texture lines */}
            <g stroke="#2c5aa0" strokeWidth="0.5" opacity="0.6">
              <path d="M 40 50 L 60 50"/>
              <path d="M 50 40 L 50 60"/>
              <path d="M 43 43 L 57 57"/>
              <path d="M 57 43 L 43 57"/>
            </g>
            
            {/* Pupil */}
            <circle cx="50" cy="50" r="7" fill="#000"/>
            
            {/* Eye highlights for realism */}
            <circle cx="46" cy="45" r="2.5" fill="#fff" opacity="0.9"/>
            <circle cx="52" cy="47" r="1" fill="#fff" opacity="0.7"/>
            
            {/* More detailed eyelashes */}
            <g stroke="#5d4037" strokeWidth="1.2" opacity="0.8">
              <path d="M 18 42 L 16 38"/>
              <path d="M 23 38 L 21 33"/>
              <path d="M 30 35 L 28 30"/>
              <path d="M 38 33 L 36 28"/>
              <path d="M 46 32 L 44 27"/>
              <path d="M 54 32 L 56 27"/>
              <path d="M 62 33 L 64 28"/>
              <path d="M 70 35 L 72 30"/>
              <path d="M 77 38 L 79 33"/>
              <path d="M 82 42 L 84 38"/>
            </g>
            
            {/* Lower eyelashes */}
            <g stroke="#5d4037" strokeWidth="1" opacity="0.6">
              <path d="M 25 62 L 23 65"/>
              <path d="M 35 65 L 33 68"/>
              <path d="M 45 66 L 43 69"/>
              <path d="M 55 66 L 57 69"/>
              <path d="M 65 65 L 67 68"/>
              <path d="M 75 62 L 77 65"/>
            </g>
          </svg>
          
          {/* Tooltip for earth observer */}
          <div className="absolute -top-8 left-1/2 transform -translate-x-1/2 bg-blue-900/90 text-white text-xs px-2 py-1 rounded opacity-0 group-hover:opacity-100 transition-opacity whitespace-nowrap z-10">
            Earth Observer
          </div>
        </div>
      )}
    </motion.div>
  );
}

export function RealisticSun({ size = 48, className = "", animate = true }: RealisticSunProps) {
  return (
    <motion.div 
      className={`relative ${className}`}
      style={{ width: size, height: size }}
      animate={animate ? {
        rotate: 360,
      } : {}}
      transition={{
        duration: 20,
        repeat: Infinity,
        ease: "linear"
      }}
    >
      <svg viewBox="0 0 120 120" className="w-full h-full">
        <defs>
          <radialGradient id="sunCore" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor="#ffff00" />
            <stop offset="30%" stopColor="#ffaa00" />
            <stop offset="70%" stopColor="#ff6600" />
            <stop offset="100%" stopColor="#ff4400" />
          </radialGradient>
          <radialGradient id="sunGlow" cx="50%" cy="50%" r="70%">
            <stop offset="0%" stopColor="rgba(255,255,0,0.8)" />
            <stop offset="40%" stopColor="rgba(255,170,0,0.6)" />
            <stop offset="70%" stopColor="rgba(255,102,0,0.4)" />
            <stop offset="100%" stopColor="rgba(255,68,0,0)" />
          </radialGradient>
          <filter id="sunFlare">
            <feGaussianBlur stdDeviation="2" result="coloredBlur"/>
            <feMerge>
              <feMergeNode in="coloredBlur"/>
              <feMergeNode in="SourceGraphic"/>
            </feMerge>
          </filter>
        </defs>
        
        {/* Outer glow */}
        <circle cx="60" cy="60" r="55" fill="url(#sunGlow)" opacity="0.6"/>
        
        {/* Sun rays */}
        <g stroke="#ffaa00" strokeWidth="2" opacity="0.8">
          <motion.line x1="60" y1="5" x2="60" y2="15" 
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0 }}
          />
          <motion.line x1="95" y1="25" x2="87" y2="33"
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.25 }}
          />
          <motion.line x1="115" y1="60" x2="105" y2="60"
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.5 }}
          />
          <motion.line x1="95" y1="95" x2="87" y2="87"
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2, repeat: Infinity, delay: 0.75 }}
          />
          <motion.line x1="60" y1="115" x2="60" y2="105"
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1 }}
          />
          <motion.line x1="25" y1="95" x2="33" y2="87"
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1.25 }}
          />
          <motion.line x1="5" y1="60" x2="15" y2="60"
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1.5 }}
          />
          <motion.line x1="25" y1="25" x2="33" y2="33"
            animate={{ opacity: [0.8, 1, 0.8] }}
            transition={{ duration: 2, repeat: Infinity, delay: 1.75 }}
          />
        </g>
        
        {/* Main sun body */}
        <circle cx="60" cy="60" r="35" fill="url(#sunCore)" filter="url(#sunFlare)"/>
        
        {/* Surface texture - solar flares */}
        <g opacity="0.6">
          <motion.circle cx="45" cy="45" r="3" fill="#fff200"
            animate={{ scale: [1, 1.3, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 3, repeat: Infinity, delay: 0 }}
          />
          <motion.circle cx="75" cy="50" r="2" fill="#fff200"
            animate={{ scale: [1, 1.5, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2.5, repeat: Infinity, delay: 1 }}
          />
          <motion.circle cx="55" cy="75" r="2.5" fill="#fff200"
            animate={{ scale: [1, 1.4, 1], opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2.8, repeat: Infinity, delay: 0.5 }}
          />
        </g>
        
        {/* Center highlight */}
        <circle cx="60" cy="60" r="15" fill="rgba(255,255,255,0.3)"/>
        <circle cx="55" cy="55" r="8" fill="rgba(255,255,255,0.5)"/>
      </svg>
    </motion.div>
  );
}