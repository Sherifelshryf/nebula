import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { SkyBlackExperiment } from './mini-labs/SkyBlackExperiment';
import { FloatCoinExperiment } from './mini-labs/FloatCoinExperiment';
import { ChevronLeft, Beaker, Eye, Droplets, ArrowRight, PlayCircle } from 'lucide-react';

interface MiniLabsExperienceProps {
  onBack: () => void;
}

type ExperimentType = 'sky-black' | 'float-coin' | null;

export function MiniLabsExperience({ onBack }: MiniLabsExperienceProps) {
  const [currentExperiment, setCurrentExperiment] = useState<ExperimentType>(null);

  const experiments = [
    {
      id: 'sky-black' as const,
      title: 'Why is the Sky Blue?',
      subtitle: 'Light Scattering in Space',
      description: 'Learn why space looks blue while Earth has blue skies.',
      icon: Eye,
      color: 'from-purple-500 via-indigo-500 to-blue-500',
      duration: '1-2 minutes',
      difficulty: 'Beginner',
      learningGoals: [
        'Light scattering basics',
        'Why Earth has blue skies',
        'Why space looks blue'
      ],
      howToPlay: [
        'Watch light particle simulation',
        'See how atmosphere scatters blue light',
        'Compare Earth vs space',
        'Take the quiz'
      ]
    },
    {
      id: 'float-coin' as const,
      title: 'Float a Coin',
      subtitle: 'Fluids in Weightlessness',
      description: 'See how fluids behave in zero gravity and affect astronauts.',
      icon: Droplets,
      color: 'from-cyan-500 via-teal-500 to-blue-500',
      duration: '1-2 minutes',
      difficulty: 'Intermediate',
      learningGoals: [
        'Fluids in zero gravity',
        'How weightlessness affects the body',
        'Why astronauts get puffy faces'
      ],
      howToPlay: [
        'Drop virtual objects in different gravity conditions',
        'Observe how fluids distribute without gravity',
        'Learn about surface tension effects in space',
        'Understand impacts on astronaut health'
      ]
    }
  ];

  if (currentExperiment === 'sky-black') {
    return <SkyBlackExperiment onBack={() => setCurrentExperiment(null)} />;
  }

  if (currentExperiment === 'float-coin') {
    return <FloatCoinExperiment onBack={() => setCurrentExperiment(null)} />;
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900">
      <div className="container mx-auto px-4 py-8 max-w-6xl">
        {/* Header */}
        <motion.div 
          className="mb-8"
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <Button
            id="mini-labs-back-button"
            onClick={onBack}
            variant="outline"
            className="mb-6 border-purple-400/50 text-[rgba(0,0,0,1)] hover:bg-purple-600/20 hover:border-purple-300"
          >
            <ChevronLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>

          <div className="text-center">
            <motion.div
              className="inline-flex items-center justify-center w-20 h-20 bg-gradient-to-r from-pink-500 to-violet-500 rounded-full mb-6"
              animate={{ 
                scale: [1, 1.1, 1],
                rotate: [0, 180, 360] 
              }}
              transition={{ 
                duration: 3, 
                repeat: Infinity,
                ease: "easeInOut" 
              }}
            >
              <Beaker className="w-10 h-10 text-white" />
            </motion.div>
            
            <h1 className="text-5xl font-bold text-white mb-4">
              Mini-Labs
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Quick science experiments about space! Learn in just 1-2 minutes each.
            </p>
            
            <div className="flex justify-center gap-3 mt-6">
              <Badge className="bg-purple-500/90 text-white px-4 py-2">
                🧪 2 Experiments
              </Badge>
              <Badge className="bg-blue-500/90 text-white px-4 py-2">
                ⏱️ 1-2 Minutes Each
              </Badge>
              <Badge className="bg-green-500/90 text-white px-4 py-2">
                🎯 Interactive Learning
              </Badge>
            </div>
          </div>
        </motion.div>

        {/* Experiments Grid */}
        <div className="grid md:grid-cols-2 gap-8">
          {experiments.map((experiment, index) => (
            <motion.div
              key={experiment.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.2 }}
            >
              <Card 
                id={experiment.id === 'sky-black' ? 'sky-blue-card' : 'float-coin-card'}
                className="p-8 bg-white/10 backdrop-blur-md border-white/20 hover:bg-white/15 transition-all duration-300 h-full"
              >
                <motion.div
                  whileHover={{ scale: 1.02 }}
                  className="h-full flex flex-col"
                >
                  {/* Icon and Title */}
                  <div className="text-center mb-6">
                    <div className={`w-16 h-16 mx-auto mb-4 bg-gradient-to-r ${experiment.color} rounded-full flex items-center justify-center`}>
                      <experiment.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-2xl font-bold text-white mb-2">{experiment.title}</h3>
                    <p className="text-gray-400 text-sm font-semibold">{experiment.subtitle}</p>
                  </div>

                  {/* Description */}
                  <p className="text-gray-300 mb-6 text-center leading-relaxed">
                    {experiment.description}
                  </p>

                  {/* Metadata */}
                  <div className="flex justify-center gap-3 mb-6">
                    <Badge className="bg-blue-500/20 text-blue-300 border border-blue-500/30">
                      {experiment.duration}
                    </Badge>
                    <Badge className="bg-purple-500/20 text-purple-300 border border-purple-500/30">
                      {experiment.difficulty}
                    </Badge>
                  </div>

                  {/* Learning Goals */}
                  <div className="mb-6 flex-1">
                    <h4 className="text-white font-semibold mb-3 text-center">🎯 Learning Goals:</h4>
                    <ul className="space-y-2">
                      {experiment.learningGoals.map((goal, goalIndex) => (
                        <li key={goalIndex} className="text-gray-300 text-sm flex items-start gap-2">
                          <span className="text-green-400 mt-1">•</span>
                          {goal}
                        </li>
                      ))}
                    </ul>
                  </div>

                  {/* How to Play */}
                  <div className="mb-6">
                    <h4 className="text-white font-semibold mb-3 text-center">📋 How to Play:</h4>
                    <ol className="space-y-2">
                      {experiment.howToPlay.map((step, stepIndex) => (
                        <li key={stepIndex} className="text-gray-300 text-sm flex items-start gap-2">
                          <span className="text-blue-400 font-semibold">{stepIndex + 1}.</span>
                          {step}
                        </li>
                      ))}
                    </ol>
                  </div>

                  {/* Start Button */}
                  <Button
                    onClick={() => setCurrentExperiment(experiment.id)}
                    className={`w-full py-4 bg-gradient-to-r ${experiment.color} hover:scale-105 text-white font-semibold text-lg transition-all duration-300`}
                  >
                    <PlayCircle className="w-5 h-5 mr-2" />
                    Start Experiment
                    <ArrowRight className="w-5 h-5 ml-2" />
                  </Button>
                </motion.div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Bottom Info */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="mt-12 text-center"
        >
          <Card className="p-6 bg-gradient-to-r from-indigo-500/20 to-purple-500/20 backdrop-blur-md border-purple-400/30">
            <h3 className="text-white font-bold text-lg mb-2">🌟 Educational Value</h3>
            <p className="text-gray-300">
              These mini-experiments demonstrate key scientific principles that affect astronauts on the ISS. 
              Each activity connects space science to everyday phenomena on Earth.
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}