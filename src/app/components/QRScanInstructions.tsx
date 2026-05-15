import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ArrowLeft, Smartphone, QrCode, Video, Trophy } from 'lucide-react';

interface QRScanInstructionsProps {
  onBack: () => void;
}

export function QRScanInstructions({ onBack }: QRScanInstructionsProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button
            onClick={onBack}
            className="bg-blue-500 hover:bg-blue-600 text-white"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white mb-2">How to Play with QR Cards</h1>
            <p className="text-gray-300">Interactive ISS History Card Game</p>
          </div>
          <div className="w-20"></div> {/* Spacer for centering */}
        </div>

        {/* Game Overview */}
        <Card className="bg-white/10 backdrop-blur-lg mb-8 p-6">
          <div className="text-center mb-6">
            <Trophy className="w-12 h-12 text-yellow-400 mx-auto mb-4" />
            <h2 className="text-2xl font-bold text-white mb-2">Game Objective</h2>
            <p className="text-gray-300 text-lg">
              Collect and correctly answer 4 ISS history questions to become an ISS Expert!
            </p>
          </div>
        </Card>

        {/* Step-by-step Instructions */}
        <div className="grid md:grid-cols-2 gap-6 mb-8">
          {/* Step 1 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.1 }}
            className="bg-white/10 backdrop-blur-lg rounded-lg p-6"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 bg-blue-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">1</span>
              </div>
              <h3 className="text-xl font-bold text-white">Get Your Cards</h3>
            </div>
            <p className="text-gray-300 mb-4">
              Receive 4 physical game cards from the game organizer. Each card represents a different aspect of ISS history.
            </p>
            <div className="bg-white/5 rounded p-3">
              <p className="text-sm text-purple-300">💡 Each card has a unique QR code on the back</p>
            </div>
          </motion.div>

          {/* Step 2 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.2 }}
            className="bg-white/10 backdrop-blur-lg rounded-lg p-6"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 bg-green-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">2</span>
              </div>
              <h3 className="text-xl font-bold text-white">Scan QR Code</h3>
            </div>
            <div className="flex items-center gap-3 mb-4">
              <Smartphone className="w-8 h-8 text-green-400" />
              <QrCode className="w-8 h-8 text-purple-400" />
            </div>
            <p className="text-gray-300 mb-4">
              Use your smartphone camera to scan the QR code on the back of each card. This will open the question in your browser.
            </p>
            <div className="bg-white/5 rounded p-3">
              <p className="text-sm text-green-300">📱 Works with any smartphone camera app</p>
            </div>
          </motion.div>

          {/* Step 3 */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.3 }}
            className="bg-white/10 backdrop-blur-lg rounded-lg p-6"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 bg-purple-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">3</span>
              </div>
              <h3 className="text-xl font-bold text-white">Watch & Learn</h3>
            </div>
            <div className="flex items-center gap-3 mb-4">
              <Video className="w-8 h-8 text-purple-400" />
            </div>
            <p className="text-gray-300 mb-4">
              Each question starts with an educational NASA video. Watch carefully - the video contains information you'll need to answer correctly!
            </p>
            <div className="bg-white/5 rounded p-3">
              <p className="text-sm text-purple-300">🎥 Real NASA footage and explanations</p>
            </div>
          </motion.div>

          {/* Step 4 */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
            className="bg-white/10 backdrop-blur-lg rounded-lg p-6"
          >
            <div className="flex items-center gap-4 mb-4">
              <div className="w-10 h-10 bg-yellow-500 rounded-full flex items-center justify-center">
                <span className="text-white font-bold">4</span>
              </div>
              <h3 className="text-xl font-bold text-white">Answer Question</h3>
            </div>
            <p className="text-gray-300 mb-4">
              After watching the video, answer the multiple-choice question. Get immediate feedback with detailed explanations from NASA sources.
            </p>
            <div className="bg-white/5 rounded p-3">
              <p className="text-sm text-yellow-300">🏆 Correct answers earn points and achievements!</p>
            </div>
          </motion.div>
        </div>

        {/* Game Rules */}
        <Card className="bg-white/10 backdrop-blur-lg p-6 mb-8">
          <h2 className="text-2xl font-bold text-white mb-4">Game Rules</h2>
          <div className="grid md:grid-cols-2 gap-6">
            <div>
              <h3 className="text-lg font-semibold text-white mb-3">How to Win:</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Answer all 4 card questions correctly</li>
                <li>• Learn about different ISS milestones</li>
                <li>• Earn the "ISS Expert" achievement</li>
                <li>• Share your knowledge with others!</li>
              </ul>
            </div>
            <div>
              <h3 className="text-lg font-semibold text-white mb-3">Tips for Success:</h3>
              <ul className="space-y-2 text-gray-300">
                <li>• Pay attention to the educational videos</li>
                <li>• Take notes if needed</li>
                <li>• Work in teams to discuss answers</li>
                <li>• Use the NASA sources for more learning</li>
              </ul>
            </div>
          </div>
        </Card>

        {/* Ready to Play */}
        <Card className="bg-gradient-to-r from-blue-500/20 to-purple-500/20 border-blue-400/30 p-6">
          <div className="text-center">
            <h2 className="text-2xl font-bold text-white mb-4">Ready to Explore ISS History?</h2>
            <p className="text-gray-300 mb-6">
              Get your cards from the game organizer and start scanning QR codes to begin your journey through 25 years of ISS achievements!
            </p>
            <div className="flex justify-center gap-4">
              <Button
                onClick={onBack}
                className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3"
              >
                Start Playing
              </Button>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}