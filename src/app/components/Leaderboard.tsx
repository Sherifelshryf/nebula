import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { UserProfile, GameProgress } from '../App';
import { ArrowLeft, Trophy, Medal, Award, Star, Download, CheckCircle, Lock, User, Rocket, Wrench } from 'lucide-react';

interface LeaderboardProps {
  userProfile: UserProfile;
  gameProgress: GameProgress;
  onBack: () => void;
}

const achievementDefinitions = [
  {
    id: 'Underwater Astronaut',
    title: 'Underwater Astronaut',
    description: 'Complete NBL training with 600+ points',
    icon: Medal,
    color: 'from-blue-500 to-cyan-500'
  },
  {
    id: 'Earth Observer',
    title: 'Earth Observer',
    description: 'Solve all ISS problems with 700+ points',
    icon: Award,
    color: 'from-green-500 to-emerald-500'
  },
  {
    id: 'ISS Master Explorer',
    title: 'ISS Master Explorer',
    description: 'Complete all three missions successfully',
    icon: Star,
    color: 'from-purple-500 to-pink-500'
  }
];

const getAvatarIcon = (userType: string) => {
  switch (userType) {
    case 'admin': return Wrench;
    case 'user': return Rocket;
    default: return User;
  }
};

export function Leaderboard({ userProfile, gameProgress, onBack }: LeaderboardProps) {
  const [showCertificate, setShowCertificate] = useState(false);
  
  const allMissionsComplete = gameProgress.nblCompleted && 
                              gameProgress.cupolaCompleted;

  const completionPercentage = Math.round(
    ((gameProgress.nblCompleted ? 1 : 0) +
     (gameProgress.cupolaCompleted ? 1 : 0)) * 100 / 2
  );

  const AvatarIcon = getAvatarIcon(userProfile.userType);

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
          <h1 className="text-3xl font-bold text-white">Mission Control</h1>
          <p className="text-gray-300">Your ISS Journey Progress & Achievements</p>
        </div>
        
        <div className="w-32" />
      </motion.div>

      {/* User Profile Summary */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="max-w-4xl mx-auto mb-8"
      >
        <Card className="p-8 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-md border-blue-400/30">
          <div className="flex items-center gap-6">
            <div 
              className="w-20 h-20 rounded-full border-4 border-white/30 flex items-center justify-center"
              style={{ backgroundColor: userProfile.avatarColor }}
            >
              <AvatarIcon className="w-10 h-10 text-white" />
            </div>
            
            <div className="flex-1">
              <h2 className="text-3xl font-bold text-white mb-2">
                {userProfile.name}
              </h2>
              <p className="text-gray-300 text-lg mb-4 capitalize">
                {userProfile.userType === 'admin' ? 'ISS Mission Director' : 'Space Explorer'}
              </p>
              
              <div className="flex gap-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-yellow-400">
                    {gameProgress.totalScore}
                  </div>
                  <div className="text-gray-400 text-sm">Total Points</div>
                </div>
                
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-400">
                    {completionPercentage}%
                  </div>
                  <div className="text-gray-400 text-sm">Complete</div>
                </div>
                
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-400">
                    {gameProgress.achievements.length}
                  </div>
                  <div className="text-gray-400 text-sm">Achievements</div>
                </div>
              </div>
            </div>
            
            {allMissionsComplete && (
              <Button
                onClick={() => setShowCertificate(true)}
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-6 py-3"
              >
                <Award className="w-5 h-5 mr-2" />
                View Certificate
              </Button>
            )}
          </div>
        </Card>
      </motion.div>

      {/* Mission Progress */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.4 }}
        className="max-w-6xl mx-auto mb-8"
      >
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Mission Progress</h2>
        
        <div className="grid md:grid-cols-2 gap-6">
          {/* Mission 1 */}
          <Card className={`p-6 backdrop-blur-md border-white/20 ${
            gameProgress.nblCompleted
              ? 'bg-green-500/20 border-green-400/50'
              : 'bg-blue-500/20 border-blue-400/50'
          }`}>
            <div className="text-center">
              <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
                gameProgress.nblCompleted
                  ? 'bg-green-500'
                  : 'bg-blue-500'
              }`}>
                {gameProgress.nblCompleted ? (
                  <CheckCircle className="w-8 h-8 text-white" />
                ) : (
                  <Medal className="w-8 h-8 text-white" />
                )}
              </div>
              
              <h3 className="text-xl font-bold text-white mb-2">
                Mission 1: Neutral Buoyancy Lab
              </h3>
              
              <p className="text-gray-300 text-sm mb-4">
                Underwater astronaut training
              </p>
              
              <Badge className={`${
                gameProgress.nblCompleted ? 'bg-green-500' : 'bg-red-500'
              } text-white`}>
                {gameProgress.nblCompleted ? 'Done' : 'Not Done'}
              </Badge>
            </div>
          </Card>

          {/* Mission 2 */}
          <Card className={`p-6 backdrop-blur-md border-white/20 ${
            gameProgress.cupolaCompleted
              ? 'bg-green-500/20 border-green-400/50'
              : 'bg-orange-500/20 border-orange-400/50'
          }`}>
            <div className="text-center">
              <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
                gameProgress.cupolaCompleted
                  ? 'bg-green-500'
                  : 'bg-orange-500'
              }`}>
                {gameProgress.cupolaCompleted ? (
                  <CheckCircle className="w-8 h-8 text-white" />
                ) : (
                  <Trophy className="w-8 h-8 text-white" />
                )}
              </div>
              
              <h3 className="text-xl font-bold text-white mb-2">
                Mission 2: Cupola Experience
              </h3>
              
              <p className="text-gray-300 text-sm mb-4">
                ISS navigation and problem solving
              </p>
              
              <Badge className={`${
                gameProgress.cupolaCompleted ? 'bg-green-500' : 'bg-red-500'
              } text-white`}>
                {gameProgress.cupolaCompleted ? 'Done' : 'Not Done'}
              </Badge>
            </div>
          </Card>
        </div>
      </motion.div>

      {/* Achievements */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="max-w-6xl mx-auto mb-8"
      >
        <h2 className="text-2xl font-bold text-white mb-6 text-center">Achievements</h2>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
          {achievementDefinitions.map((achievement) => {
            const earned = gameProgress.achievements.includes(achievement.id);
            
            return (
              <motion.div
                key={achievement.id}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 * achievementDefinitions.indexOf(achievement) }}
              >
                <Card className={`p-6 text-center ${
                  earned
                    ? `bg-gradient-to-br ${achievement.color}/20 border-2`
                    : 'bg-gray-500/20 border border-gray-500/50'
                }`} style={{
                  borderColor: earned ? undefined : 'rgba(107, 114, 128, 0.5)'
                }}>
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
                    earned 
                      ? `bg-gradient-to-r ${achievement.color}`
                      : 'bg-gray-500'
                  }`}>
                    <achievement.icon className="w-8 h-8 text-white" />
                  </div>
                  
                  <h3 className={`font-bold mb-2 ${earned ? 'text-white' : 'text-gray-400'}`}>
                    {achievement.title}
                  </h3>
                  
                  <p className={`text-sm ${earned ? 'text-gray-300' : 'text-gray-500'}`}>
                    {achievement.description}
                  </p>
                  
                  {earned && (
                    <Badge className="mt-3 bg-green-500 text-white">
                      ✓ Earned
                    </Badge>
                  )}
                </Card>
              </motion.div>
            );
          })}
        </div>
      </motion.div>

      {/* Final Results */}
      {allMissionsComplete && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.8 }}
          className="max-w-4xl mx-auto"
        >
          <Card className="p-8 bg-gradient-to-r from-green-500/20 to-gold-500/20 backdrop-blur-md border-green-400/30 text-center">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
              className="w-20 h-20 mx-auto mb-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center"
            >
              <Star className="w-10 h-10 text-white" />
            </motion.div>
            
            <h2 className="text-4xl font-bold text-white mb-4">
              🎉 Congratulations, ISS Master Explorer!
            </h2>
            
            <p className="text-xl text-gray-300 mb-6">
              You have completed all missions and earned your official ISS Explorer Certificate!
            </p>
            
            <div className="grid md:grid-cols-3 gap-6 mb-8">
              <div className="text-center">
                <div className="text-3xl font-bold text-yellow-400">{gameProgress.totalScore}</div>
                <div className="text-gray-400">Total Points</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-green-400">3/3</div>
                <div className="text-gray-400">Missions Complete</div>
              </div>
              <div className="text-center">
                <div className="text-3xl font-bold text-purple-400">{gameProgress.achievements.length}</div>
                <div className="text-gray-400">Achievements Earned</div>
              </div>
            </div>
            
            <Button
              onClick={() => setShowCertificate(true)}
              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-4 text-lg mr-4"
            >
              <Award className="w-5 h-5 mr-2" />
              View Certificate
            </Button>
            
            <Button
              variant="outline"
              className="border-white/30 text-white hover:bg-white/10 px-8 py-4 text-lg"
            >
              <Download className="w-5 h-5 mr-2" />
              Download Certificate
            </Button>
          </Card>
        </motion.div>
      )}

      {/* Certificate Modal */}
      {showCertificate && allMissionsComplete && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/80 flex items-center justify-center z-50 p-4"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            className="bg-white rounded-lg p-8 max-w-2xl w-full relative"
          >
            {/* Certificate Header */}
            <div className="text-center mb-8">
              <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-blue-600 to-purple-600 rounded-full flex items-center justify-center">
                <Rocket className="w-8 h-8 text-white" />
              </div>
              <h1 className="text-2xl font-bold text-gray-800 mb-2">NASA Space Apps Challenge</h1>
              <h2 className="text-xl text-blue-600">ISS Master Explorer Certificate</h2>
            </div>

            {/* Certificate Body */}
            <div className="text-center mb-8">
              <p className="text-gray-600 mb-4">This certifies that</p>
              <h3 className="text-3xl font-bold text-gray-800 mb-4">{userProfile.name}</h3>
              <p className="text-gray-600 mb-6">
                has successfully completed the ISS 25th Anniversary Educational Journey, 
                demonstrating exceptional knowledge of space station history, astronaut training, 
                and Earth observation techniques.
              </p>
              
              <div className="grid grid-cols-3 gap-4 mb-6">
                <div className="text-center">
                  <div className="text-2xl font-bold text-blue-600">{gameProgress.totalScore}</div>
                  <div className="text-gray-500 text-sm">Points Earned</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-green-600">3/3</div>
                  <div className="text-gray-500 text-sm">Missions Complete</div>
                </div>
                <div className="text-center">
                  <div className="text-2xl font-bold text-purple-600">{gameProgress.achievements.length}</div>
                  <div className="text-gray-500 text-sm">Achievements</div>
                </div>
              </div>
            </div>

            {/* Certificate Footer */}
            <div className="flex justify-between items-end">
              <div className="text-center">
                <div className="border-t border-gray-400 pt-2">
                  <p className="text-sm text-gray-600">Team NEBULA</p>
                  <p className="text-xs text-gray-500">NASA Space Apps 2024</p>
                </div>
              </div>
              
              <div className="text-center">
                <p className="text-sm text-gray-600">{new Date().toLocaleDateString()}</p>
                <p className="text-xs text-gray-500">Date of Completion</p>
              </div>
            </div>

            {/* Close Button */}
            <Button
              onClick={() => setShowCertificate(false)}
              className="absolute top-4 right-4 bg-gray-500 hover:bg-gray-600 text-white"
              size="sm"
            >
              ✕
            </Button>
          </motion.div>
        </motion.div>
      )}
    </div>
  );
}