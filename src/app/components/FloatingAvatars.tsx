import { motion } from 'motion/react';
import { Users, Star, Rocket } from 'lucide-react';

interface FloatingAvatarsProps {
  variant?: 'homepage' | 'guide';
  position?: 'top-left' | 'top-right' | 'bottom-left' | 'bottom-right' | 'center';
}

const NEBULA_CREW = [
  { name: 'Alex', emoji: '👨‍🚀', color: 'from-blue-400 to-cyan-400' },
  { name: 'Sam', emoji: '👩‍🚀', color: 'from-purple-400 to-pink-400' },
  { name: 'Jordan', emoji: '👨‍🔬', color: 'from-green-400 to-emerald-400' },
  { name: 'Riley', emoji: '👩‍💻', color: 'from-orange-400 to-red-400' },
];

export function FloatingAvatars({ variant = 'homepage', position = 'top-right' }: FloatingAvatarsProps) {
  const getPositionClasses = () => {
    switch (position) {
      case 'top-left':
        return 'top-8 left-8';
      case 'top-right':
        return 'top-8 right-8';
      case 'bottom-left':
        return 'bottom-8 left-8';
      case 'bottom-right':
        return 'bottom-8 right-8';
      case 'center':
        return 'top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2';
      default:
        return 'top-8 right-8';
    }
  };

  if (variant === 'homepage') {
    return (
      <div className={`fixed ${getPositionClasses()} z-20 pointer-events-none`}>
        <motion.div
          initial={{ opacity: 0, scale: 0 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 1, delay: 2 }}
          className="relative"
        >
          {/* Team Badge */}
          <motion.div
            animate={{ 
              y: [0, -10, 0],
              rotate: [0, 2, -2, 0]
            }}
            transition={{ 
              duration: 4, 
              repeat: Infinity,
              ease: "easeInOut"
            }}
            className="bg-gradient-to-r from-blue-600/20 to-purple-600/20 backdrop-blur-md rounded-2xl p-4 border border-white/20"
          >
            <div className="flex items-center mb-3">
              <Users className="w-5 h-5 text-white mr-2" />
              <span className="text-white font-semibold text-sm">Team NEBULA</span>
            </div>
            
            {/* Avatar Grid */}
            <div className="grid grid-cols-2 gap-2">
              {NEBULA_CREW.map((member, index) => (
                <motion.div
                  key={member.name}
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ 
                    duration: 0.5, 
                    delay: 2.5 + index * 0.2,
                    type: "spring",
                    stiffness: 200
                  }}
                  whileHover={{ 
                    scale: 1.1,
                    transition: { duration: 0.2 }
                  }}
                  className="relative group"
                >
                  <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${member.color} flex items-center justify-center text-lg shadow-lg`}>
                    {member.emoji}
                  </div>
                  
                  {/* Floating particles around avatars */}
                  {[...Array(3)].map((_, i) => (
                    <motion.div
                      key={i}
                      className="absolute w-1 h-1 bg-white rounded-full"
                      style={{
                        left: `${Math.random() * 100}%`,
                        top: `${Math.random() * 100}%`,
                      }}
                      animate={{
                        y: [-5, -15, -5],
                        opacity: [0, 1, 0],
                        scale: [0, 1, 0],
                      }}
                      transition={{
                        duration: 2 + Math.random(),
                        repeat: Infinity,
                        delay: Math.random() * 2,
                      }}
                    />
                  ))}
                  
                  {/* Tooltip */}
                  <div className="absolute -bottom-8 left-1/2 transform -translate-x-1/2 bg-black/80 px-2 py-1 rounded text-xs text-white opacity-0 group-hover:opacity-100 transition-opacity pointer-events-auto">
                    {member.name}
                  </div>
                </motion.div>
              ))}
            </div>
            
            {/* Floating mission badge */}
            <motion.div
              animate={{ 
                rotate: [0, 360],
                scale: [1, 1.1, 1]
              }}
              transition={{ 
                rotate: { duration: 10, repeat: Infinity, ease: "linear" },
                scale: { duration: 2, repeat: Infinity }
              }}
              className="absolute -top-2 -right-2 w-8 h-8 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-lg"
            >
              <Star className="w-4 h-4 text-white" />
            </motion.div>
          </motion.div>
        </motion.div>
      </div>
    );
  }

  // Guide variant - single floating avatar
  return (
    <motion.div
      initial={{ opacity: 0, x: 50 }}
      animate={{ opacity: 1, x: 0 }}
      className={`fixed ${getPositionClasses()} z-20`}
    >
      <motion.div
        animate={{ 
          y: [0, -8, 0],
          rotate: [0, 2, -2, 0]
        }}
        transition={{ 
          duration: 3, 
          repeat: Infinity,
          ease: "easeInOut"
        }}
        className="relative group cursor-pointer"
      >
        <div className="w-16 h-16 rounded-full bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center text-2xl shadow-2xl border-2 border-white/30">
          👩‍🚀
        </div>
        
        {/* Guide indicator */}
        <motion.div
          animate={{ scale: [1, 1.2, 1] }}
          transition={{ duration: 1.5, repeat: Infinity }}
          className="absolute -top-1 -right-1 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center"
        >
          <Rocket className="w-3 h-3 text-white" />
        </motion.div>
        
        {/* Speech bubble */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          whileHover={{ opacity: 1, scale: 1 }}
          className="absolute -left-40 top-1/2 transform -translate-y-1/2 bg-white/90 backdrop-blur-sm rounded-lg p-3 shadow-lg border border-white/30 opacity-0 group-hover:opacity-100 transition-all duration-300"
        >
          <div className="text-gray-800 text-sm font-medium mb-1">Mission Guide</div>
          <div className="text-gray-600 text-xs">
            Need help? I'm here to guide you through your space journey!
          </div>
          
          {/* Speech bubble arrow */}
          <div className="absolute right-0 top-1/2 transform translate-x-1 -translate-y-1/2 w-0 h-0 border-l-4 border-l-white/90 border-t-4 border-t-transparent border-b-4 border-b-transparent"></div>
        </motion.div>
        
        {/* Ambient particles */}
        {[...Array(5)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1.5 h-1.5 bg-blue-400 rounded-full"
            style={{
              left: `${Math.random() * 200 - 50}%`,
              top: `${Math.random() * 200 - 50}%`,
            }}
            animate={{
              y: [-10, -20, -10],
              opacity: [0, 1, 0],
              scale: [0, 1, 0],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 3,
            }}
          />
        ))}
      </motion.div>
    </motion.div>
  );
}