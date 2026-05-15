import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent } from '../ui/card';
import { Button } from '../ui/button';
import { Badge } from '../ui/badge';
import { CheckCircle, Globe, Camera, Target } from 'lucide-react';
import { ImageWithFallback } from '../figma/ImageWithFallback';

interface EarthSpottingGameProps {
  onComplete: () => void;
  isCompleted: boolean;
}

interface SpotTarget {
  id: number;
  name: string;
  x: number;
  y: number;
  imageUrl: string;
  description: string;
  found: boolean;
}

export function EarthSpottingGame({ onComplete, isCompleted }: EarthSpottingGameProps) {
  const [gameStarted, setGameStarted] = useState(false);
  const [selectedTarget, setSelectedTarget] = useState<SpotTarget | null>(null);
  const [showImageModal, setShowImageModal] = useState(false);
  const [targets, setTargets] = useState<SpotTarget[]>([
    {
      id: 1,
      name: "Amazon Rainforest",
      x: 35,
      y: 60,
      imageUrl: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHx8fDE3NTg2NjA4NDF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "The world's largest tropical rainforest",
      found: false
    },
    {
      id: 2,
      name: "Sahara Desert",
      x: 52,
      y: 45,
      imageUrl: "https://images.unsplash.com/photo-1509316975850-ff9c5deb0cd9?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyN3x8fDE3NTg2NjA4NDF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "Earth's largest hot desert",
      found: false
    },
    {
      id: 3,
      name: "Great Barrier Reef",
      x: 75,
      y: 65,
      imageUrl: "https://images.unsplash.com/photo-1544551763-46a013bb70d5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwyfHx8fDE3NTg2NjA4NDF8MA&ixlib=rb-4.1.0&q=80&w=1080",
      description: "World's largest coral reef system",
      found: false
    }
  ]);

  const foundTargets = targets.filter(t => t.found).length;
  const allFound = foundTargets === targets.length;

  const handleEarthClick = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!gameStarted || allFound) return;

    const rect = event.currentTarget.getBoundingClientRect();
    const x = ((event.clientX - rect.left) / rect.width) * 100;
    const y = ((event.clientY - rect.top) / rect.height) * 100;

    // Check if click is near any target
    const clickedTarget = targets.find(target => 
      !target.found &&
      Math.sqrt(Math.pow(x - target.x, 2) + Math.pow(y - target.y, 2)) < 8
    );

    if (clickedTarget) {
      setTargets(prev => prev.map(t => 
        t.id === clickedTarget.id ? { ...t, found: true } : t
      ));
      setSelectedTarget(clickedTarget);
      setShowImageModal(true);
      
      // Auto-hide modal and check completion
      setTimeout(() => {
        setShowImageModal(false);
        setSelectedTarget(null);
        if (foundTargets + 1 === targets.length) {
          setTimeout(() => onComplete(), 1000);
        }
      }, 3000);
    }
  };

  const startGame = () => {
    setGameStarted(true);
    setTargets(prev => prev.map(t => ({ ...t, found: false })));
  };

  return (
    <Card className="bg-white/10 backdrop-blur-md border-white/20">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <Globe className="w-5 h-5 text-green-400 mr-2" />
            <h3 className="text-white font-semibold">Cupola Earth Spotting</h3>
          </div>
          {isCompleted && (
            <Badge className="bg-green-600 hover:bg-green-600">
              <CheckCircle className="w-4 h-4 mr-1" />
              Complete
            </Badge>
          )}
        </div>

        <div className="relative">
          {/* Earth View */}
          <motion.div
            className="relative bg-gradient-to-br from-blue-900 to-green-900 rounded-lg h-64 overflow-hidden border border-white/10 cursor-crosshair"
            onClick={handleEarthClick}
            whileHover={{ scale: gameStarted && !allFound ? 1.02 : 1 }}
            transition={{ duration: 0.2 }}
          >
            {/* Earth Surface Texture */}
            <div className="absolute inset-0 bg-gradient-to-r from-green-800/30 via-blue-800/30 to-brown-600/30 opacity-60"></div>
            
            {/* Continents (simplified) */}
            <div className="absolute top-8 left-8 w-32 h-24 bg-green-700/40 rounded-xl transform -rotate-12"></div>
            <div className="absolute top-16 right-12 w-28 h-20 bg-brown-600/40 rounded-lg transform rotate-6"></div>
            <div className="absolute bottom-8 left-16 w-24 h-16 bg-green-600/40 rounded-2xl"></div>

            {/* Cloud formations */}
            {[...Array(8)].map((_, i) => (
              <motion.div
                key={i}
                className="absolute bg-white/20 rounded-full"
                style={{
                  left: `${Math.random() * 80 + 10}%`,
                  top: `${Math.random() * 80 + 10}%`,
                  width: `${Math.random() * 20 + 10}px`,
                  height: `${Math.random() * 10 + 5}px`,
                }}
                animate={{
                  x: [0, Math.random() * 20 - 10],
                  opacity: [0.3, 0.7, 0.3],
                }}
                transition={{
                  duration: 4 + Math.random() * 2,
                  repeat: Infinity,
                  delay: Math.random() * 2,
                }}
              />
            ))}

            {/* Target Indicators */}
            {gameStarted && targets.map(target => (
              <motion.div
                key={target.id}
                className={`absolute w-6 h-6 flex items-center justify-center ${
                  target.found ? 'text-green-400' : 'text-red-400'
                }`}
                style={{
                  left: `${target.x}%`,
                  top: `${target.y}%`,
                  transform: 'translate(-50%, -50%)',
                }}
                animate={target.found ? {
                  scale: [1, 1.5, 1],
                } : {
                  scale: [1, 1.2, 1],
                  opacity: [0.7, 1, 0.7],
                }}
                transition={{
                  duration: target.found ? 0.5 : 2,
                  repeat: target.found ? 2 : Infinity,
                }}
              >
                {target.found ? <CheckCircle className="w-6 h-6" /> : <Target className="w-6 h-6" />}
              </motion.div>
            ))}

            {/* Success Overlay */}
            <AnimatePresence>
              {allFound && gameStarted && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="absolute inset-0 bg-green-500/20 flex items-center justify-center"
                >
                  <div className="text-center">
                    <motion.div
                      animate={{ rotate: 360, scale: [1, 1.2, 1] }}
                      transition={{ duration: 2, repeat: 2 }}
                      className="text-4xl mb-2"
                    >
                      🌍
                    </motion.div>
                    <h4 className="text-white font-bold">All Targets Spotted!</h4>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>

          {/* Image Modal */}
          <AnimatePresence>
            {showImageModal && selectedTarget && (
              <motion.div
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                className="absolute inset-0 bg-black/80 flex items-center justify-center p-4 rounded-lg"
              >
                <div className="bg-white/10 backdrop-blur-md rounded-lg p-4 max-w-xs border border-white/20">
                  <ImageWithFallback
                    src={selectedTarget.imageUrl}
                    alt={selectedTarget.name}
                    className="w-full h-32 object-cover rounded mb-3"
                  />
                  <h4 className="text-white font-bold mb-1">{selectedTarget.name}</h4>
                  <p className="text-gray-300 text-sm">{selectedTarget.description}</p>
                  <div className="flex items-center justify-center mt-3">
                    <Camera className="w-4 h-4 text-blue-400 mr-2" />
                    <span className="text-blue-400 text-sm">Photo captured!</span>
                  </div>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>

        {!gameStarted ? (
          <div className="mt-4 text-center">
            <Button 
              onClick={startGame}
              className="bg-green-600 hover:bg-green-700"
            >
              Start Earth Observation
            </Button>
            <p className="text-gray-400 text-sm mt-2">
              Click on the red targets to capture Earth imagery
            </p>
          </div>
        ) : (
          <div className="mt-4 flex items-center justify-between">
            <div className="text-gray-300 text-sm">
              Targets found: {foundTargets}/{targets.length}
            </div>
            {allFound && (
              <Badge className="bg-green-600">
                <CheckCircle className="w-4 h-4 mr-2" />
                Mission Complete!
              </Badge>
            )}
          </div>
        )}
      </CardContent>
    </Card>
  );
}