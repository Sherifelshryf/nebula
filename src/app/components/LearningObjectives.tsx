import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CheckCircle, Circle, BookOpen, Target, Star, Brain, Clock } from 'lucide-react';
import { Card } from './ui/card';
import { Progress } from './ui/progress';
import { Badge } from './ui/badge';
import { Button } from './ui/button';

export interface LearningObjective {
  id: string;
  title: string;
  description: string;
  category: 'knowledge' | 'skill' | 'understanding' | 'application';
  difficulty: 'beginner' | 'intermediate' | 'advanced';
  estimatedTime: number; // minutes
  completed: boolean;
  progress: number; // 0-100
  requirements?: string[];
  reward?: string;
}

export const ISS_LEARNING_OBJECTIVES: LearningObjective[] = [
  {
    id: 'iss_history_basics',
    title: 'ISS History Foundations',
    description: 'Understand the timeline of ISS construction and key milestones',
    category: 'knowledge',
    difficulty: 'beginner',
    estimatedTime: 15,
    completed: false,
    progress: 0,
    requirements: ['Complete first 3 missions'],
    reward: 'History Explorer Badge'
  },
  {
    id: 'international_cooperation',
    title: 'International Space Cooperation',
    description: 'Learn about the partnership between space agencies',
    category: 'understanding',
    difficulty: 'intermediate',
    estimatedTime: 20,
    completed: false,
    progress: 0,
    requirements: ['Complete 5 missions', 'Use Cupola experience'],
    reward: 'Diplomacy Badge'
  },
  {
    id: 'microgravity_science',
    title: 'Microgravity Research',
    description: 'Understand how microgravity affects experiments and daily life',
    category: 'knowledge',
    difficulty: 'intermediate',
    estimatedTime: 25,
    completed: false,
    progress: 0,
    requirements: ['Complete all mini-labs', 'Complete NBL training 3 times'],
    reward: 'Scientist Badge'
  },
  {
    id: 'spacewalk_operations',
    title: 'Spacewalk Procedures',
    description: 'Learn about EVA operations and safety protocols',
    category: 'skill',
    difficulty: 'advanced',
    estimatedTime: 30,
    completed: false,
    progress: 0,
    requirements: ['Complete NBL training 5 times', 'Complete all-female spacewalk mission'],
    reward: 'EVA Specialist Badge'
  },
  {
    id: 'earth_observation',
    title: 'Earth Observation from Space',
    description: 'Master the use of ISS for Earth monitoring and research',
    category: 'application',
    difficulty: 'intermediate',
    estimatedTime: 20,
    completed: false,
    progress: 0,
    requirements: ['Use Cupola experience 5 times', 'Complete Earth-related missions'],
    reward: 'Earth Observer Badge'
  },
  {
    id: 'space_station_systems',
    title: 'Space Station Systems',
    description: 'Understand life support, power, and communication systems',
    category: 'knowledge',
    difficulty: 'advanced',
    estimatedTime: 35,
    completed: false,
    progress: 0,
    requirements: ['Complete all 10 missions', 'Use all experiences'],
    reward: 'Systems Engineer Badge'
  },
  {
    id: 'future_exploration',
    title: 'Future of Space Exploration',
    description: 'Analyze how ISS research contributes to future Mars missions',
    category: 'understanding',
    difficulty: 'advanced',
    estimatedTime: 25,
    completed: false,
    progress: 0,
    requirements: ['Complete all objectives', 'Spend 2+ hours in game'],
    reward: 'Visionary Badge'
  }
];

interface LearningObjectivesProps {
  gameState: any;
  onObjectiveComplete?: (objective: LearningObjective) => void;
}

export function LearningObjectives({ gameState, onObjectiveComplete }: LearningObjectivesProps) {
  const [objectives, setObjectives] = useState<LearningObjective[]>(ISS_LEARNING_OBJECTIVES);
  const [showPanel, setShowPanel] = useState(false);
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  
  useEffect(() => {
    // Load saved objectives
    const saved = localStorage.getItem('learning-objectives');
    if (saved) {
      try {
        setObjectives(JSON.parse(saved));
      } catch (error) {
        console.error('Failed to load learning objectives:', error);
      }
    }
  }, []);

  useEffect(() => {
    // Update objectives based on game state
    let hasChanges = false;
    const updatedObjectives = objectives.map(objective => {
      const newProgress = calculateProgress(objective, gameState);
      const isCompleted = newProgress >= 100;
      
      // Only update if there's actually a change
      if (objective.progress !== newProgress || objective.completed !== isCompleted) {
        hasChanges = true;
        
        if (isCompleted && !objective.completed) {
          onObjectiveComplete?.(objective);
        }
        
        return {
          ...objective,
          progress: newProgress,
          completed: isCompleted
        };
      }
      
      return objective;
    });
    
    if (hasChanges) {
      setObjectives(updatedObjectives);
      localStorage.setItem('learning-objectives', JSON.stringify(updatedObjectives));
    }
  }, [gameState, onObjectiveComplete]);

  const calculateProgress = (objective: LearningObjective, gameState: any): number => {
    switch (objective.id) {
      case 'iss_history_basics':
        return Math.min((gameState.completedLevels.length / 3) * 100, 100);
      
      case 'international_cooperation':
        const cooperationProgress = (gameState.completedLevels.length >= 5 ? 50 : 0) + 
                                  (gameState.cupolaUses >= 1 ? 50 : 0);
        return Math.min(cooperationProgress, 100);
      
      case 'microgravity_science':
        const scienceProgress = (gameState.miniLabsCompleted >= 5 ? 50 : (gameState.miniLabsCompleted / 5) * 50) +
                               (gameState.nblCompletions >= 3 ? 50 : (gameState.nblCompletions / 3) * 50);
        return Math.min(scienceProgress, 100);
      
      case 'spacewalk_operations':
        const evaProgress = (gameState.nblCompletions >= 5 ? 70 : (gameState.nblCompletions / 5) * 70) +
                           (gameState.completedLevels.includes(8) ? 30 : 0); // All-female spacewalk mission
        return Math.min(evaProgress, 100);
      
      case 'earth_observation':
        const earthProgress = (gameState.cupolaUses >= 5 ? 70 : (gameState.cupolaUses / 5) * 70) +
                             (gameState.completedLevels.filter((level: number) => [1, 3, 9].includes(level)).length / 3) * 30;
        return Math.min(earthProgress, 100);
      
      case 'space_station_systems':
        const systemsProgress = (gameState.completedLevels.length / 10) * 60 +
                               ((gameState.cupolaUses > 0 && gameState.nblCompletions > 0 && gameState.miniLabsCompleted > 0) ? 40 : 0);
        return Math.min(systemsProgress, 100);
      
      case 'future_exploration':
        const futureProgress = (objectives.filter(obj => obj.completed && obj.id !== 'future_exploration').length / 6) * 70 +
                              (gameState.totalTimeSpent >= 7200000 ? 30 : (gameState.totalTimeSpent / 7200000) * 30); // 2 hours
        return Math.min(futureProgress, 100);
      
      default:
        return 0;
    }
  };

  const completedCount = objectives.filter(obj => obj.completed).length;
  const totalCount = objectives.length;
  const overallProgress = (completedCount / totalCount) * 100;

  const categories = ['all', 'knowledge', 'skill', 'understanding', 'application'];
  const filteredObjectives = selectedCategory === 'all' 
    ? objectives 
    : objectives.filter(obj => obj.category === selectedCategory);

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'beginner': return 'bg-green-500';
      case 'intermediate': return 'bg-yellow-500';
      case 'advanced': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'knowledge': return BookOpen;
      case 'skill': return Target;
      case 'understanding': return Brain;
      case 'application': return Star;
      default: return Circle;
    }
  };

  return (
    <>
      {/* Learning Progress Indicator */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="fixed top-4 left-1/2 transform -translate-x-1/2 z-40"
      >
        <Card className="bg-slate-900/90 backdrop-blur-sm border-slate-700 px-4 py-2">
          <div className="flex items-center space-x-3 text-white">
            <BookOpen className="w-4 h-4" />
            <span className="text-sm font-medium">Learning Progress</span>
            <div className="flex items-center space-x-2">
              <div className="w-20 h-2 bg-slate-700 rounded-full overflow-hidden">
                <motion.div
                  className="h-full bg-gradient-to-r from-blue-400 to-purple-500"
                  initial={{ width: 0 }}
                  animate={{ width: `${overallProgress}%` }}
                  transition={{ duration: 1 }}
                />
              </div>
              <span className="text-xs">{completedCount}/{totalCount}</span>
            </div>
            <Button
              onClick={() => setShowPanel(true)}
              variant="ghost"
              size="sm"
              className="text-white hover:text-blue-400 p-1"
            >
              View Details
            </Button>
          </div>
        </Card>
      </motion.div>

      {/* Learning Objectives Panel */}
      <AnimatePresence>
        {showPanel && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4"
            onClick={() => setShowPanel(false)}
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              className="bg-slate-900 rounded-2xl p-6 max-w-4xl w-full max-h-[80vh] overflow-y-auto"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex justify-between items-center mb-6">
                <div>
                  <h2 className="text-2xl font-bold text-white flex items-center">
                    <BookOpen className="w-6 h-6 mr-2" />
                    Learning Objectives
                  </h2>
                  <p className="text-gray-400 text-sm mt-1">
                    Track your educational progress through the ISS journey
                  </p>
                </div>
                <Button onClick={() => setShowPanel(false)} variant="outline" size="sm">
                  Close
                </Button>
              </div>

              {/* Overall Progress */}
              <Card className="bg-slate-800 border-slate-700 p-4 mb-6">
                <div className="flex items-center justify-between mb-3">
                  <h3 className="text-white font-semibold">Overall Learning Progress</h3>
                  <span className="text-blue-400 font-bold">{Math.round(overallProgress)}%</span>
                </div>
                <Progress value={overallProgress} className="h-3" />
                <p className="text-gray-400 text-sm mt-2">
                  {completedCount} of {totalCount} objectives completed
                </p>
              </Card>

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

              {/* Objectives Grid */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                {filteredObjectives.map(objective => {
                  const CategoryIcon = getCategoryIcon(objective.category);
                  const isCompleted = objective.completed;
                  
                  return (
                    <motion.div
                      key={objective.id}
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      className={`relative p-4 rounded-lg border-2 transition-all duration-300 ${
                        isCompleted
                          ? 'bg-gradient-to-br from-green-900/50 to-emerald-900/50 border-green-500/50'
                          : 'bg-slate-800/50 border-slate-600'
                      }`}
                    >
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex items-center">
                          <div className={`w-8 h-8 rounded-full bg-gradient-to-r from-blue-500 to-purple-600 flex items-center justify-center mr-3`}>
                            <CategoryIcon className="w-4 h-4 text-white" />
                          </div>
                          <div>
                            <Badge 
                              variant="outline" 
                              className={`text-xs ${getDifficultyColor(objective.difficulty)} text-white border-none`}
                            >
                              {objective.difficulty}
                            </Badge>
                          </div>
                        </div>
                        {isCompleted && (
                          <CheckCircle className="w-6 h-6 text-green-400" />
                        )}
                      </div>

                      <h3 className={`font-bold mb-2 ${isCompleted ? 'text-white' : 'text-gray-300'}`}>
                        {objective.title}
                      </h3>
                      <p className={`text-sm mb-3 ${isCompleted ? 'text-gray-300' : 'text-gray-400'}`}>
                        {objective.description}
                      </p>

                      {/* Progress Bar */}
                      <div className="mb-3">
                        <div className="flex justify-between text-xs text-gray-400 mb-1">
                          <span>Progress</span>
                          <span>{Math.round(objective.progress)}%</span>
                        </div>
                        <Progress value={objective.progress} className="h-2" />
                      </div>

                      {/* Time Estimate */}
                      <div className="flex items-center text-xs text-gray-500 mb-2">
                        <Clock className="w-3 h-3 mr-1" />
                        ~{objective.estimatedTime} minutes
                      </div>

                      {/* Requirements */}
                      {objective.requirements && (
                        <div className="text-xs text-gray-500 mb-2">
                          <strong>Requirements:</strong>
                          <ul className="list-disc list-inside ml-2 mt-1">
                            {objective.requirements.map((req, idx) => (
                              <li key={idx}>{req}</li>
                            ))}
                          </ul>
                        </div>
                      )}

                      {/* Reward */}
                      {objective.reward && (
                        <div className={`text-xs ${isCompleted ? 'text-yellow-400' : 'text-gray-500'}`}>
                          🏆 Reward: {objective.reward}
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
    </>
  );
}