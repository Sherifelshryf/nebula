import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Progress } from './ui/progress';
import { GameLevel } from '../types/game';
import { Lock, Star, Calendar, Rocket, CheckCircle, Zap } from 'lucide-react';
import { FloatingAvatars } from './FloatingAvatars';
import { useState } from 'react';
import { GameFeedback, AudioFeedback } from './GameFeedback';

interface LevelSelectorProps {
  levels: GameLevel[];
  onLevelSelect: (levelId: number) => void;
  completedLevels: number[];
}

export function LevelSelector({ levels, onLevelSelect, completedLevels }: LevelSelectorProps) {
  const progressPercentage = (completedLevels.length / levels.length) * 100;
  const [showRocketFeedback, setShowRocketFeedback] = useState(false);
  const [selectedLevelTitle, setSelectedLevelTitle] = useState('');

  const handleLevelSelect = (level: GameLevel) => {
    setSelectedLevelTitle(level.title);
    setShowRocketFeedback(true);
    setTimeout(() => {
      setShowRocketFeedback(false);
      onLevelSelect(level.id);
    }, 1500);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-slate-900 p-8 relative">
      {/* Floating Guide Avatar */}
      <FloatingAvatars variant="guide" position="top-left" />
      
      {/* Rocket Launch Feedback */}
      <GameFeedback
        type="rocket-launch"
        message={`Launching to ${selectedLevelTitle}`}
        show={showRocketFeedback}
        onComplete={() => setShowRocketFeedback(false)}
        duration={1500}
      />
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center mb-12"
        >
          <h1 className="text-4xl font-bold text-white mb-4">
            ISS History Timeline
          </h1>
          <p className="text-gray-300 text-lg mb-6">
            Select a mission to explore the International Space Station's incredible journey
          </p>
          
          <div className="max-w-md mx-auto">
            <div className="flex justify-between text-sm text-gray-400 mb-2">
              <span>Progress</span>
              <span>{completedLevels.length}/{levels.length} missions completed</span>
            </div>
            <Progress value={progressPercentage} className="h-2" />
          </div>
        </motion.div>

        {/* Level Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-6">
          {levels.map((level, index) => {
            const isUnlocked = index === 0 || completedLevels.includes(levels[index - 1].id);
            const isCompleted = completedLevels.includes(level.id);
            
            return (
              <motion.div
                key={level.id}
                initial={{ opacity: 0, y: 50 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="relative"
              >
                <button
                  onClick={() => {
                    console.log('Level button clicked:', level.id, 'isUnlocked:', isUnlocked);
                    if (isUnlocked) {
                      handleLevelSelect(level);
                    }
                  }}
                  disabled={!isUnlocked}
                  className={`
                    w-full h-48 p-6 rounded-xl border-2 transition-all duration-300 relative overflow-hidden
                    ${isCompleted 
                      ? 'bg-gradient-to-br from-green-600 to-emerald-700 border-green-400 hover:from-green-500 hover:to-emerald-600' 
                      : isUnlocked 
                      ? 'bg-gradient-to-br from-blue-600 to-purple-700 border-blue-400 hover:from-blue-500 hover:to-purple-600' 
                      : 'bg-gray-700 border-gray-600 cursor-not-allowed opacity-50'
                    }
                  `}
                >
                  <div className="flex flex-col items-center justify-center h-full text-center relative z-10">
                    {/* Status Icon */}
                    <div className="mb-3">
                      {isCompleted ? (
                        <Star className="w-8 h-8 text-yellow-300 fill-current" />
                      ) : isUnlocked ? (
                        <Rocket className="w-8 h-8 text-white" />
                      ) : (
                        <Lock className="w-8 h-8 text-gray-400" />
                      )}
                    </div>
                    
                    {/* Level Info */}
                    <div className="text-white">
                      <div className="flex items-center justify-center mb-2">
                        <Calendar className="w-4 h-4 mr-2" />
                        <span className="text-sm font-medium">{level.year}</span>
                      </div>
                      <h3 className="font-bold text-sm mb-2 leading-tight">
                        {level.title}
                      </h3>
                      <p className="text-xs opacity-90 line-clamp-3">
                        {level.description}
                      </p>
                    </div>
                    
                    {/* Mission Number */}
                    <div className="absolute top-2 right-2 bg-white/20 rounded-full w-8 h-8 flex items-center justify-center">
                      <span className="text-xs font-bold text-white">{level.id}</span>
                    </div>
                  </div>

                  {/* Background Pattern */}
                  <div className="absolute inset-0 opacity-10">
                    <div className="w-full h-full bg-gradient-to-br from-white/10 to-transparent" />
                  </div>
                </button>

                {/* Connection Line */}
                {index < levels.length - 1 && (
                  <div className="hidden lg:block absolute top-1/2 -right-3 w-6 h-0.5 bg-gray-500 z-0" />
                )}
              </motion.div>
            );
          })}
        </div>

        {/* Footer */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1 }}
          className="text-center mt-12"
        >
          <p className="text-gray-400 text-sm">
            Complete each mission to unlock the next chapter of the ISS story
          </p>
        </motion.div>
      </div>
    </div>
  );
}