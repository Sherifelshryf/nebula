import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Trophy, Star, Medal, Target, BookOpen, Rocket, Users, Clock, Zap } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';

export interface Achievement {
  id: string;
  title: string;
  description: string;
  icon: React.ComponentType<{ className?: string }>;
  category: 'progress' | 'exploration' | 'learning' | 'time' | 'special';
  rarity: 'common' | 'rare' | 'epic' | 'legendary';
  condition: (gameState: any) => boolean;
  reward?: string;
  unlocked: boolean;
  unlockedAt?: Date;
}

export const ACHIEVEMENTS: Achievement[] = [
  {
    id: 'first_mission',
    title: 'First Steps',
    description: 'Complete your first ISS mission',
    icon: Rocket,
    category: 'progress',
    rarity: 'common',
    condition: (gameState) => gameState.completedLevels.length >= 1,
    reward: 'Space Cadet Badge',
    unlocked: false
  },
  {
    id: 'halfway_explorer',
    title: 'Halfway Explorer',
    description: 'Complete 50% of all missions',
    icon: Star,
    category: 'progress',
    rarity: 'rare',
    condition: (gameState) => gameState.completedLevels.length >= 5,
    reward: 'Astronaut Badge',
    unlocked: false
  },
  {
    id: 'mission_master',
    title: 'Mission Master',
    description: 'Complete all ISS history missions',
    icon: Trophy,
    category: 'progress',
    rarity: 'legendary',
    condition: (gameState) => gameState.completedLevels.length >= 10,
    reward: 'Space Station Commander Badge',
    unlocked: false
  },
  {
    id: 'speed_learner',
    title: 'Speed Learner',
    description: 'Complete 3 missions in under 5 minutes',
    icon: Zap,
    category: 'time',
    rarity: 'epic',
    condition: (gameState) => gameState.fastCompletions >= 3,
    reward: 'Lightning Badge',
    unlocked: false
  },
  {
    id: 'cupola_expert',
    title: 'Cupola Expert',
    description: 'Use the Cupola experience in 5 different missions',
    icon: Target,
    category: 'exploration',
    rarity: 'rare',
    condition: (gameState) => gameState.cupolaUses >= 5,
    reward: 'Earth Observer Badge',
    unlocked: false
  },
  {
    id: 'nbl_graduate',
    title: 'NBL Graduate',
    description: 'Complete NBL training in 8 missions',
    icon: Users,
    category: 'learning',
    rarity: 'epic',
    condition: (gameState) => gameState.nblCompletions >= 8,
    reward: 'Spacewalk Specialist Badge',
    unlocked: false
  },
  {
    id: 'mini_lab_scientist',
    title: 'Mini Lab Scientist',
    description: 'Complete all mini-lab experiments',
    icon: BookOpen,
    category: 'learning',
    rarity: 'rare',
    condition: (gameState) => gameState.miniLabsCompleted >= 5,
    reward: 'Research Scientist Badge',
    unlocked: false
  },
  {
    id: 'time_traveler',
    title: 'Time Traveler',
    description: 'Experience 25 years of ISS history',
    icon: Clock,
    category: 'special',
    rarity: 'legendary',
    condition: (gameState) => gameState.completedLevels.length >= 10 && gameState.totalTimeSpent >= 3600,
    reward: 'History Keeper Badge',
    unlocked: false
  }
];

interface AchievementNotificationProps {
  achievement: Achievement;
  show: boolean;
  onClose: () => void;
}

function AchievementNotification({ achievement, show, onClose }: AchievementNotificationProps) {
  const Icon = achievement.icon;
  
  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'from-gray-400 to-gray-600';
      case 'rare': return 'from-blue-400 to-blue-600';
      case 'epic': return 'from-purple-400 to-purple-600';
      case 'legendary': return 'from-yellow-400 to-orange-500';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  return (
    <AnimatePresence>
      {show && (
        <motion.div
          initial={{ opacity: 0, scale: 0.5, y: -100 }}
          animate={{ opacity: 1, scale: 1, y: 0 }}
          exit={{ opacity: 0, scale: 0.5, y: -100 }}
          className="fixed top-20 right-4 z-50 max-w-sm"
        >
          <Card className="bg-gradient-to-br from-slate-800 to-slate-900 border-2 border-yellow-400/50 shadow-2xl">
            <div className="p-6">
              <div className="flex items-center mb-4">
                <div className={`w-12 h-12 rounded-full bg-gradient-to-r ${getRarityColor(achievement.rarity)} flex items-center justify-center mr-4`}>
                  <Icon className="w-6 h-6 text-white" />
                </div>
                <div>
                  <h3 className="text-white font-bold">Achievement Unlocked!</h3>
                  <Badge variant="outline" className="text-xs border-yellow-400 text-yellow-400">
                    {achievement.rarity.toUpperCase()}
                  </Badge>
                </div>
              </div>
              
              <h4 className="text-lg font-bold text-white mb-2">{achievement.title}</h4>
              <p className="text-gray-300 text-sm mb-3">{achievement.description}</p>
              
              {achievement.reward && (
                <div className="bg-yellow-400/10 rounded-lg p-2 mb-3">
                  <p className="text-yellow-400 text-xs">
                    🏆 Reward: {achievement.reward}
                  </p>
                </div>
              )}
              
              <Button
                onClick={onClose}
                size="sm"
                className="w-full bg-yellow-400 hover:bg-yellow-500 text-black"
              >
                Awesome!
              </Button>
            </div>
          </Card>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

interface AchievementSystemProps {
  gameState: any;
  onAchievementUnlocked?: (achievement: Achievement) => void;
}

export function AchievementSystem({ gameState, onAchievementUnlocked }: AchievementSystemProps) {
  const [achievements, setAchievements] = useState<Achievement[]>(() => {
    // Load saved achievements on initial mount
    const saved = localStorage.getItem('achievements');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (error) {
        console.error('Failed to load achievements:', error);
      }
    }
    return ACHIEVEMENTS;
  });
  const [showNotification, setShowNotification] = useState(false);
  const [currentAchievement, setCurrentAchievement] = useState<Achievement | null>(null);

  useEffect(() => {
    // Check for newly unlocked achievements
    let hasChanges = false;
    const updatedAchievements = achievements.map(achievement => {
      if (!achievement.unlocked && achievement.condition(gameState)) {
        hasChanges = true;
        const unlockedAchievement = {
          ...achievement,
          unlocked: true,
          unlockedAt: new Date()
        };
        
        // Show notification
        setCurrentAchievement(unlockedAchievement);
        setShowNotification(true);
        
        // Call callback
        onAchievementUnlocked?.(unlockedAchievement);
        
        return unlockedAchievement;
      }
      return achievement;
    });
    
    if (hasChanges) {
      setAchievements(updatedAchievements);
      localStorage.setItem('achievements', JSON.stringify(updatedAchievements));
    }
  }, [gameState, onAchievementUnlocked]);

  const unlockedCount = achievements.filter(a => a.unlocked).length;
  const totalCount = achievements.length;
  const progressPercentage = (unlockedCount / totalCount) * 100;

  return (
    <>
      {/* Achievement Progress Indicator */}
      <div className="fixed bottom-4 right-4 z-40">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          className="bg-slate-800/90 backdrop-blur-sm rounded-full p-3 border border-yellow-400/30 shadow-lg"
        >
          <div className="flex items-center space-x-2">
            <Trophy className="w-5 h-5 text-yellow-400" />
            <span className="text-white text-sm font-medium">
              {unlockedCount}/{totalCount}
            </span>
            <div className="w-16 h-2 bg-gray-700 rounded-full overflow-hidden">
              <motion.div
                className="h-full bg-gradient-to-r from-yellow-400 to-orange-500"
                initial={{ width: 0 }}
                animate={{ width: `${progressPercentage}%` }}
                transition={{ duration: 1 }}
              />
            </div>
          </div>
        </motion.div>
      </div>

      {/* Achievement Notification */}
      {currentAchievement && (
        <AchievementNotification
          achievement={currentAchievement}
          show={showNotification}
          onClose={() => {
            setShowNotification(false);
            setTimeout(() => setCurrentAchievement(null), 300);
          }}
        />
      )}
    </>
  );
}

interface AchievementPanelProps {
  achievements: Achievement[];
  isVisible: boolean;
  onClose: () => void;
}

export function AchievementPanel({ achievements, isVisible, onClose }: AchievementPanelProps) {
  const categories = ['all', 'progress', 'exploration', 'learning', 'time', 'special'];
  const [selectedCategory, setSelectedCategory] = useState('all');

  const filteredAchievements = selectedCategory === 'all' 
    ? achievements 
    : achievements.filter(a => a.category === selectedCategory);

  const getRarityColor = (rarity: string) => {
    switch (rarity) {
      case 'common': return 'from-gray-400 to-gray-600';
      case 'rare': return 'from-blue-400 to-blue-600';
      case 'epic': return 'from-purple-400 to-purple-600';
      case 'legendary': return 'from-yellow-400 to-orange-500';
      default: return 'from-gray-400 to-gray-600';
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          onClick={onClose}
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="bg-slate-900 rounded-2xl p-6 max-w-4xl w-full max-h-[80vh] overflow-y-auto"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex justify-between items-center mb-6">
              <h2 className="text-2xl font-bold text-white">Achievements</h2>
              <Button onClick={onClose} variant="outline" size="sm">
                Close
              </Button>
            </div>

            {/* Category Filters */}
            <div className="flex flex-wrap gap-2 mb-6">
              {categories.map(category => (
                <Button
                  key={category}
                  onClick={() => setSelectedCategory(category)}
                  variant={selectedCategory === category ? "default" : "outline"}
                  size="sm"
                  className="capitalize"
                >
                  {category}
                </Button>
              ))}
            </div>

            {/* Achievement Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {filteredAchievements.map(achievement => {
                const Icon = achievement.icon;
                return (
                  <motion.div
                    key={achievement.id}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className={`relative p-4 rounded-lg border-2 transition-all duration-300 ${
                      achievement.unlocked
                        ? 'bg-gradient-to-br from-slate-800 to-slate-900 border-yellow-400/50'
                        : 'bg-slate-800/50 border-gray-600 opacity-60'
                    }`}
                  >
                    <div className="flex items-center mb-3">
                      <div className={`w-10 h-10 rounded-full bg-gradient-to-r ${getRarityColor(achievement.rarity)} flex items-center justify-center mr-3`}>
                        <Icon className="w-5 h-5 text-white" />
                      </div>
                      <div>
                        <Badge variant="outline" className="text-xs">
                          {achievement.rarity.toUpperCase()}
                        </Badge>
                      </div>
                    </div>

                    <h3 className={`font-bold mb-2 ${achievement.unlocked ? 'text-white' : 'text-gray-400'}`}>
                      {achievement.title}
                    </h3>
                    <p className={`text-sm mb-3 ${achievement.unlocked ? 'text-gray-300' : 'text-gray-500'}`}>
                      {achievement.description}
                    </p>

                    {achievement.reward && (
                      <div className="bg-yellow-400/10 rounded p-2 mb-2">
                        <p className="text-yellow-400 text-xs">
                          🏆 {achievement.reward}
                        </p>
                      </div>
                    )}

                    {achievement.unlocked && achievement.unlockedAt && (
                      <p className="text-xs text-gray-500">
                        Unlocked: {achievement.unlockedAt.toLocaleDateString()}
                      </p>
                    )}

                    {achievement.unlocked && (
                      <div className="absolute top-2 right-2">
                        <div className="w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                          <motion.div
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            className="w-3 h-3 bg-white rounded-full"
                          />
                        </div>
                      </div>
                    )}
                  </motion.div>
                );
              })}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}