import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, BookOpen, Target, Trophy, Users, Gamepad2, Eye, FlaskConical, MessageCircle } from 'lucide-react';

interface RulesPageProps {
  onBack: () => void;
}

const gameRules = [
  {
    section: 'Card Game',
    icon: Gamepad2,
    color: 'from-blue-500 to-cyan-500',
    rules: [
      'Read ISS historical facts carefully',
      'Answer trivia questions to test your knowledge',
      'Scan QR codes for bonus NASA content',
      'Complete all cards to unlock achievements'
    ]
  },
  {
    section: 'Connect the Planets',
    icon: Target,
    color: 'from-purple-500 to-pink-500',
    rules: [
      'Click planets to select them',
      'Connect planets in order from the Sun',
      'Use the hint if you need help remembering the order',
      'Learn about each planet as you connect them'
    ]
  },
  {
    section: 'Cupola Experience',
    icon: Eye,
    color: 'from-green-500 to-emerald-500',
    rules: [
      'Explore different Earth views from the ISS',
      'Click on interactive elements to learn more',
      'Switch between real images and interactive mode',
      'Discover how Earth observation benefits humanity'
    ]
  },
  {
    section: 'Mini Labs',
    icon: FlaskConical,
    color: 'from-violet-500 to-purple-500',
    rules: [
      'Complete all three scientific experiments',
      'Answer quiz questions about space phenomena',
      'Watch simulations of microgravity effects',
      'Learn how space research applies to Earth'
    ]
  }
];

const learningObjectives = [
  'Learn the ISS 25-year history',
  'Experience what astronauts see in space',
  'Understand microgravity challenges',
  'Discover how space research helps Earth',
  'Explore unique space science',
  'See international space cooperation'
];

const tips = [
  {
    title: '🚀 Navigation Tips',
    content: [
      'Use the back buttons to return to previous sections',
      'Your progress is automatically saved',
      'Complete all activities for the full experience',
      'Take your time to read and explore each section'
    ]
  },
  {
    title: '🎯 Achievement Goals',
    content: [
      'Complete all card game questions correctly',
      'Finish the planet connection puzzle',
      'Explore all Earth views in the Cupola',
      'Complete all three mini lab experiments',
      'Submit thoughtful reflections on space benefits'
    ]
  },
  {
    title: '📚 Educational Focus',
    content: [
      'Learn about real NASA missions and research',
      'Understand the science behind space phenomena',
      'Discover practical applications of space technology',
      'Appreciate the challenges astronauts face daily'
    ]
  }
];

export function RulesPage({ onBack }: RulesPageProps) {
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
          <h1 className="text-3xl font-bold text-white">Rules & Information</h1>
          <p className="text-gray-300">How to navigate your ISS journey</p>
        </div>
        
        <div className="w-32" />
      </motion.div>

      {/* Introduction */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="max-w-4xl mx-auto mb-8"
      >
        <Card className="p-8 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-md border-blue-400/30">
          <div className="text-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center"
            >
              <BookOpen className="w-8 h-8 text-white" />
            </motion.div>
            
            <h2 className="text-2xl font-bold text-white mb-4">
              Welcome to NEBULA's ISS History Journey!
            </h2>
            
            <p className="text-gray-300 text-lg max-w-2xl mx-auto">
              This interactive educational experience celebrates 25 years of the International Space Station 
              through games, simulations, and educational activities. Learn about space exploration while 
              discovering how it benefits life on Earth.
            </p>
          </div>
        </Card>
      </motion.div>

      {/* Game Rules */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="max-w-6xl mx-auto mb-8"
      >
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Game Rules & Activities</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          {gameRules.map((game, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <Card className="p-6 bg-white/10 backdrop-blur-md border-white/20 h-full">
                <div className="flex items-center gap-4 mb-4">
                  <div className={`w-12 h-12 bg-gradient-to-r ${game.color} rounded-full flex items-center justify-center`}>
                    <game.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-xl font-bold text-white">{game.section}</h3>
                </div>
                
                <ul className="space-y-2">
                  {game.rules.map((rule, ruleIndex) => (
                    <li key={ruleIndex} className="flex items-start gap-3">
                      <span className="text-blue-400 mt-1">•</span>
                      <span className="text-gray-300">{rule}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Learning Objectives */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="max-w-4xl mx-auto mb-8"
      >
        <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20">
          <div className="text-center mb-6">
            <Trophy className="w-12 h-12 mx-auto mb-4 text-yellow-400" />
            <h2 className="text-2xl font-bold text-white mb-2">Learning Objectives</h2>
            <p className="text-gray-300">What you'll learn on your space journey</p>
          </div>
          
          <div className="grid md:grid-cols-2 gap-4">
            {learningObjectives.map((objective, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="flex items-start gap-3"
              >
                <Badge className="bg-green-500 text-white mt-1 flex-shrink-0">
                  {index + 1}
                </Badge>
                <span className="text-gray-300">{objective}</span>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Tips and Guidelines */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="max-w-6xl mx-auto mb-8"
      >
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Tips for Success</h2>
        
        <div className="grid md:grid-cols-3 gap-6">
          {tips.map((tip, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.1 * index }}
            >
              <Card className="p-6 bg-gradient-to-br from-purple-500/20 to-blue-500/20 border-purple-400/30 h-full">
                <h3 className="text-white font-bold text-lg mb-4">{tip.title}</h3>
                
                <ul className="space-y-2">
                  {tip.content.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-2">
                      <span className="text-purple-400 mt-1">•</span>
                      <span className="text-gray-300 text-sm">{item}</span>
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* NASA Integration */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1 }}
        className="max-w-4xl mx-auto mb-8"
      >
        <Card className="p-8 bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur-md border-orange-400/30">
          <div className="text-center">
            <Users className="w-12 h-12 mx-auto mb-4 text-orange-400" />
            <h2 className="text-2xl font-bold text-white mb-4">Real NASA Data & Resources</h2>
            
            <div className="grid md:grid-cols-2 gap-6 text-left">
              <div>
                <h3 className="text-white font-bold mb-3">Authentic Content:</h3>
                <ul className="text-gray-300 space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-orange-400 mt-1">✓</span>
                    <span>Real ISS mission timeline and facts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-400 mt-1">✓</span>
                    <span>Actual astronaut experiences and challenges</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-400 mt-1">✓</span>
                    <span>Scientific experiments conducted in space</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-400 mt-1">✓</span>
                    <span>Earth observation imagery and data</span>
                  </li>
                </ul>
              </div>
              
              <div>
                <h3 className="text-white font-bold mb-3">Educational Standards:</h3>
                <ul className="text-gray-300 space-y-2">
                  <li className="flex items-start gap-2">
                    <span className="text-orange-400 mt-1">✓</span>
                    <span>STEM learning objectives alignment</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-400 mt-1">✓</span>
                    <span>Age-appropriate scientific concepts</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-400 mt-1">✓</span>
                    <span>Interactive learning methodologies</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-orange-400 mt-1">✓</span>
                    <span>Critical thinking and reflection prompts</span>
                  </li>
                </ul>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Footer Information */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 1.2 }}
        className="max-w-4xl mx-auto"
      >
        <Card className="p-6 bg-white/5 backdrop-blur-md border-white/10">
          <div className="text-center">
            <h3 className="text-white font-bold mb-4">About This Project</h3>
            <p className="text-gray-300 mb-4">
              Created by Team NEBULA for the NASA Space Apps Challenge 2024. This educational tool addresses 
              NASA's challenge to help students and the public understand ISS cupola Earth observation experiences 
              and Neutral Buoyancy Laboratory (NBL) training through interactive visual experiences.
            </p>
            
            <div className="flex justify-center gap-4 text-sm text-gray-400">
              <span>🎯 NASA Space Apps Challenge 2024</span>
              <span>•</span>
              <span>🚀 Team NEBULA</span>
              <span>•</span>
              <span>🌍 ISS 25th Anniversary</span>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}