import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowLeft, Users, Wrench, Target, CheckCircle, AlertCircle } from 'lucide-react';

interface NeutralBuoyancyLabProps {
  onBack: () => void;
  onComplete: (score: number) => void;
}

interface SpaceSuit {
  id: string;
  name: string;
  description: string;
  mobility: number;
  protection: number;
  communication: number;
  color: string;
}

interface Experiment {
  id: string;
  title: string;
  description: string;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  points: number;
  completed: boolean;
  type: 'weight' | 'tools' | 'movement';
}

const spaceSuits: SpaceSuit[] = [
  {
    id: 'emu',
    name: 'EMU (Extravehicular Mobility Unit)',
    description: 'Classic NASA spacesuit used for spacewalks since 1982',
    mobility: 7,
    protection: 9,
    communication: 8,
    color: 'from-white to-gray-300'
  },
  {
    id: 'mus',
    name: 'Russian Orlan MKS',
    description: 'Russian-designed suit with rear-entry hatch system',
    mobility: 8,
    protection: 8,
    communication: 7,
    color: 'from-blue-400 to-blue-600'
  },
  {
    id: 'xemu',
    name: 'xEMU (Next-Gen)',
    description: 'Advanced suit designed for Artemis moon missions',
    mobility: 9,
    protection: 10,
    communication: 9,
    color: 'from-orange-400 to-red-500'
  }
];

const experiments: Experiment[] = [
  {
    id: 'weight-test',
    title: 'Neutral Buoyancy Weight Test',
    description: 'Adjust your weight to achieve perfect neutral buoyancy underwater',
    difficulty: 'Easy',
    points: 100,
    completed: false,
    type: 'weight'
  },
  {
    id: 'tool-discovery',
    title: 'Tool Familiarization',
    description: 'Learn to use specialized tools in the underwater environment',
    difficulty: 'Medium',
    points: 150,
    completed: false,
    type: 'tools'
  },
  {
    id: 'precision-movement',
    title: 'Precision Movement Training',
    description: 'Practice controlled movements and positioning techniques',
    difficulty: 'Hard',
    points: 200,
    completed: false,
    type: 'movement'
  }
];

export function NeutralBuoyancyLab({ onBack, onComplete }: NeutralBuoyancyLabProps) {
  const [selectedSuit, setSelectedSuit] = useState<SpaceSuit | null>(null);
  const [currentExperiment, setCurrentExperiment] = useState<string | null>(null);
  const [experimentList, setExperimentList] = useState<Experiment[]>(experiments);
  const [score, setScore] = useState(0);
  const [phase, setPhase] = useState<'suit-selection' | 'training' | 'experiments'>('suit-selection');
  const [showSimulation, setShowSimulation] = useState(false);

  const handleSuitSelect = (suit: SpaceSuit) => {
    setSelectedSuit(suit);
    setPhase('training');
  };

  const startExperiment = (experimentId: string) => {
    setCurrentExperiment(experimentId);
    setShowSimulation(true);
    
    // Simulate experiment completion after 3 seconds
    setTimeout(() => {
      completeExperiment(experimentId);
    }, 3000);
  };

  const completeExperiment = (experimentId: string) => {
    setExperimentList(prev => 
      prev.map(exp => 
        exp.id === experimentId 
          ? { ...exp, completed: true }
          : exp
      )
    );
    
    const experiment = experimentList.find(exp => exp.id === experimentId);
    if (experiment) {
      const newScore = score + experiment.points;
      setScore(newScore);
      
      // Check if all experiments completed
      const updatedList = experimentList.map(exp => 
        exp.id === experimentId ? { ...exp, completed: true } : exp
      );
      
      if (updatedList.every(exp => exp.completed)) {
        setTimeout(() => onComplete(newScore), 1000);
      }
    }
    
    setShowSimulation(false);
    setCurrentExperiment(null);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-500';
      case 'Medium': return 'bg-yellow-500';
      case 'Hard': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  return (
    <div className="min-h-screen p-4">
      {/* Header */}
      <motion.div 
        className="flex justify-between items-center mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Button
          onClick={onBack}
          variant="outline"
          className="border-blue-400/30 text-blue-300 hover:bg-blue-400/10 hover:text-white"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>
        
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white">Neutral Buoyancy Lab 🏊‍♂️</h1>
          <p className="text-gray-300">Underwater Astronaut Training Simulation</p>
        </div>
        
        <Badge className="bg-blue-500 text-white px-4 py-2">
          Score: {score}
        </Badge>
      </motion.div>

      {/* Suit Selection Phase */}
      {phase === 'suit-selection' && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-6xl mx-auto"
        >
          <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20 mb-8">
            <div className="text-center mb-8">
              <Users className="w-16 h-16 mx-auto mb-4 text-blue-400" />
              <h2 className="text-2xl font-bold text-white mb-4">Choose Your Spacesuit</h2>
              <p className="text-gray-300 max-w-2xl mx-auto">
                Select a spacesuit for your underwater training session. Each suit has different 
                characteristics that will affect your performance in the Neutral Buoyancy Lab.
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {spaceSuits.map((suit) => (
                <motion.div
                  key={suit.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Card 
                    className="p-6 bg-white/10 border-white/20 hover:bg-white/15 transition-all cursor-pointer h-full"
                    onClick={() => handleSuitSelect(suit)}
                  >
                    <div className="text-center">
                      <div className={`w-20 h-20 mx-auto mb-4 bg-gradient-to-r ${suit.color} rounded-full flex items-center justify-center shadow-lg`}>
                        <Users className="w-10 h-10 text-gray-700" />
                      </div>
                      
                      <h3 className="text-white font-bold mb-2">{suit.name}</h3>
                      <p className="text-gray-300 text-sm mb-4">{suit.description}</p>
                      
                      <div className="space-y-2">
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400 text-sm">Mobility:</span>
                          <div className="flex gap-1">
                            {Array.from({ length: 10 }).map((_, i) => (
                              <div
                                key={i}
                                className={`w-2 h-2 rounded-full ${
                                  i < suit.mobility ? 'bg-green-400' : 'bg-gray-600'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400 text-sm">Protection:</span>
                          <div className="flex gap-1">
                            {Array.from({ length: 10 }).map((_, i) => (
                              <div
                                key={i}
                                className={`w-2 h-2 rounded-full ${
                                  i < suit.protection ? 'bg-blue-400' : 'bg-gray-600'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                        
                        <div className="flex justify-between items-center">
                          <span className="text-gray-400 text-sm">Communication:</span>
                          <div className="flex gap-1">
                            {Array.from({ length: 10 }).map((_, i) => (
                              <div
                                key={i}
                                className={`w-2 h-2 rounded-full ${
                                  i < suit.communication ? 'bg-purple-400' : 'bg-gray-600'
                                }`}
                              />
                            ))}
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}

      {/* Training Overview Phase */}
      {phase === 'training' && selectedSuit && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-6xl mx-auto"
        >
          {/* Selected Suit Display */}
          <Card className="p-6 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-md border-blue-400/30 mb-8">
            <div className="flex items-center gap-6">
              <div className={`w-16 h-16 bg-gradient-to-r ${selectedSuit.color} rounded-full flex items-center justify-center`}>
                <Users className="w-8 h-8 text-gray-700" />
              </div>
              <div>
                <h3 className="text-xl font-bold text-white mb-2">
                  Suited Up: {selectedSuit.name}
                </h3>
                <p className="text-gray-300">{selectedSuit.description}</p>
              </div>
              <Button
                onClick={() => setPhase('experiments')}
                className="ml-auto bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white px-8 py-3"
              >
                Begin Training
              </Button>
            </div>
          </Card>

          {/* NBL Environment */}
          <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">
                Welcome to the Neutral Buoyancy Laboratory
              </h2>
              <p className="text-gray-300 max-w-3xl mx-auto">
                The NBL is a massive indoor pool where astronauts train for spacewalks. The pool is 
                202 feet long, 102 feet wide, and 40 feet deep - large enough to hold full-scale 
                mockups of spacecraft components.
              </p>
            </div>

            <div className="relative h-80 bg-gradient-to-b from-blue-900/30 to-blue-600/50 rounded-lg mb-6 overflow-hidden">
              <ImageWithFallback
                src="https://images.unsplash.com/photo-1663969736515-6b7d9cce6e4c?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx1bmRlcndhdGVyJTIwYXN0cm9uYXV0JTIwdHJhaW5pbmclMjBwb29sfGVufDF8fHx8MTc1OTI0NzgyOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                alt="Neutral Buoyancy Lab"
                className="w-full h-full object-cover opacity-50"
              />
              
              {/* Floating training elements */}
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div
                  className="w-12 h-12 bg-white/80 rounded-full flex items-center justify-center"
                  animate={{
                    y: [-10, 10, -10],
                    rotate: [0, 180, 360]
                  }}
                  transition={{
                    duration: 4,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <Users className="w-6 h-6 text-blue-600" />
                </motion.div>
              </div>

              {/* Simulated underwater particles */}
              {Array.from({ length: 20 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-white/60 rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 100}%`,
                  }}
                  animate={{
                    y: [0, -50, 0],
                    opacity: [0.6, 0.2, 0.6],
                  }}
                  transition={{
                    duration: 3 + Math.random() * 2,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                  }}
                />
              ))}
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                  <Target className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white font-bold mb-2">Precision Training</h3>
                <p className="text-gray-300 text-sm">
                  Learn to move with precision in a weightless-like environment
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                  <Wrench className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white font-bold mb-2">Tool Mastery</h3>
                <p className="text-gray-300 text-sm">
                  Practice using space tools while wearing bulky gloves
                </p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-white font-bold mb-2">Team Coordination</h3>
                <p className="text-gray-300 text-sm">
                  Work with safety divers and communicate effectively
                </p>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Experiments Phase */}
      {phase === 'experiments' && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-6xl mx-auto"
        >
          <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20">
            <h2 className="text-2xl font-bold text-white mb-6 text-center">Training Exercises</h2>
            
            <div className="grid md:grid-cols-3 gap-6">
              {experimentList.map((experiment) => (
                <motion.div
                  key={experiment.id}
                  whileHover={{ scale: 1.02 }}
                  className={`p-6 rounded-lg border transition-all ${
                    experiment.completed
                      ? 'bg-green-500/20 border-green-400/50'
                      : 'bg-white/10 border-white/20 hover:bg-white/15'
                  }`}
                >
                  <div className="text-center">
                    <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
                      experiment.completed 
                        ? 'bg-green-500' 
                        : experiment.type === 'weight'
                        ? 'bg-gradient-to-r from-blue-500 to-cyan-500'
                        : experiment.type === 'tools'
                        ? 'bg-gradient-to-r from-green-500 to-emerald-500'
                        : 'bg-gradient-to-r from-purple-500 to-pink-500'
                    }`}>
                      {experiment.completed ? (
                        <CheckCircle className="w-8 h-8 text-white" />
                      ) : experiment.type === 'weight' ? (
                        <Target className="w-8 h-8 text-white" />
                      ) : experiment.type === 'tools' ? (
                        <Wrench className="w-8 h-8 text-white" />
                      ) : (
                        <Users className="w-8 h-8 text-white" />
                      )}
                    </div>
                    
                    <Badge className={`${getDifficultyColor(experiment.difficulty)} text-white mb-3`}>
                      {experiment.difficulty}
                    </Badge>
                    
                    <h3 className="text-white font-bold mb-2">{experiment.title}</h3>
                    <p className="text-gray-300 text-sm mb-4">{experiment.description}</p>
                    
                    <div className="flex justify-between items-center mb-4">
                      <span className="text-blue-400">Points:</span>
                      <Badge className="bg-yellow-500 text-black">{experiment.points}</Badge>
                    </div>
                    
                    {experiment.completed ? (
                      <Badge className="bg-green-500 text-white w-full py-2">
                        ✓ Completed
                      </Badge>
                    ) : (
                      <Button
                        onClick={() => startExperiment(experiment.id)}
                        disabled={currentExperiment !== null}
                        className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
                      >
                        Start Exercise
                      </Button>
                    )}
                  </div>
                </motion.div>
              ))}
            </div>
          </Card>
        </motion.div>
      )}

      {/* Simulation Modal */}
      {showSimulation && currentExperiment && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
        >
          <Card className="p-8 bg-blue-900/80 backdrop-blur-md border-blue-400/30 max-w-2xl mx-4">
            <div className="text-center">
              <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-blue-400 to-cyan-500 rounded-full flex items-center justify-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                >
                  <AlertCircle className="w-10 h-10 text-white" />
                </motion.div>
              </div>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                Training in Progress...
              </h3>
              
              <p className="text-gray-300 mb-6">
                {currentExperiment === 'weight-test' && 
                  "Adjusting ballast weights to achieve neutral buoyancy. Finding the perfect balance where you neither sink nor float."
                }
                {currentExperiment === 'tool-discovery' && 
                  "Learning to manipulate tools underwater while wearing pressurized gloves. Practicing precise movements."
                }
                {currentExperiment === 'precision-movement' && 
                  "Practicing controlled translation and rotation. Learning to move efficiently without wasted motion."
                }
              </p>
              
              <div className="w-full bg-blue-900/50 rounded-full h-2 mb-4">
                <motion.div
                  className="bg-gradient-to-r from-blue-400 to-cyan-500 h-2 rounded-full"
                  initial={{ width: 0 }}
                  animate={{ width: '100%' }}
                  transition={{ duration: 3 }}
                />
              </div>
              
              <p className="text-blue-300 text-sm">
                Simulating underwater conditions...
              </p>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Training Complete */}
      {experimentList.every(exp => exp.completed) && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto mt-8"
        >
          <Card className="p-8 bg-gradient-to-r from-green-500/20 to-blue-500/20 backdrop-blur-md border-green-400/30 text-center">
            <CheckCircle className="w-16 h-16 mx-auto mb-4 text-green-400" />
            <h3 className="text-3xl font-bold text-white mb-4">
              🎉 NBL Training Complete!
            </h3>
            <p className="text-gray-300 text-lg mb-6">
              You've successfully completed all underwater training exercises. 
              Final Score: {score} points
            </p>
            <p className="text-gray-400 mb-6">
              You're now ready for the Cupola Experience mission!
            </p>
            <Button
              onClick={onBack}
              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-3"
            >
              Continue to Mission 3
            </Button>
          </Card>
        </motion.div>
      )}
    </div>
  );
}