import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Rocket, Globe, Users, Telescope } from 'lucide-react';

interface GameIntroProps {
  onStartGame: () => void;
}

export function GameIntro({ onStartGame }: GameIntroProps) {
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      {/* Background elements */}
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1605703905070-24220ce7f693?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8fDE3NTg2NjA4MzF8MA&ixlib=rb-4.1.0&q=80&w=1080')] bg-cover bg-center opacity-20" />
      
      <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1 }}
          className="mb-8"
        >
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
            className="w-24 h-24 mx-auto mb-6 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center"
          >
            <Rocket className="w-12 h-12 text-white" />
          </motion.div>
          
          <h1 className="text-6xl font-bold text-white mb-4 bg-gradient-to-r from-blue-400 via-purple-500 to-pink-500 bg-clip-text text-transparent">
            NEBULA
          </h1>
          <p className="text-xl text-gray-300 mb-2">presents</p>
          <h2 className="text-4xl font-bold text-white mb-6">
            ISS History Journey
          </h2>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.5 }}
          className="max-w-2xl mb-12"
        >
          <p className="text-lg text-gray-300 mb-8 leading-relaxed">
            Embark on an interactive journey through 25 years of the International Space Station. 
            Discover the milestones, achievements, and incredible moments that shaped humanity's 
            presence in space.
          </p>
          
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20"
            >
              <Globe className="w-8 h-8 text-blue-400 mx-auto mb-2" />
              <h3 className="text-white font-semibold mb-1">10 Historic Years</h3>
              <p className="text-gray-300 text-sm">Key milestones from 1998-2023</p>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20"
            >
              <Users className="w-8 h-8 text-purple-400 mx-auto mb-2" />
              <h3 className="text-white font-semibold mb-1">International Unity</h3>
              <p className="text-gray-300 text-sm">Global cooperation in space</p>
            </motion.div>
            
            <motion.div
              whileHover={{ scale: 1.05 }}
              className="bg-white/10 backdrop-blur-sm rounded-lg p-4 border border-white/20"
            >
              <Telescope className="w-8 h-8 text-pink-400 mx-auto mb-2" />
              <h3 className="text-white font-semibold mb-1">Scientific Discovery</h3>
              <p className="text-gray-300 text-sm">Groundbreaking research</p>
            </motion.div>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.8, delay: 1 }}
        >
          <Button
            onClick={onStartGame}
            size="lg"
            className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-4 text-lg font-semibold rounded-full transform transition-all duration-300 hover:scale-105 shadow-2xl"
          >
            <Rocket className="w-5 h-5 mr-2" />
            Launch Mission
          </Button>
        </motion.div>

        <motion.p
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1, delay: 1.5 }}
          className="text-gray-400 text-sm mt-8"
        >
          NASA Space Apps Challenge 2024 • Team NEBULA
        </motion.p>
      </div>
    </div>
  );
}