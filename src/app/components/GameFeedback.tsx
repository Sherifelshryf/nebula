import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, Rocket, Star, Zap, Sparkles } from 'lucide-react';
import { useEffect, useState } from 'react';

interface GameFeedbackProps {
  type: 'success' | 'achievement' | 'completion' | 'rocket-launch';
  message: string;
  show: boolean;
  onComplete?: () => void;
  duration?: number;
}

export function GameFeedback({ 
  type, 
  message, 
  show, 
  onComplete, 
  duration = 3000 
}: GameFeedbackProps) {
  const [soundPlayed, setSoundPlayed] = useState(false);

  useEffect(() => {
    if (show && !soundPlayed) {
      setSoundPlayed(true);
      // Simulate sound feedback with visual cues
      
      if (onComplete) {
        const timer = setTimeout(onComplete, duration);
        return () => clearTimeout(timer);
      }
    }
    
    if (!show) {
      setSoundPlayed(false);
    }
  }, [show, soundPlayed, onComplete, duration]);

  const getFeedbackConfig = () => {
    switch (type) {
      case 'success':
        return {
          icon: CheckCircle,
          color: 'from-green-400 to-emerald-500',
          bgColor: 'bg-green-600/20',
          borderColor: 'border-green-400/50',
          particles: 8,
          particleColor: 'bg-green-400'
        };
      case 'achievement':
        return {
          icon: Star,
          color: 'from-yellow-400 to-orange-500',
          bgColor: 'bg-yellow-600/20',
          borderColor: 'border-yellow-400/50',
          particles: 12,
          particleColor: 'bg-yellow-400'
        };
      case 'completion':
        return {
          icon: Sparkles,
          color: 'from-purple-400 to-pink-500',
          bgColor: 'bg-purple-600/20',
          borderColor: 'border-purple-400/50',
          particles: 15,
          particleColor: 'bg-purple-400'
        };
      case 'rocket-launch':
        return {
          icon: Rocket,
          color: 'from-blue-400 to-cyan-500',
          bgColor: 'bg-blue-600/20',
          borderColor: 'border-blue-400/50',
          particles: 10,
          particleColor: 'bg-blue-400'
        };
      default:
        return {
          icon: CheckCircle,
          color: 'from-green-400 to-emerald-500',
          bgColor: 'bg-green-600/20',
          borderColor: 'border-green-400/50',
          particles: 8,
          particleColor: 'bg-green-400'
        };
    }
  };

  const config = getFeedbackConfig();
  const Icon = config.icon;

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8, y: 50 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.8, y: -50 }}
          className="fixed top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 z-50"
        >
          <div className={`relative ${config.bgColor} backdrop-blur-md rounded-2xl p-8 border ${config.borderColor} shadow-2xl max-w-sm`}>
            {/* Main content */}
            <div className="text-center relative z-10">
              <motion.div
                initial={{ scale: 0 }}
                animate={{ scale: 1 }}
                transition={{ 
                  delay: 0.2, 
                  type: "spring", 
                  stiffness: 200,
                  damping: 10
                }}
                className="mb-4"
              >
                <div className={`w-16 h-16 mx-auto rounded-full bg-gradient-to-r ${config.color} flex items-center justify-center mb-4 shadow-lg`}>
                  <motion.div
                    animate={type === 'rocket-launch' ? {
                      y: [0, -5, 0],
                      rotate: [0, 10, -10, 0]
                    } : {
                      rotate: [0, 360]
                    }}
                    transition={type === 'rocket-launch' ? {
                      duration: 1,
                      repeat: 2
                    } : {
                      duration: 1,
                      ease: "easeInOut"
                    }}
                  >
                    <Icon className="w-8 h-8 text-white" />
                  </motion.div>
                </div>
              </motion.div>

              <motion.h3
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-xl font-bold text-white mb-2"
              >
                {message}
              </motion.h3>

              {type === 'rocket-launch' && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.6 }}
                  className="text-blue-200 text-sm"
                >
                  Mission Control: All systems go! 🚀
                </motion.p>
              )}
            </div>

            {/* Particle effects */}
            {[...Array(config.particles)].map((_, i) => (
              <motion.div
                key={i}
                className={`absolute w-2 h-2 ${config.particleColor} rounded-full`}
                style={{
                  left: '50%',
                  top: '50%',
                }}
                initial={{ 
                  scale: 0,
                  x: 0,
                  y: 0,
                  opacity: 1
                }}
                animate={{
                  scale: [0, 1, 0],
                  x: (Math.random() - 0.5) * 200,
                  y: (Math.random() - 0.5) * 200,
                  opacity: [1, 1, 0],
                }}
                transition={{
                  duration: 2,
                  delay: 0.3 + (i * 0.05),
                  ease: "easeOut"
                }}
              />
            ))}

            {/* Shockwave effect for rocket launch */}
            {type === 'rocket-launch' && (
              <motion.div
                className="absolute inset-0 border-2 border-blue-400 rounded-2xl"
                initial={{ scale: 1, opacity: 0.8 }}
                animate={{ scale: 2, opacity: 0 }}
                transition={{ duration: 1.5, delay: 0.5 }}
              />
            )}

            {/* Progress indicator */}
            <motion.div
              className="absolute bottom-0 left-0 right-0 h-1 bg-white/20 rounded-b-2xl overflow-hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 1 }}
            >
              <motion.div
                className={`h-full bg-gradient-to-r ${config.color}`}
                initial={{ width: '100%' }}
                animate={{ width: '0%' }}
                transition={{ duration: duration / 1000, ease: "linear" }}
              />
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Sound feedback component (visual representation of audio)
export function AudioFeedback({ type }: { type: 'ping' | 'whoosh' | 'success' | 'rocket' }) {
  return (
    <motion.div
      initial={{ scale: 0 }}
      animate={{ scale: [0, 1.5, 0] }}
      transition={{ duration: 0.6 }}
      className="fixed top-4 right-4 z-40"
    >
      <div className="relative">
        {/* Sound wave visualization */}
        {[...Array(3)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-8 h-8 border-2 border-white/30 rounded-full"
            initial={{ scale: 0, opacity: 1 }}
            animate={{ scale: 2 + i, opacity: 0 }}
            transition={{
              duration: 1,
              delay: i * 0.1,
              ease: "easeOut"
            }}
          />
        ))}
        
        <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
          {type === 'ping' && '📡'}
          {type === 'whoosh' && '💨'}
          {type === 'success' && '✅'}
          {type === 'rocket' && '🚀'}
        </div>
      </div>
    </motion.div>
  );
}