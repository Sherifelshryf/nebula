import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, QrCode, Star, Trophy, CheckCircle, Video, Play } from 'lucide-react';
import { getAvailableYears, questions } from '../data/questions';

interface QRCodeInstructionsProps {
  onBack: () => void;
}

const cardExamples = [
  {
    id: 1,
    title: "First ISS Component Launch",
    year: "1998",
    description: "The Zarya module launched, beginning the ISS construction",
    image: "https://images.unsplash.com/photo-1541185933-ef5d8ed016c2?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"
  },
  {
    id: 2,
    title: "First Crew Arrival", 
    year: "2000",
    description: "Expedition 1 crew arrived at the ISS for permanent habitation",
    image: "https://images.unsplash.com/photo-1593449073318-9d5cbf5e15e0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"
  },
  {
    id: 3,
    title: "SpaceX Commercial Crew",
    year: "2020", 
    description: "First commercial crew mission to the ISS launched successfully",
    image: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"
  },
  {
    id: 4,
    title: "25 Years in Space",
    year: "2023",
    description: "The ISS celebrates 25 years of continuous human presence in space",
    image: "https://images.unsplash.com/photo-1536431311719-398b6704d4cc?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=400"
  }
];

export function QRCodeInstructions({ onBack }: QRCodeInstructionsProps) {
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
          <h1 className="text-3xl font-bold text-white">Connect the Planet Cards</h1>
          <p className="text-gray-300">Physical Card Game Instructions</p>
        </div>
        
        <div className="w-24" /> {/* Spacer */}
      </motion.div>

      <div className="max-w-6xl mx-auto space-y-8">
        {/* Game Overview */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-8 bg-gradient-to-r from-purple-500/20 to-blue-500/20 backdrop-blur-md border-purple-400/30">
            <div className="text-center mb-8">
              <QrCode className="w-16 h-16 mx-auto mb-4 text-purple-400" />
              <h2 className="text-3xl font-bold text-white mb-4">How to Play Connect the Planet</h2>
              <p className="text-gray-300 text-lg max-w-3xl mx-auto">
                This is a physical card game played at our booth! Each card contains a QR code that links to exclusive content about ISS history and space exploration.
              </p>
            </div>
          </Card>
        </motion.div>

        {/* Game Rules */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">🎯 Game Rules</h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                  <span className="text-white text-2xl font-bold">1</span>
                </div>
                <h4 className="text-white font-bold mb-2">Take a Card</h4>
                <p className="text-gray-300 text-sm">
                  Choose any card from our collection of {questions.length} NASA historical questions
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                  <QrCode className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-white font-bold mb-2">Scan QR Code</h4>
                <p className="text-gray-300 text-sm">
                  Use your phone to scan the QR code - each leads to a specific question
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <Video className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-white font-bold mb-2">Watch NASA Video</h4>
                <p className="text-gray-300 text-sm">
                  Watch educational NASA content about that specific topic before the question
                </p>
              </div>

              <div className="text-center">
                <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-yellow-500 to-orange-500 rounded-full flex items-center justify-center">
                  <Trophy className="w-8 h-8 text-white" />
                </div>
                <h4 className="text-white font-bold mb-2">Answer & Win</h4>
                <p className="text-gray-300 text-sm">
                  Answer the question correctly to earn the card for your collection
                </p>
              </div>
            </div>

            <div className="bg-gradient-to-r from-green-500/20 to-blue-500/20 rounded-lg p-6 border border-green-400/30">
              <div className="flex items-center gap-3 mb-4">
                <CheckCircle className="w-6 h-6 text-green-400" />
                <h4 className="text-xl font-bold text-white">Win Condition</h4>
              </div>
              <p className="text-gray-300 text-lg">
                <strong className="text-white">Collect 4 cards</strong> by correctly answering questions to win the game! 
                Each card you earn teaches you about a different milestone in ISS history.
              </p>
            </div>
          </Card>
        </motion.div>

        {/* Available Years */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20">
            <h3 className="text-2xl font-bold text-white mb-6 text-center">📅 Available Historical Years</h3>
            
            <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-8 gap-4 mb-6">
              {getAvailableYears().map((year, index) => (
                <motion.div
                  key={year}
                  initial={{ opacity: 0, scale: 0.9 }}
                  animate={{ opacity: 1, scale: 1 }}
                  transition={{ delay: 0.4 + index * 0.05 }}
                  whileHover={{ scale: 1.05 }}
                  className="relative"
                >
                  <div className="bg-gradient-to-br from-blue-600 to-purple-700 rounded-lg p-4 text-center border border-white/20 shadow-xl">
                    <div className="text-white font-bold text-lg">{year}</div>
                    <div className="text-blue-200 text-xs mt-1">4 Questions</div>
                  </div>
                </motion.div>
              ))}
            </div>
            
            <div className="text-center">
              <Badge className="bg-green-500 text-white text-lg px-6 py-2">
                {getAvailableYears().length} Historical Periods • {questions.length} Total Questions
              </Badge>
            </div>
          </Card>
        </motion.div>

        {/* NASA Resources Note */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <Card className="p-6 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-md border-blue-400/30">
            <div className="text-center">
              <div className="flex items-center justify-center gap-3 mb-4">
                <Video className="w-6 h-6 text-blue-400" />
                <h4 className="text-xl font-bold text-white">🚀 Educational Videos & Content</h4>
              </div>
              <p className="text-gray-300 max-w-3xl mx-auto mb-4">
                Each QR code links to carefully curated content featuring real NASA footage, interviews with astronauts, 
                scientific explanations, and fascinating facts about the International Space Station's 25-year journey. 
                All content is sourced from official NASA archives and educational resources.
              </p>
              <div className="flex items-center justify-center gap-2 text-purple-300">
                <Play className="w-4 h-4" />
                <span className="text-sm">Videos play automatically before each question</span>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Call to Action */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
          className="text-center"
        >
          <Card className="p-8 bg-gradient-to-r from-purple-500/20 to-pink-500/20 backdrop-blur-md border-purple-400/30">
            <h3 className="text-2xl font-bold text-white mb-4">Ready to Play?</h3>
            <p className="text-gray-300 mb-6 max-w-2xl mx-auto">
              Visit our booth at the NASA Space Apps Challenge to get your physical cards and start your ISS history journey!
            </p>
            <Button
              onClick={onBack}
              className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white px-8 py-3"
            >
              Explore Other Experiences
            </Button>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}