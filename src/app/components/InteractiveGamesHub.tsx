import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, Gamepad2, Rocket, Globe, Building2, Target, Puzzle, Brain, Scale, Waves } from 'lucide-react';
import { useState } from 'react';

// Import the original game components
import { ConnectPlanetCardGame } from './ConnectPlanetCardGame';
import { PlanetQuizGame } from './PlanetQuizGame';
import { MiniLabsExperience } from './MiniLabsExperience';
import { ISSModuleBuilder } from './ISSModuleBuilder';
import { SuitBalanceChallenge } from './SuitBalanceChallenge';

interface InteractiveGamesHubProps {
  onBack: () => void;
}

type GameScreen = 
  | 'hub'
  | 'connect-planets'
  | 'planet-quiz'
  | 'mini-labs'
  | 'iss-builder'
  | 'suit-balance'
;

export function InteractiveGamesHub({ onBack }: InteractiveGamesHubProps) {
  const [currentGame, setCurrentGame] = useState<GameScreen>('hub');

  // If a specific game is selected, render that game
  if (currentGame === 'connect-planets') {
    return <ConnectPlanetCardGame onBack={() => setCurrentGame('hub')} />;
  }

  if (currentGame === 'planet-quiz') {
    return <PlanetQuizGame onBack={() => setCurrentGame('hub')} />;
  }

  if (currentGame === 'mini-labs') {
    return <MiniLabsExperience onBack={() => setCurrentGame('hub')} />;
  }

  if (currentGame === 'iss-builder') {
    return <ISSModuleBuilder onBack={() => setCurrentGame('hub')} />;
  }

  if (currentGame === 'suit-balance') {
    return <SuitBalanceChallenge onBack={() => setCurrentGame('hub')} />;
  }



  // Hub screen with all game options
  return (
    <div className="min-h-screen p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-8"
        >
          <Button
            id="games-back-button"
            onClick={onBack}
            variant="outline"
            className="mb-6 border-white/30 text-white hover:bg-white/10"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>

          <div className="text-center">
            <div className="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full flex items-center justify-center">
              <Gamepad2 className="w-12 h-12 text-white" />
            </div>
            <h1 className="text-5xl font-bold text-white mb-4">
              Interactive Space Games
            </h1>
            <p className="text-xl text-gray-300 max-w-3xl mx-auto">
              Explore our collection of educational space games and activities. Learn about planets, 
              build the ISS, and test your knowledge of the solar system!
            </p>
          </div>
        </motion.div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {/* Connect Planet Card Game */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.1 }}
          >
            <Card 
              id="earth-spotting-card"
              className="p-6 bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-md border-purple-400/30 hover:border-purple-400/50 transition-all h-full"
            >
              <div className="flex flex-col h-full">
                <div className="w-16 h-16 rounded-full flex items-center justify-center bg-gradient-to-r from-purple-500 to-pink-500 mb-4">
                  <Globe className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3">
                  Connect the Planets
                </h3>
                <Badge className="bg-purple-500 text-white w-fit mb-4">CARD GAME</Badge>
                
                <p className="text-gray-300 mb-6 flex-1">
                  Match planet cards and learn fascinating facts about our solar system. 
                  Test your memory and planetary knowledge in this engaging card matching game!
                </p>
                
                <Button
                  onClick={() => setCurrentGame('connect-planets')}
                  className="w-full bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white"
                >
                  <Gamepad2 className="w-4 h-4 mr-2" />
                  Play Now
                </Button>
              </div>
            </Card>
          </motion.div>

          {/* Planet Quiz Game */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="p-6 bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-md border-blue-400/30 hover:border-blue-400/50 transition-all h-full">
              <div className="flex flex-col h-full">
                <div className="w-16 h-16 rounded-full flex items-center justify-center bg-gradient-to-r from-blue-500 to-cyan-500 mb-4">
                  <Brain className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3">
                  Planet Quiz Challenge
                </h3>
                <Badge className="bg-blue-500 text-white w-fit mb-4">QUIZ GAME</Badge>
                
                <p className="text-gray-300 mb-6 flex-1">
                  Test your knowledge of the solar system with this interactive quiz! 
                  Answer questions about planets, moons, and space exploration.
                </p>
                
                <Button
                  onClick={() => setCurrentGame('planet-quiz')}
                  className="w-full bg-gradient-to-r from-blue-500 to-cyan-500 hover:from-blue-600 hover:to-cyan-600 text-white"
                >
                  <Target className="w-4 h-4 mr-2" />
                  Start Quiz
                </Button>
              </div>
            </Card>
          </motion.div>

          {/* Mini Labs Experience */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
          >
            <Card className="p-6 bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-md border-green-400/30 hover:border-green-400/50 transition-all h-full">
              <div className="flex flex-col h-full">
                <div className="w-16 h-16 rounded-full flex items-center justify-center bg-gradient-to-r from-green-500 to-emerald-500 mb-4">
                  <Rocket className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3">
                  Space Mini Labs
                </h3>
                <Badge className="bg-green-500 text-white w-fit mb-4">EXPERIMENTS</Badge>
                
                <p className="text-gray-300 mb-6 flex-1">
                  Explore scientific experiments and demonstrations about space, gravity, 
                  and astronaut life. Learn through interactive simulations!
                </p>
                
                <Button
                  onClick={() => setCurrentGame('mini-labs')}
                  className="w-full bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600 text-white"
                >
                  <Rocket className="w-4 h-4 mr-2" />
                  Explore Labs
                </Button>
              </div>
            </Card>
          </motion.div>

          {/* ISS Module Builder */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="p-6 bg-gradient-to-br from-orange-500/20 to-yellow-500/20 backdrop-blur-md border-orange-400/30 hover:border-orange-400/50 transition-all h-full">
              <div className="flex flex-col h-full">
                <div className="w-16 h-16 rounded-full flex items-center justify-center bg-gradient-to-r from-orange-500 to-yellow-500 mb-4">
                  <Building2 className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3">
                  ISS Module Builder
                </h3>
                <Badge className="bg-orange-500 text-white w-fit mb-4">BUILD & CREATE</Badge>
                
                <p className="text-gray-300 mb-6 flex-1">
                  Construct your own International Space Station by assembling different modules. 
                  Learn about each module's function and purpose!
                </p>
                
                <Button
                  onClick={() => setCurrentGame('iss-builder')}
                  className="w-full bg-gradient-to-r from-orange-500 to-yellow-500 hover:from-orange-600 hover:to-yellow-600 text-white"
                >
                  <Building2 className="w-4 h-4 mr-2" />
                  Start Building
                </Button>
              </div>
            </Card>
          </motion.div>

          {/* Suit Balance Challenge - NEW! */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="p-6 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 backdrop-blur-md border-cyan-400/30 hover:border-cyan-400/50 transition-all h-full relative overflow-hidden">
              {/* NEW badge */}
              <div className="absolute top-4 right-4">
                <Badge className="bg-yellow-400 text-yellow-900 animate-pulse">NEW!</Badge>
              </div>
              
              <div className="flex flex-col h-full">
                <div className="w-16 h-16 rounded-full flex items-center justify-center bg-gradient-to-r from-cyan-500 to-blue-500 mb-4">
                  <Scale className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3">
                  Suit Balance Challenge
                </h3>
                <Badge className="bg-cyan-500 text-white w-fit mb-4">NBL TRAINING</Badge>
                
                <p className="text-gray-300 mb-6 flex-1">
                  Train like a NASA astronaut in the Neutral Buoyancy Laboratory! 
                  Keep your balance while completing tasks underwater. Can you master the NBL challenge?
                </p>
                
                <Button
                  onClick={() => setCurrentGame('suit-balance')}
                  className="w-full bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white"
                >
                  <Target className="w-4 h-4 mr-2" />
                  Start Training
                </Button>
              </div>
            </Card>
          </motion.div>

          {/* 3D NBL Simulator - FEATURED! */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card className="p-6 bg-gradient-to-br from-purple-500/20 to-indigo-500/20 backdrop-blur-md border-purple-400/30 hover:border-purple-400/50 transition-all h-full relative overflow-hidden">
              {/* FEATURED badge */}
              <div className="absolute top-4 right-4">
                <Badge className="bg-gradient-to-r from-purple-400 to-pink-400 text-white animate-pulse">3D!</Badge>
              </div>
              
              <div className="flex flex-col h-full">
                <div className="w-16 h-16 rounded-full flex items-center justify-center bg-gradient-to-r from-purple-500 to-indigo-500 mb-4">
                  <Waves className="w-8 h-8 text-white" />
                </div>
                
                <h3 className="text-2xl font-bold text-white mb-3">
                  3D NBL Physics Simulator
                </h3>
                <Badge className="bg-purple-500 text-white w-fit mb-4">REAL PHYSICS</Badge>
                
                <p className="text-gray-300 mb-6 flex-1">
                  Experience authentic neutral buoyancy physics in our advanced 3D simulator! 
                  Control diver weight and water density to understand real NBL training conditions.
                  <br /><span className="text-cyan-300">Available in main app menu!</span>
                </p>
                
                <Button
                  onClick={onBack}
                  className="w-full bg-gradient-to-r from-purple-500 to-indigo-500 hover:from-purple-600 hover:to-indigo-600 text-white"
                >
                  <Waves className="w-4 h-4 mr-2" />
                  Available in Main App
                </Button>
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Info Section */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="mt-12"
        >
          <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20 text-center">
            <Puzzle className="w-12 h-12 mx-auto mb-4 text-cyan-400" />
            <h3 className="text-2xl font-bold text-white mb-3">
              Educational & Fun!
            </h3>
            <p className="text-gray-300 max-w-2xl mx-auto">
              All our games are designed to be both entertaining and educational. 
              Learn about space exploration, the solar system, and the International Space Station 
              while having fun!
            </p>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}