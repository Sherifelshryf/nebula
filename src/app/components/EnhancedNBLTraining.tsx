import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { NBLPhysicsSimulation } from './NBLPhysicsSimulation';
import { NBLTrainingGuide } from './NBLTrainingGuide';
import { ArrowLeft, Users, Wrench, Target, CheckCircle, AlertCircle, Clock, Gauge, Shield, Radio } from 'lucide-react';

interface EnhancedNBLTrainingProps {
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
  realWorldUse: string;
  weight: string;
  features: string[];
}

interface TrainingExercise {
  id: string;
  title: string;
  description: string;
  difficulty: 'Beginner' | 'Intermediate' | 'Advanced';
  duration: string;
  points: number;
  completed: boolean;
  type: 'eva' | 'maintenance' | 'emergency' | 'research';
  realWorldApplication: string;
  safetyRequirements: string[];
}

const realSpaceSuits: SpaceSuit[] = [
  {
    id: 'emu',
    name: 'EMU (Extravehicular Mobility Unit)',
    description: 'The workhorse spacesuit used for ISS spacewalks since 1982, providing life support for up to 8 hours.',
    mobility: 7,
    protection: 9,
    communication: 8,
    color: 'from-white to-gray-300',
    realWorldUse: 'Primary suit for ISS EVAs and Space Shuttle missions',
    weight: '~113 kg (248 lbs) including life support backpack',
    features: [
      'Primary Life Support System (PLSS)',
      'Simplified Aid For EVA Rescue (SAFER)',
      '14-layer thermal micrometeoroid garment',
      'Hard Upper Torso with built-in controls'
    ]
  },
  {
    id: 'orlan',
    name: 'Russian Orlan MKS',
    description: 'Semi-rigid spacesuit with unique rear-entry design, used by Russian cosmonauts for EVAs.',
    mobility: 8,
    protection: 8,
    communication: 7,
    color: 'from-blue-400 to-blue-600',
    realWorldUse: 'Standard EVA suit for Russian segment operations',
    weight: '~112 kg (247 lbs) with life support system',
    features: [
      'Rear-entry hatch system',
      '6-hour autonomous operation',
      'Integrated cooling system', 
      'Semi-rigid torso construction'
    ]
  },
  {
    id: 'xemu',
    name: 'xEMU (Exploration Extravehicular Mobility Unit)',
    description: 'Next-generation spacesuit designed for Artemis lunar missions with enhanced mobility and life support.',
    mobility: 9,
    protection: 10,
    communication: 9,
    color: 'from-orange-400 to-red-500',
    realWorldUse: 'Future lunar surface operations and advanced ISS EVAs',
    weight: '~64 kg (140 lbs) - significantly lighter than current suits',
    features: [
      'Enhanced mobility joints',
      '8+ hour life support capability',
      'Advanced dust mitigation',
      'Improved helmet visibility and lighting'
    ]
  }
];

const realTrainingExercises: TrainingExercise[] = [
  {
    id: 'basic-translation',
    title: 'Basic Translation & Orientation',
    description: 'Learn fundamental movement techniques used by astronauts during spacewalks, including body positioning and momentum conservation.',
    difficulty: 'Beginner',
    duration: '45 minutes',
    points: 150,
    completed: false,
    type: 'eva',
    realWorldApplication: 'Essential for all EVA operations - astronauts must master 3D movement without gravity',
    safetyRequirements: [
      'Safety diver supervision',
      'Emergency ascent procedures',
      'Communication check every 5 minutes'
    ]
  },
  {
    id: 'tool-operations',
    title: 'EVA Tool Operations',
    description: 'Practice using real NASA EVA tools including power tools, tethering systems, and precision instruments in pressurized gloves.',
    difficulty: 'Intermediate', 
    duration: '60 minutes',
    points: 200,
    completed: false,
    type: 'maintenance',
    realWorldApplication: 'Critical for ISS maintenance, upgrades, and scientific equipment installation',
    safetyRequirements: [
      'Tool tethering protocol',
      'Glove pressure monitoring',
      'Backup tool procedures'
    ]
  },
  {
    id: 'emergency-procedures',
    title: 'Emergency Response Training',
    description: 'Simulate emergency scenarios including suit malfunction, lost tether situations, and rescue procedures using SAFER jetpack.',
    difficulty: 'Advanced',
    duration: '90 minutes', 
    points: 300,
    completed: false,
    type: 'emergency',
    realWorldApplication: 'Life-saving procedures for real EVA emergencies and contingency situations',
    safetyRequirements: [
      'Medical standby team',
      'Emergency egress planning',
      'Suit system redundancy checks'
    ]
  },
  {
    id: 'iss-maintenance',
    title: 'ISS Component Maintenance',
    description: 'Practice actual ISS maintenance procedures including solar array work, antenna adjustments, and experiment installation.',
    difficulty: 'Advanced',
    duration: '75 minutes',
    points: 250,
    completed: false,
    type: 'maintenance',
    realWorldApplication: 'Direct preparation for real ISS EVA tasks and component replacement',
    safetyRequirements: [
      'Component handling procedures',
      'Electrical safety protocols',
      'Contamination prevention'
    ]
  }
];

const nblFacilityFacts = [
  "The NBL pool holds 6.2 million gallons of water - equivalent to 12 Olympic swimming pools",
  "Water temperature is maintained at 82-84°F (28-29°C) for astronaut comfort during long training sessions",
  "The pool is 202 feet long, 102 feet wide, and 40 feet deep with perfect visibility",
  "Full-scale ISS mockups are positioned on the pool floor for realistic training",
  "Each training session requires 4-6 safety divers per astronaut",
  "The facility operates 24/7 to accommodate international crew schedules"
];

export function EnhancedNBLTraining({ onBack, onComplete }: EnhancedNBLTrainingProps) {
  const [selectedSuit, setSelectedSuit] = useState<SpaceSuit | null>(null);
  const [currentExercise, setCurrentExercise] = useState<string | null>(null);
  const [exerciseList, setExerciseList] = useState<TrainingExercise[]>(realTrainingExercises);
  const [score, setScore] = useState(0);
  const [phase, setPhase] = useState<'overview' | 'guide' | 'suit-selection' | 'safety-briefing' | 'training' | 'simulation'>('overview');
  const [showSimulation, setShowSimulation] = useState(false);
  const [factIndex, setFactIndex] = useState(0);
  const [trainingTime, setTrainingTime] = useState(0);
  const [ballastWeight, setBallastWeight] = useState(15); // kg
  const [buoyancyStatus, setBuoyancyStatus] = useState<'sink' | 'neutral' | 'float'>('sink');

  const handleSuitSelect = (suit: SpaceSuit) => {
    setSelectedSuit(suit);
    setPhase('safety-briefing');
  };

  const startTraining = () => {
    setPhase('training');
  };

  const startExercise = (exerciseId: string) => {
    const exercise = exerciseList.find(ex => ex.id === exerciseId);
    if (!exercise) return;

    setCurrentExercise(exerciseId);
    setPhase('simulation');
  };

  const completeExercise = (exerciseScore: number) => {
    if (!currentExercise) return;
    
    setExerciseList(prev => 
      prev.map(ex => 
        ex.id === currentExercise 
          ? { ...ex, completed: true }
          : ex
      )
    );
    
    const exercise = exerciseList.find(ex => ex.id === currentExercise);
    if (exercise) {
      const newScore = score + exerciseScore;
      setScore(newScore);
      
      // Check if all exercises completed
      const updatedList = exerciseList.map(ex => 
        ex.id === currentExercise ? { ...ex, completed: true } : ex
      );
      
      if (updatedList.every(ex => ex.completed)) {
        setTimeout(() => onComplete(newScore), 1000);
      }
    }
    
    setPhase('training');
    setCurrentExercise(null);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner': return 'bg-green-500';
      case 'Intermediate': return 'bg-yellow-500';
      case 'Advanced': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  const getTypeIcon = (type: string) => {
    switch (type) {
      case 'eva': return Target;
      case 'maintenance': return Wrench;
      case 'emergency': return AlertCircle;
      case 'research': return Users;
      default: return Target;
    }
  };

  const nextFact = () => {
    setFactIndex((prev) => (prev + 1) % nblFacilityFacts.length);
  };

  const adjustWeight = (change: number) => {
    const newWeight = Math.max(0, Math.min(30, ballastWeight + change));
    setBallastWeight(newWeight);
    
    // Simulate buoyancy based on weight
    if (newWeight < 12) {
      setBuoyancyStatus('float');
    } else if (newWeight > 18) {
      setBuoyancyStatus('sink');
    } else {
      setBuoyancyStatus('neutral');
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
          className="border-white/30 text-white hover:bg-white/10"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>
        
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white">🏊‍♂️ NASA Neutral Buoyancy Laboratory</h1>
          <p className="text-gray-300">Johnson Space Center - Houston, Texas</p>
        </div>
        
        <Badge className="bg-blue-500 text-white px-4 py-2">
          Score: {score}
        </Badge>
      </motion.div>

      <div className="max-w-7xl mx-auto">
        {/* NBL Overview Phase */}
        {phase === 'overview' && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Facility Overview */}
            <Card className="p-8 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-md border-blue-400/30">
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <h2 className="text-2xl font-bold text-white mb-4">Welcome to the NBL</h2>
                  <p className="text-gray-300 mb-6">
                    The Neutral Buoyancy Laboratory is NASA's premier astronaut training facility for spacewalk preparation. 
                    This massive indoor pool simulates the weightless environment of space, allowing astronauts to practice 
                    complex EVA procedures before their missions to the International Space Station.
                  </p>
                  
                  <div className="grid grid-cols-2 gap-4 mb-6">
                    <div className="text-center">
                      <div className="text-2xl font-bold text-blue-400">6.2M</div>
                      <div className="text-gray-400 text-sm">Gallons of Water</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-cyan-400">40ft</div>
                      <div className="text-gray-400 text-sm">Pool Depth</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-green-400">24/7</div>
                      <div className="text-gray-400 text-sm">Operations</div>
                    </div>
                    <div className="text-center">
                      <div className="text-2xl font-bold text-purple-400">ISS</div>
                      <div className="text-gray-400 text-sm">Full-Scale Mockups</div>
                    </div>
                  </div>
                </div>
                
                <div>
                  <div className="relative">
                    <ImageWithFallback
                      src="https://images.unsplash.com/photo-1647825196569-2aebd7521811?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=600"
                      alt="NASA Neutral Buoyancy Laboratory"
                      className="w-full h-64 object-cover rounded-lg"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent rounded-lg" />
                    <div className="absolute bottom-4 left-4 text-white">
                      <p className="text-sm">NASA Johnson Space Center</p>
                      <p className="text-xs text-gray-300">Neutral Buoyancy Laboratory Pool</p>
                      <a 
                        href="https://www.nasa.gov/johnson/neutral-buoyancy-laboratory/" 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-xs text-blue-300 hover:text-blue-200 underline"
                      >
                        Learn more at NASA.gov
                      </a>
                    </div>
                  </div>
                </div>
              </div>
              
              <div className="flex gap-4 mt-6">
                <Button
                  onClick={() => setPhase('guide')}
                  className="bg-gradient-to-r from-purple-500 to-indigo-600 hover:from-purple-600 hover:to-indigo-700 text-white px-8 py-3"
                >
                  📖 Training Guide & Physics
                </Button>
                <Button
                  onClick={() => setPhase('suit-selection')}
                  className="bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white px-8 py-3"
                >
                  🚀 Begin Training Program
                </Button>
              </div>
            </Card>

            {/* NBL Facts */}
            <Card className="p-6 bg-white/10 backdrop-blur-md border-white/20">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-white">🏊 NBL Facility Facts</h3>
                <Button onClick={nextFact} size="sm" className="bg-blue-500 hover:bg-blue-600">
                  Next Fact
                </Button>
              </div>
              <p className="text-gray-300">{nblFacilityFacts[factIndex]}</p>
            </Card>
          </motion.div>
        )}

        {/* Training Guide Phase */}
        {phase === 'guide' && (
          <NBLTrainingGuide
            onBack={() => setPhase('overview')}
            onStartTraining={() => setPhase('suit-selection')}
          />
        )}

        {/* Suit Selection Phase */}
        {phase === 'suit-selection' && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20">
              <div className="text-center mb-8">
                <Shield className="w-16 h-16 mx-auto mb-4 text-blue-400" />
                <h2 className="text-2xl font-bold text-white mb-4">Select Your EVA Suit</h2>
                <p className="text-gray-300 max-w-3xl mx-auto">
                  Choose a spacesuit for your underwater training session. Each suit represents real NASA technology 
                  used for spacewalks and has different characteristics affecting your training performance.
                </p>
              </div>

              <div className="grid md:grid-cols-3 gap-6">
                {realSpaceSuits.map((suit) => (
                  <motion.div
                    key={suit.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <Card 
                      className="p-6 bg-white/10 border-white/20 hover:bg-white/15 transition-all cursor-pointer h-full"
                      onClick={() => handleSuitSelect(suit)}
                    >
                      <div className="text-center mb-4">
                        <div className={`w-20 h-20 mx-auto mb-4 bg-gradient-to-r ${suit.color} rounded-full flex items-center justify-center shadow-lg`}>
                          <Users className="w-10 h-10 text-gray-700" />
                        </div>
                        
                        <h3 className="text-white font-bold mb-2">{suit.name}</h3>
                        <p className="text-gray-300 text-sm mb-3">{suit.description}</p>
                        
                        <Badge className="bg-blue-500/20 text-blue-300 mb-3">
                          {suit.realWorldUse}
                        </Badge>
                      </div>
                      
                      {/* Suit Statistics */}
                      <div className="space-y-2 mb-4">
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

                      {/* Technical Specs */}
                      <div className="text-xs text-gray-400 mb-4">
                        <p><strong>Weight:</strong> {suit.weight}</p>
                      </div>

                      {/* Key Features */}
                      <div className="text-xs">
                        <p className="text-gray-400 mb-2">Key Features:</p>
                        <ul className="space-y-1">
                          {suit.features.map((feature, idx) => (
                            <li key={idx} className="text-gray-300">• {feature}</li>
                          ))}
                        </ul>
                      </div>
                    </Card>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>
        )}

        {/* Safety Briefing Phase */}
        {phase === 'safety-briefing' && selectedSuit && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            <Card className="p-8 bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur-md border-orange-400/30">
              <div className="grid lg:grid-cols-2 gap-8">
                <div>
                  <AlertCircle className="w-16 h-16 mb-4 text-orange-400" />
                  <h2 className="text-2xl font-bold text-white mb-4">Safety Briefing</h2>
                  <p className="text-gray-300 mb-6">
                    Before entering the NBL, all astronauts must complete a comprehensive safety briefing. 
                    Underwater training involves real risks that must be understood and mitigated.
                  </p>

                  <div className="space-y-4">
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <span className="text-white">Medical clearance verified</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <span className="text-white">Emergency procedures reviewed</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <span className="text-white">Communication systems tested</span>
                    </div>
                    <div className="flex items-center gap-3">
                      <CheckCircle className="w-5 h-5 text-green-400" />
                      <span className="text-white">Safety diver team assigned</span>
                    </div>
                  </div>
                </div>

                <div>
                  <h3 className="text-xl font-bold text-white mb-4">Selected Suit: {selectedSuit.name}</h3>
                  <div className={`w-24 h-24 mx-auto mb-4 bg-gradient-to-r ${selectedSuit.color} rounded-full flex items-center justify-center`}>
                    <Users className="w-12 h-12 text-gray-700" />
                  </div>
                  
                  <div className="bg-white/10 rounded-lg p-4">
                    <h4 className="text-white font-medium mb-2">Safety Protocols:</h4>
                    <ul className="space-y-1 text-sm text-gray-300">
                      <li>• Continuous safety diver supervision</li>
                      <li>• Emergency ascent capability maintained</li>
                      <li>• Suit pressure monitoring every 5 minutes</li>
                      <li>• Backup life support systems verified</li>
                      <li>• Medical team on standby</li>
                    </ul>
                  </div>
                </div>
              </div>

              <div className="flex justify-center mt-8">
                <Button
                  onClick={startTraining}
                  className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-3"
                >
                  ✅ Acknowledge Safety Briefing & Begin Training
                </Button>
              </div>
            </Card>
          </motion.div>
        )}

        {/* Training Phase */}
        {phase === 'training' && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-8"
          >
            {/* Training Exercises */}
            <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20">
              <h2 className="text-2xl font-bold text-white mb-6 text-center">🎯 EVA Training Exercises</h2>
              
              <div className="grid md:grid-cols-2 gap-6">
                {exerciseList.map((exercise) => {
                  const Icon = getTypeIcon(exercise.type);
                  return (
                    <motion.div
                      key={exercise.id}
                      whileHover={{ scale: 1.02 }}
                      className={`p-6 rounded-lg border transition-all ${
                        exercise.completed
                          ? 'bg-green-500/20 border-green-400/50'
                          : 'bg-white/10 border-white/20 hover:bg-white/15'
                      }`}
                    >
                      <div className="flex items-start gap-4">
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${
                          exercise.completed 
                            ? 'bg-green-500' 
                            : 'bg-gradient-to-r from-blue-500 to-purple-500'
                        }`}>
                          {exercise.completed ? (
                            <CheckCircle className="w-6 h-6 text-white" />
                          ) : (
                            <Icon className="w-6 h-6 text-white" />
                          )}
                        </div>
                        
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-2">
                            <Badge className={`${getDifficultyColor(exercise.difficulty)} text-white text-xs`}>
                              {exercise.difficulty}
                            </Badge>
                            <Badge className="bg-gray-600 text-white text-xs">
                              <Clock className="w-3 h-3 mr-1" />
                              {exercise.duration}
                            </Badge>
                          </div>
                          
                          <h3 className="text-white font-bold mb-2">{exercise.title}</h3>
                          <p className="text-gray-300 text-sm mb-3">{exercise.description}</p>
                          
                          <div className="text-xs text-gray-400 mb-3">
                            <p><strong>Real-world application:</strong> {exercise.realWorldApplication}</p>
                          </div>
                          
                          <div className="text-xs text-gray-400 mb-4">
                            <p><strong>Safety requirements:</strong></p>
                            <ul className="list-disc list-inside">
                              {exercise.safetyRequirements.map((req, idx) => (
                                <li key={idx}>{req}</li>
                              ))}
                            </ul>
                          </div>
                          
                          <div className="flex justify-between items-center">
                            <Badge className="bg-yellow-500 text-black">
                              +{exercise.points} points
                            </Badge>
                            
                            {exercise.completed ? (
                              <Badge className="bg-green-500 text-white">
                                ✓ Completed
                              </Badge>
                            ) : (
                              <Button
                                onClick={() => startExercise(exercise.id)}
                                disabled={currentExercise !== null}
                                size="sm"
                                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
                              >
                                Start Exercise
                              </Button>
                            )}
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  );
                })}
              </div>
            </Card>
          </motion.div>
        )}



        {/* Physics Simulation Phase */}
        {phase === 'simulation' && currentExercise && selectedSuit && (
          <NBLPhysicsSimulation
            exerciseType={currentExercise as 'basic-translation' | 'tool-operations' | 'emergency-procedures' | 'iss-maintenance'}
            suitType={selectedSuit.id as 'emu' | 'orlan' | 'xemu'}
            onComplete={completeExercise}
            onBack={() => {
              setPhase('training');
              setCurrentExercise(null);
            }}
          />
        )}

        {/* Training Complete */}
        {exerciseList.every(ex => ex.completed) && (
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="max-w-4xl mx-auto mt-8"
          >
            <Card className="p-8 bg-gradient-to-r from-green-500/20 to-blue-500/20 backdrop-blur-md border-green-400/30 text-center">
              <CheckCircle className="w-16 h-16 mx-auto mb-4 text-green-400" />
              <h3 className="text-3xl font-bold text-white mb-4">
                🎉 NBL Training Certification Complete!
              </h3>
              <p className="text-gray-300 text-lg mb-4">
                You've successfully completed all NASA Neutral Buoyancy Laboratory training exercises.
              </p>
              <p className="text-gray-300 text-lg mb-6">
                Final Score: {score} points
              </p>
              <div className="bg-blue-500/20 rounded-lg p-4 mb-6">
                <p className="text-gray-300">
                  <strong className="text-white">Certification:</strong> You are now qualified to proceed to real ISS operations training. 
                  Your underwater EVA skills meet NASA's rigorous standards for spacewalk readiness.
                </p>
              </div>
              <Button
                onClick={onBack}
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-3"
              >
                Return to Mission Control
              </Button>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}