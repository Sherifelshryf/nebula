import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Progress } from './ui/progress';
import { UserProfile, AppScreen, GameProgress } from '../App';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { HowToPlayDialog } from './HowToPlayDialog';
import teamNebulaImage from 'figma:asset/ca9cda5e1da02de43fd6031607e0493d3317ba41.png';
import { 
  QrCode, 
  Users, 
  Eye, 
  Trophy,
  CheckCircle,
  Rocket,
  User,
  Wrench,
  Settings,
  Shield,
  Database,
  Gamepad2,
  ExternalLink,
  Beaker
} from 'lucide-react';

interface HomePageProps {
  userProfile: UserProfile;
  gameProgress: GameProgress;
  onNavigate: (screen: AppScreen) => void;
  onShowTutorial?: () => void;
}

export function HomePage({ userProfile, gameProgress, onNavigate, onShowTutorial }: HomePageProps) {
  const [showHowToPlay, setShowHowToPlay] = useState(false);

  return (
    <div className="min-h-screen">
      {/* Full-Width Team NEBULA Banner */}
      <motion.div
        className="relative w-full h-[500px] sm:h-[600px] mb-8 overflow-hidden"
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
      >
        {/* Background Image - Full Width */}
        <div className="absolute inset-0">
          <ImageWithFallback
            src={teamNebulaImage}
            alt="Team NEBULA - NASA Space Apps Challenge 2024"
            className="w-full h-full object-cover object-center"
          />
          {/* Enhanced overlay for better text readability at bottom */}
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
        </div>

        {/* Floating Animation Icon */}
        <motion.div 
          className="absolute top-6 right-6 w-12 h-12 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-2xl z-20"
          animate={{ 
            scale: [1, 1.2, 1],
            rotate: [0, 180, 360] 
          }}
          transition={{ 
            duration: 3, 
            repeat: Infinity,
            ease: "easeInOut" 
          }}
        >
          <span className="text-white text-xl">✨</span>
        </motion.div>

        {/* Content Overlay - Positioned at bottom */}
        <div className="absolute bottom-0 left-0 right-0 z-10 pb-8 pt-16">
          <div className="text-center px-4 max-w-4xl mx-auto">
            <motion.h1 
              className="text-4xl sm:text-5xl md:text-6xl font-bold mb-4 text-white"
              animate={{ 
                textShadow: [
                  "0 0 10px rgba(255, 255, 255, 0.8), 0 0 20px rgba(168, 85, 247, 0.6), 0 0 30px rgba(59, 130, 246, 0.4)",
                  "0 0 10px rgba(168, 85, 247, 0.8), 0 0 20px rgba(59, 130, 246, 0.6), 0 0 30px rgba(16, 185, 129, 0.4)",
                  "0 0 10px rgba(59, 130, 246, 0.8), 0 0 20px rgba(16, 185, 129, 0.6), 0 0 30px rgba(245, 158, 11, 0.4)",
                  "0 0 10px rgba(16, 185, 129, 0.8), 0 0 20px rgba(245, 158, 11, 0.6), 0 0 30px rgba(255, 255, 255, 0.4)",
                  "0 0 10px rgba(245, 158, 11, 0.8), 0 0 20px rgba(255, 255, 255, 0.6), 0 0 30px rgba(168, 85, 247, 0.4)"
                ]
              }}
              transition={{ 
                duration: 4, 
                repeat: Infinity,
                ease: "easeInOut" 
              }}
              style={{
                filter: "drop-shadow(3px 3px 6px rgba(0, 0, 0, 0.9))"
              }}
            >
              🚀 TEAM NEBULA
            </motion.h1>
            
            <p className="text-xl sm:text-2xl text-white font-semibold mb-6" style={{ 
              textShadow: "2px 2px 4px rgba(0, 0, 0, 0.9), 0 0 20px rgba(0, 0, 0, 0.7)",
              filter: "drop-shadow(1px 1px 3px rgba(0, 0, 0, 0.8))"
            }}>
              NASA Space Apps Challenge 2025
            </p>
            
            <div className="flex items-center justify-center gap-3 flex-wrap">
              <Badge className="bg-purple-500/95 text-white px-4 py-2 backdrop-blur-sm border border-white/20 shadow-lg">
                🏆 Challenge Team
              </Badge>
              <Badge className="bg-blue-500/95 text-white px-4 py-2 backdrop-blur-sm border border-white/20 shadow-lg">
                🌍 ISS @ 25 Years
              </Badge>
              <Badge className="bg-green-500/95 text-white px-4 py-2 backdrop-blur-sm border border-white/20 shadow-lg">
                🎓 Educational Tool
              </Badge>
            </div>
          </div>
        </div>
      </motion.div>

      {/* User Profile & Navigation Header */}
      <motion.header 
        className="px-4 mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div className="max-w-7xl mx-auto">
          <div id="user-profile-card" className="flex flex-col md:flex-row justify-between items-center gap-4 bg-white/5 backdrop-blur-md rounded-xl p-4 border border-white/10">
            {/* User Profile */}
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full border-4 border-white/30 flex items-center justify-center bg-gradient-to-r from-blue-500 to-purple-600">
                {userProfile.avatar ? (
                  <span className="text-3xl">{
                    userProfile.avatar === 'astronaut' ? '👨‍🚀' :
                    userProfile.avatar === 'scientist' ? '👨‍🔬' :
                    userProfile.avatar === 'engineer' ? '👨‍💻' :
                    userProfile.avatar === 'pilot' ? '👨‍✈️' :
                    userProfile.avatar === 'rocket' ? '🚀' :
                    userProfile.avatar === 'satellite' ? '🛰️' :
                    userProfile.avatar === 'planet' ? '🪐' :
                    userProfile.avatar === 'star' ? '⭐' :
                    '👨‍🚀'
                  }</span>
                ) : (
                  <User className="w-7 h-7 text-white" />
                )}
              </div>
              <div>
                <h2 className="text-xl font-bold text-white">Welcome, {userProfile.name}!</h2>
                <div className="flex items-center gap-2">
                  <Badge className={`${
                    userProfile.userType === 'admin' ? 'bg-green-500' : 'bg-blue-500'
                  } text-white text-xs`}>
                    {userProfile.userType === 'admin' ? 'Admin' : 'Standard'}
                  </Badge>
                </div>
              </div>
            </div>

            {/* Navigation Buttons */}
            <div className="flex gap-2 flex-wrap">
              {userProfile.userType === 'admin' && (
                <Button
                  variant="outline"
                  className="border-green-400/30 text-green-300 hover:bg-green-400/10"
                  onClick={() => onNavigate('question-management')}
                >
                  <Database className="w-4 h-4 mr-2" />
                  Manage Questions
                </Button>
              )}

              <Button
                id="benefits-button"
                variant="outline"
                className="border-emerald-400/30 text-[rgba(59,236,170,1)] hover:bg-emerald-400/10"
                onClick={() => onNavigate('benefits')}
              >
                <Rocket className="w-4 h-4 mr-2" />
                Benefits
              </Button>
              <Button
                id="rules-info-button"
                variant="outline"
                className="border-blue-400/30 text-[rgba(94,173,255,1)] hover:bg-blue-400/10 hover:text-white"
                onClick={() => onNavigate('rules')}
                data-tutorial="rules-info"
              >
                <Settings className="w-4 h-4 mr-2" />
                Rules & Info
              </Button>
              <Button
                id="tutorial-button"
                variant="outline"
                className="border-blue-400/30 text-[rgba(94,173,255,1)] hover:bg-blue-400/10"
                onClick={onShowTutorial}
              >
                <Eye className="w-4 h-4 mr-2" />
                Tutorial
              </Button>
            </div>
          </div>
        </div>
      </motion.header>

      {/* Main Content */}
      <div className="max-w-6xl mx-auto px-4">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="text-center mb-12"
        >
          <h1 className="text-5xl font-bold text-white mb-4">
            ISS History Journey
          </h1>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Explore 25 years of the ISS through games, simulations, and experiments!
          </p>
        </motion.div>

        {/* ISS Educational Experiences - Category 1 */}
        <motion.section 
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-3xl font-bold text-white mb-6 text-center">ISS Educational Experiences</h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {/* NBL Buoyancy Challenge */}
            <Card 
              id="nbl-card"
              className="aspect-square p-6 backdrop-blur-md border-white/20 transition-all duration-300 bg-gradient-to-br from-indigo-500/20 to-purple-500/20 border-indigo-400/30 hover:bg-indigo-500/25"
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex flex-col items-center justify-center h-full text-center"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-indigo-500 to-purple-500 flex items-center justify-center mb-4">
                  <Wrench className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">NBL Buoyancy Challenge</h3>
                
                <p className="text-gray-300 text-sm mb-4">
                  Master neutral buoyancy control!
                </p>
                <Button
                  onClick={() => onNavigate('nbl-mini-game')}
                  className="bg-gradient-to-r from-indigo-500 to-purple-500 hover:from-indigo-600 hover:to-purple-600 text-white px-6 py-2"
                >
                  Play Game
                </Button>
              </motion.div>
            </Card>

            {/* ISS Cupola Observatory */}
            <Card 
              id="cupola-card"
              className={`aspect-square p-6 backdrop-blur-md border-white/20 transition-all duration-300 ${
              gameProgress.cupolaCompleted 
                ? 'bg-gradient-to-br from-green-500/20 to-emerald-500/20 border-green-400/50' 
                : 'bg-gradient-to-br from-green-500/20 to-emerald-500/20 border-green-400/30 hover:bg-green-500/25'
            }`}
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex flex-col items-center justify-center h-full text-center"
              >
                <div className={`w-16 h-16 rounded-full flex items-center justify-center mb-4 ${
                  gameProgress.cupolaCompleted 
                    ? 'bg-green-500' 
                    : 'bg-gradient-to-r from-green-500 to-emerald-500'
                }`}>
                  {gameProgress.cupolaCompleted ? (
                    <CheckCircle className="w-8 h-8 text-white" />
                  ) : (
                    <Eye className="w-8 h-8 text-white" />
                  )}
                </div>
                <h3 className="text-lg font-bold text-white mb-2">ISS Cupola Observatory</h3>
                {gameProgress.cupolaCompleted && (
                  <Badge className="bg-green-500 text-white mb-2">✓ Completed</Badge>
                )}
                <p className="text-gray-300 text-sm mb-4">
                  View Earth from space with NASA data.
                </p>
                <Button
                  id="earth-monitoring-button"
                  onClick={() => onNavigate('cupola-experience')}
                  className={`px-6 py-2 ${
                    gameProgress.cupolaCompleted
                      ? 'bg-green-500 hover:bg-green-600'
                      : 'bg-gradient-to-r from-green-500 to-emerald-500 hover:from-green-600 hover:to-emerald-600'
                  } text-white`}
                  data-tutorial="cupola-experience"
                >
                  {gameProgress.cupolaCompleted ? 'Explore Again' : 'Enter Cupola'}
                </Button>
              </motion.div>
            </Card>

            {/* Interactive Science Experiments */}
            <Card 
              id="mini-labs-card"
              className="aspect-square p-6 backdrop-blur-md border-white/20 transition-all duration-300 bg-gradient-to-br from-pink-500/20 to-violet-500/20 border-pink-400/30 hover:bg-pink-500/25"
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex flex-col items-center justify-center h-full text-center"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-pink-500 to-violet-500 flex items-center justify-center mb-4">
                  <Beaker className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-lg font-bold text-white mb-2">Interactive Science Experiments</h3>
                <p className="text-gray-300 text-sm mb-4">
                  Quick space experiments!
                </p>
                <div className="flex flex-col gap-1 mb-4">
                  
                  
                </div>
                <Button
                  id="mini-labs-button"
                  onClick={() => onNavigate('mini-labs')}
                  className="bg-gradient-to-r from-pink-500 to-violet-500 hover:from-pink-600 hover:to-violet-600 text-white px-6 py-2"
                  data-tutorial="science-experiments"
                >
                  Start Experiments
                </Button>
              </motion.div>
            </Card>
          </div>
        </motion.section>

        {/* Connect The Planets - Category 2 */}
        <motion.section 
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h2 className="text-3xl font-bold text-white mb-6 text-center">Connect The Planets</h2>
          
          <div className="grid grid-cols-1 max-w-md mx-auto">
            <Card 
              id="connect-planets-card"
              className="aspect-square p-6 backdrop-blur-md border-white/20 transition-all duration-300 bg-gradient-to-br from-cyan-500/20 to-blue-500/20 border-cyan-400/30 hover:bg-cyan-500/25"
            >
              <motion.div
                whileHover={{ scale: 1.02 }}
                className="flex flex-col items-center justify-center h-full text-center"
              >
                <div className="w-16 h-16 rounded-full bg-gradient-to-r from-cyan-500 to-blue-500 flex items-center justify-center mb-4">
                  <Gamepad2 className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-bold text-white mb-2">Connect The Planets</h3>
                <Badge className="bg-cyan-500 text-white mb-2">Card Game</Badge>
                <p className="text-gray-300 text-sm mb-4">
                  Test your ISS knowledge!
                </p>
                <div className="flex gap-2 mb-4">
                  <Button
                    onClick={() => setShowHowToPlay(true)}
                    variant="outline"
                    className="px-4 py-2 border-purple-400/30 text-purple-300 hover:bg-purple-400/10 text-sm"
                    data-tutorial="connect-planets-info"
                  >
                    <Eye className="w-4 h-4 mr-1" />
                    How to Play
                  </Button>
                </div>
                <Button
                  onClick={() => {
                    window.open('https://clink-wind-33792981.figma.site', '_blank');
                  }}
                  className="bg-gradient-to-r from-cyan-500 to-blue-500 hover:from-cyan-600 hover:to-blue-600 text-white px-6 py-2"
                  data-tutorial="connect-planets-play"
                >
                  <ExternalLink className="w-4 h-4 mr-2" />
                  Play Now
                </Button>
              </motion.div>
            </Card>
          </div>
        </motion.section>

        {/* Mission Progress - Category 3 */}
        <motion.section 
          className="mb-12"
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <h2 className="text-3xl font-bold text-white mb-6 text-center">Mission Progress</h2>
          
          <div className="max-w-4xl mx-auto">
            <Card 
              id="mission-progress-card"
              className="p-8 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-md border-blue-400/30 hover:bg-blue-500/25 transition-all duration-300" 
              data-tutorial="mission-progress"
            >
              <motion.div 
                whileHover={{ scale: 1.01 }}
                className="grid md:grid-cols-2 gap-8 items-center"
              >
                {/* Progress Icon & Title */}
                <div className="text-center md:text-left">
                  <div className="w-20 h-20 rounded-full bg-gradient-to-r from-blue-500 to-purple-500 flex items-center justify-center mx-auto md:mx-0 mb-4">
                    <Trophy className="w-10 h-10 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white mb-2">Mission Progress</h3>
                  <p className="text-gray-300">Track your ISS journey!</p>
                </div>

                {/* Progress Stats */}
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-white font-semibold">Total Score</span>
                      <Badge className="bg-yellow-500 text-black px-3 py-1">
                        {gameProgress.totalScore} Points
                      </Badge>
                    </div>
                    <div className="w-full bg-gray-600 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-yellow-400 to-orange-500 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${Math.min((gameProgress.totalScore / 2000) * 100, 100)}%` }}
                      ></div>
                    </div>
                    <p className="text-gray-400 text-sm mt-1">Goal: 2000 Points</p>
                  </div>
                  
                  <div>
                    <div className="flex justify-between items-center mb-2">
                      <span className="text-white font-semibold">Achievements</span>
                      <Badge className="bg-green-500 text-white px-3 py-1">
                        {gameProgress.achievements.length}
                      </Badge>
                    </div>
                    <div className="w-full bg-gray-600 rounded-full h-3">
                      <div 
                        className="bg-gradient-to-r from-green-400 to-emerald-500 h-3 rounded-full transition-all duration-500"
                        style={{ width: `${Math.min((gameProgress.achievements.length / 10) * 100, 100)}%` }}
                      ></div>
                    </div>
                    <p className="text-gray-400 text-sm mt-1">Goal: 10 Achievements</p>
                  </div>
                </div>
              </motion.div>
            </Card>
          </div>
        </motion.section>
      </div>

      {/* How to Play Dialog */}
      <HowToPlayDialog open={showHowToPlay} onOpenChange={setShowHowToPlay} />
    </div>
  );
}