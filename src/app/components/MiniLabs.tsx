import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, FlaskConical, Eye, Droplets, Lightbulb, ArrowRight } from 'lucide-react';

interface MiniLabsProps {
  onBack: () => void;
  onReflection: () => void;
}

interface Lab {
  id: string;
  title: string;
  description: string;
  icon: any;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  type: 'quiz' | 'simulation';
}

const labs: Lab[] = [
  {
    id: 'sky-black',
    title: 'Why is the Sky Black in Space?',
    description: 'Interactive quiz about light scattering and atmospheric effects',
    icon: Eye,
    difficulty: 'Easy',
    type: 'quiz'
  },
  {
    id: 'fluid-microgravity',
    title: 'Fluids in Microgravity',
    description: 'Simulate how liquids behave without gravity',
    icon: Droplets,
    difficulty: 'Medium',
    type: 'simulation'
  },
  {
    id: 'light-dispersion',
    title: 'Light Dispersion',
    description: 'Explore how light separates into colors in space',
    icon: Lightbulb,
    difficulty: 'Hard',
    type: 'simulation'
  }
];

const skyQuizQuestions = [
  {
    question: "Why does the sky appear blue on Earth?",
    options: [
      "The ocean reflects blue light upward",
      "Blue light scatters more than other colors",
      "The atmosphere absorbs all colors except blue",
      "The sun emits mostly blue light"
    ],
    correct: 1,
    explanation: "Blue light has a shorter wavelength and scatters more in Earth's atmosphere through Rayleigh scattering."
  },
  {
    question: "Why is the sky black in space?",
    options: [
      "Space absorbs all light",
      "There are no particles to scatter light",
      "The sun doesn't shine in space",
      "Space is too cold for light"
    ],
    correct: 1,
    explanation: "Without atmospheric particles to scatter light, we only see direct light sources like stars and planets."
  },
  {
    question: "What can astronauts see that we can't from Earth?",
    options: [
      "More colors in the rainbow",
      "Millions more stars clearly",
      "The back side of the moon",
      "Planets in other solar systems"
    ],
    correct: 1,
    explanation: "Without atmospheric interference, astronauts can see countless stars that are normally hidden by light scattering and pollution."
  }
];

export function MiniLabs({ onBack, onReflection }: MiniLabsProps) {
  const [selectedLab, setSelectedLab] = useState<string | null>(null);
  const [currentQuiz, setCurrentQuiz] = useState(0);
  const [quizScore, setQuizScore] = useState(0);
  const [showExplanation, setShowExplanation] = useState(false);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [completedLabs, setCompletedLabs] = useState<string[]>([]);
  
  // Fluid simulation state
  const [fluidDrops, setFluidDrops] = useState<Array<{id: number, x: number, y: number, merged: boolean}>>([]);
  const [isFluidRunning, setIsFluidRunning] = useState(false);
  
  // Light dispersion state
  const [showSpectrum, setShowSpectrum] = useState(false);
  const [lightAngle, setLightAngle] = useState(0);

  const handleLabSelect = (labId: string) => {
    setSelectedLab(labId);
    if (labId === 'sky-black') {
      setCurrentQuiz(0);
      setQuizScore(0);
      setShowExplanation(false);
      setSelectedAnswer(null);
    }
  };

  const handleQuizAnswer = (answerIndex: number) => {
    setSelectedAnswer(answerIndex);
    setShowExplanation(true);
    
    if (answerIndex === skyQuizQuestions[currentQuiz].correct) {
      setQuizScore(quizScore + 1);
    }
  };

  const nextQuestion = () => {
    if (currentQuiz < skyQuizQuestions.length - 1) {
      setCurrentQuiz(currentQuiz + 1);
      setShowExplanation(false);
      setSelectedAnswer(null);
    } else {
      // Quiz complete
      if (!completedLabs.includes('sky-black')) {
        setCompletedLabs([...completedLabs, 'sky-black']);
      }
    }
  };

  const startFluidSimulation = () => {
    setIsFluidRunning(true);
    const drops = Array.from({ length: 12 }, (_, i) => ({
      id: i,
      x: Math.random() * 60 + 20,
      y: Math.random() * 60 + 20,
      merged: false
    }));
    setFluidDrops(drops);
    
    // Simulate merging after 3 seconds
    setTimeout(() => {
      setFluidDrops(prev => prev.map((drop, index) => 
        index < 6 ? { ...drop, merged: true, x: 50, y: 50 } : drop
      ));
    }, 3000);
    
    setTimeout(() => {
      setIsFluidRunning(false);
      if (!completedLabs.includes('fluid-microgravity')) {
        setCompletedLabs([...completedLabs, 'fluid-microgravity']);
      }
    }, 6000);
  };

  const startLightDispersion = () => {
    setShowSpectrum(true);
    const interval = setInterval(() => {
      setLightAngle(prev => (prev + 5) % 180);
    }, 100);
    
    setTimeout(() => {
      clearInterval(interval);
      setShowSpectrum(false);
      setLightAngle(0);
      if (!completedLabs.includes('light-dispersion')) {
        setCompletedLabs([...completedLabs, 'light-dispersion']);
      }
    }, 5000);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-500';
      case 'Medium': return 'bg-yellow-500';
      case 'Hard': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
  };

  if (!selectedLab) {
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
            <h1 className="text-3xl font-bold text-white">Mini Labs</h1>
            <p className="text-gray-300">Interactive space science experiments</p>
          </div>
          
          <div className="text-right">
            <Badge className="bg-purple-500 text-white">
              Completed: {completedLabs.length}/{labs.length}
            </Badge>
          </div>
        </motion.div>

        {/* Lab Selection */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="max-w-4xl mx-auto mb-8"
        >
          <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20">
            <div className="text-center mb-8">
              <FlaskConical className="w-16 h-16 mx-auto mb-4 text-purple-400" />
              <h2 className="text-2xl font-bold text-white mb-4">Choose Your Experiment</h2>
              <p className="text-gray-300">
                Explore the science behind space phenomena through interactive experiments
              </p>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              {labs.map((lab) => (
                <motion.div
                  key={lab.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Card 
                    className="p-6 bg-white/10 border-white/20 hover:bg-white/15 transition-all cursor-pointer"
                    onClick={() => handleLabSelect(lab.id)}
                  >
                    <div className="text-center">
                      <div className="relative">
                        <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                          <lab.icon className="w-8 h-8 text-white" />
                        </div>
                        {completedLabs.includes(lab.id) && (
                          <div className="absolute -top-2 -right-2 w-6 h-6 bg-green-500 rounded-full flex items-center justify-center">
                            <span className="text-white text-xs">✓</span>
                          </div>
                        )}
                      </div>
                      
                      <Badge className={`${getDifficultyColor(lab.difficulty)} text-white mb-3`}>
                        {lab.difficulty}
                      </Badge>
                      
                      <h3 className="text-white font-bold mb-2">{lab.title}</h3>
                      <p className="text-gray-300 text-sm mb-4">{lab.description}</p>
                      
                      <Badge variant="outline" className="border-purple-400 text-purple-400">
                        {lab.type === 'quiz' ? '📝 Quiz' : '🧪 Simulation'}
                      </Badge>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>

            {completedLabs.length === labs.length && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mt-8 text-center"
              >
                <Button
                  onClick={onReflection}
                  className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-4 text-lg"
                >
                  Continue to Reflection <ArrowRight className="w-5 h-5 ml-2" />
                </Button>
              </motion.div>
            )}
          </Card>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen p-4">
      {/* Header */}
      <motion.div 
        className="flex justify-between items-center mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Button
          onClick={() => setSelectedLab(null)}
          variant="outline"
          className="border-white/30 text-white hover:bg-white/10"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Labs
        </Button>
        
        <div className="text-center">
          <h1 className="text-2xl font-bold text-white">
            {labs.find(l => l.id === selectedLab)?.title}
          </h1>
        </div>
        
        <div className="w-32" />
      </motion.div>

      {/* Sky Quiz */}
      {selectedLab === 'sky-black' && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20">
            <div className="text-center mb-8">
              <Badge className="bg-blue-500 text-white mb-4">
                Question {currentQuiz + 1} of {skyQuizQuestions.length}
              </Badge>
              <h2 className="text-2xl font-bold text-white mb-6">
                {skyQuizQuestions[currentQuiz].question}
              </h2>
            </div>

            <div className="space-y-4 mb-8">
              {skyQuizQuestions[currentQuiz].options.map((option, index) => (
                <motion.button
                  key={index}
                  onClick={() => !showExplanation && handleQuizAnswer(index)}
                  className={`w-full p-4 rounded-lg border-2 text-left transition-all ${
                    showExplanation
                      ? index === skyQuizQuestions[currentQuiz].correct
                        ? 'border-green-500 bg-green-500/20 text-white'
                        : index === selectedAnswer
                        ? 'border-red-500 bg-red-500/20 text-white'
                        : 'border-gray-500 bg-gray-500/10 text-gray-400'
                      : 'border-white/30 bg-white/10 text-white hover:bg-white/20'
                  }`}
                  disabled={showExplanation}
                  whileHover={!showExplanation ? { scale: 1.02 } : {}}
                >
                  {option}
                </motion.button>
              ))}
            </div>

            {showExplanation && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-8 p-6 bg-blue-500/20 rounded-lg border border-blue-400/30"
              >
                <h3 className="text-white font-bold mb-2">Explanation:</h3>
                <p className="text-gray-300">{skyQuizQuestions[currentQuiz].explanation}</p>
              </motion.div>
            )}

            {showExplanation && (
              <div className="text-center">
                {currentQuiz < skyQuizQuestions.length - 1 ? (
                  <Button
                    onClick={nextQuestion}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
                  >
                    Next Question
                  </Button>
                ) : (
                  <div>
                    <p className="text-white text-lg mb-4">
                      Quiz Complete! Score: {quizScore}/{skyQuizQuestions.length}
                    </p>
                    <Button
                      onClick={() => setSelectedLab(null)}
                      className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
                    >
                      Back to Labs
                    </Button>
                  </div>
                )}
              </div>
            )}
          </Card>
        </motion.div>
      )}

      {/* Fluid Simulation */}
      {selectedLab === 'fluid-microgravity' && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Fluids in Microgravity</h2>
              <p className="text-gray-300">
                See how liquids behave without gravity - they form perfect spheres and merge!
              </p>
            </div>

            <div className="relative h-80 bg-gradient-to-b from-blue-900/30 to-purple-900/30 rounded-lg mb-6 overflow-hidden">
              {fluidDrops.map((drop) => (
                <motion.div
                  key={drop.id}
                  className={`absolute w-8 h-8 rounded-full ${
                    drop.merged ? 'bg-blue-400' : 'bg-cyan-400'
                  }`}
                  initial={{ x: `${drop.x}%`, y: `${drop.y}%` }}
                  animate={drop.merged ? 
                    { x: '50%', y: '50%', scale: 1.5 } : 
                    { 
                      x: [`${drop.x}%`, `${(drop.x + 10) % 90}%`, `${drop.x}%`],
                      y: [`${drop.y}%`, `${(drop.y + 15) % 70}%`, `${drop.y}%`]
                    }
                  }
                  transition={{ 
                    duration: drop.merged ? 1 : 3,
                    repeat: drop.merged ? 0 : Infinity,
                    ease: "easeInOut"
                  }}
                />
              ))}
              
              {!isFluidRunning && fluidDrops.length === 0 && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button
                    onClick={startFluidSimulation}
                    className="bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-600 hover:to-blue-700 text-white"
                  >
                    <Droplets className="w-5 h-5 mr-2" />
                    Start Simulation
                  </Button>
                </div>
              )}
            </div>

            <div className="bg-cyan-500/20 rounded-lg p-6 border border-cyan-400/30">
              <h3 className="text-white font-bold mb-2">💧 What's Happening?</h3>
              <ul className="text-gray-300 space-y-2">
                <li>• Without gravity, surface tension makes liquids form perfect spheres</li>
                <li>• Water droplets float freely instead of falling</li>
                <li>• When droplets touch, they merge into larger spheres</li>
                <li>• This helps scientists study crystal formation and protein growth</li>
              </ul>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Light Dispersion */}
      {selectedLab === 'light-dispersion' && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto"
        >
          <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20">
            <div className="text-center mb-8">
              <h2 className="text-2xl font-bold text-white mb-4">Light Dispersion in Space</h2>
              <p className="text-gray-300">
                Explore how light separates into colors without atmospheric interference
              </p>
            </div>

            <div className="relative h-80 bg-gradient-to-b from-black to-purple-900/30 rounded-lg mb-6 overflow-hidden">
              {/* Light beam */}
              <motion.div
                className="absolute left-10 top-1/2 w-1 h-32 bg-white origin-bottom"
                style={{ transform: `translateY(-50%) rotate(${lightAngle}deg)` }}
              />
              
              {/* Prism */}
              <div className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2">
                <div className="w-16 h-16 bg-gray-300 opacity-80 transform rotate-45"></div>
              </div>
              
              {/* Rainbow spectrum */}
              {showSpectrum && (
                <motion.div
                  className="absolute right-10 top-1/2 transform -translate-y-1/2"
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                >
                  <div className="flex flex-col space-y-1">
                    {['#ff0000', '#ff8800', '#ffff00', '#00ff00', '#0088ff', '#4400ff', '#8800ff'].map((color, i) => (
                      <motion.div
                        key={i}
                        className="w-20 h-2"
                        style={{ backgroundColor: color }}
                        initial={{ x: 0 }}
                        animate={{ x: Math.sin(lightAngle * Math.PI / 180) * 20 }}
                      />
                    ))}
                  </div>
                </motion.div>
              )}
              
              {!showSpectrum && (
                <div className="absolute inset-0 flex items-center justify-center">
                  <Button
                    onClick={startLightDispersion}
                    className="bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white"
                  >
                    <Lightbulb className="w-5 h-5 mr-2" />
                    Start Light Demo
                  </Button>
                </div>
              )}
            </div>

            <div className="bg-yellow-500/20 rounded-lg p-6 border border-yellow-400/30">
              <h3 className="text-white font-bold mb-2">🌈 Light Dispersion Facts</h3>
              <ul className="text-gray-300 space-y-2">
                <li>• White light contains all colors of the spectrum</li>
                <li>• Different colors bend at slightly different angles through materials</li>
                <li>• In space, we can study pure light without atmospheric distortion</li>
                <li>• This research helps develop better solar panels and optical instruments</li>
              </ul>
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
}