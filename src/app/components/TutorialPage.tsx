import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { 
  BookOpen,
  QrCode,
  Trophy,
  Droplets,
  Eye,
  Beaker,
  Target,
  ArrowLeft,
  CheckCircle
} from 'lucide-react';

interface TutorialPageProps {
  onBack: () => void;
}

const tutorialSteps = [
  {
    icon: BookOpen,
    title: 'Game Rules',
    description: 'Learn how to play the ISS card game and explore all features.',
    color: 'from-blue-500 to-cyan-500'
  },
  {
    icon: Trophy,
    title: 'Track Progress',
    description: 'View your scores, completed missions, and achievements.',
    color: 'from-yellow-500 to-orange-500'
  },
  {
    icon: QrCode,
    title: 'Scan QR Codes',
    description: 'Scan physical cards to answer ISS history questions and earn points.',
    color: 'from-purple-500 to-pink-500'
  },
  {
    icon: Droplets,
    title: 'NBL Training',
    description: 'Practice astronaut training in the Neutral Buoyancy Lab simulator.',
    color: 'from-blue-600 to-indigo-600'
  },
  {
    icon: Eye,
    title: 'Cupola Observatory',
    description: 'View Earth from space through the ISS Cupola windows.',
    color: 'from-green-500 to-teal-500'
  },
  {
    icon: Beaker,
    title: 'Mini-Labs',
    description: 'Try interactive experiments that show how space physics works.',
    color: 'from-red-500 to-pink-500'
  },
  {
    icon: Target,
    title: 'Interactive Games',
    description: 'Play educational games to learn more about space exploration.',
    color: 'from-indigo-500 to-purple-500'
  }
];

export function TutorialPage({ onBack }: TutorialPageProps) {
  return (
    <div className="min-h-screen p-4 sm:p-8">
      <div className="max-w-5xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Button
            onClick={onBack}
            variant="ghost"
            className="text-white hover:bg-white/10 mb-4"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>

          <div className="text-center">
            <motion.div
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
              className="inline-block mb-4"
            >
              <BookOpen className="w-16 h-16 text-blue-400" />
            </motion.div>
            <h1 className="text-4xl font-bold text-white mb-3">
              How to Play
            </h1>
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              Follow these steps to explore the ISS History Game
            </p>
          </div>
        </motion.div>

        {/* Tutorial Steps */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {tutorialSteps.map((step, index) => (
            <motion.div
              key={step.title}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="p-6 bg-white/5 backdrop-blur-md border-white/10 hover:bg-white/10 transition-all">
                <div className="flex items-start gap-4">
                  {/* Step Number */}
                  <div className="flex-shrink-0">
                    <div className={`w-12 h-12 rounded-full bg-gradient-to-br ${step.color} flex items-center justify-center`}>
                      <step.icon className="w-6 h-6 text-white" />
                    </div>
                  </div>

                  {/* Content */}
                  <div className="flex-1">
                    <div className="flex items-center gap-2 mb-2">
                      <Badge className="bg-blue-500/20 text-blue-300 border-blue-400/30">
                        Step {index + 1}
                      </Badge>
                    </div>
                    <h3 className="text-xl font-semibold text-white mb-2">
                      {step.title}
                    </h3>
                    <p className="text-gray-300">
                      {step.description}
                    </p>
                  </div>

                  {/* Check Icon */}
                  <CheckCircle className="w-5 h-5 text-green-400 opacity-50" />
                </div>
              </Card>
            </motion.div>
          ))}
        </div>

        {/* Quick Tips */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.8 }}
        >
          <Card className="p-6 bg-gradient-to-br from-blue-500/10 to-purple-500/10 backdrop-blur-md border-blue-400/20">
            <h2 className="text-2xl font-bold text-white mb-4">
              Quick Tips
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-gray-300">
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                <p>Collect 4 cards to win the game</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                <p>Higher scores unlock achievements</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                <p>Complete all missions to master the ISS</p>
              </div>
              <div className="flex items-start gap-2">
                <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                <p>Explore every section for the full experience</p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Start Button */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 1 }}
          className="mt-8 text-center"
        >
          <Button
            onClick={onBack}
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-6 text-lg"
          >
            Start Exploring
            <ArrowLeft className="w-5 h-5 ml-2 rotate-180" />
          </Button>
        </motion.div>
      </div>
    </div>
  );
}
