import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { 
  ArrowLeft, 
  Heart,
  Zap,
  Star,
  Sparkles,
  RotateCcw
} from 'lucide-react';

interface BenefitsPageProps {
  onBack: () => void;
}

interface FlipCardProps {
  benefit: {
    emoji: string;
    title: string;
    color: string;
    impact: string;
    examples: string[];
    fun: string;
  };
  index: number;
}

function FlipCard({ benefit, index }: FlipCardProps) {
  const [isFlipped, setIsFlipped] = useState(false);

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.8 }}
      animate={{ opacity: 1, scale: 1 }}
      transition={{ delay: index * 0.1 }}
      className="flip-card-container"
      style={{ perspective: '1000px' }}
    >
      <motion.div
        className="flip-card-inner"
        animate={{ rotateY: isFlipped ? 180 : 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 100 }}
        style={{
          transformStyle: 'preserve-3d',
          position: 'relative',
          width: '100%',
          height: '300px',
          cursor: 'pointer'
        }}
        onClick={() => setIsFlipped(!isFlipped)}
        whileHover={{ scale: 1.05, y: -5 }}
      >
        {/* Front Side */}
        <div
          className="flip-card-face flip-card-front"
          style={{
            backfaceVisibility: 'hidden',
            position: 'absolute',
            width: '100%',
            height: '100%',
            WebkitBackfaceVisibility: 'hidden'
          }}
        >
          <Card className="bg-white/10 backdrop-blur-md border-white/20 p-6 h-full flex flex-col items-center justify-center relative overflow-hidden">
            {/* Gradient overlay */}
            <div 
              className={`absolute inset-0 bg-gradient-to-br ${benefit.color} opacity-20`}
              style={{ borderRadius: 'inherit' }}
            />
            
            {/* Rotating emoji */}
            <motion.div
              className="text-7xl mb-4 z-10"
              animate={{ 
                rotate: [0, -10, 10, 0],
                scale: [1, 1.1, 1]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                repeatDelay: 3 + index * 0.5,
              }}
            >
              {benefit.emoji}
            </motion.div>
            
            {/* Title */}
            <h3 className="text-2xl font-bold text-white text-center z-10">
              {benefit.title}
            </h3>
            
            {/* Gradient bar */}
            <div className={`h-1 w-20 bg-gradient-to-r ${benefit.color} rounded-full mt-4 z-10`} />
            
            {/* Tap to flip hint */}
            <motion.div
              className="absolute bottom-4 text-gray-300 text-xs flex items-center gap-1"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <RotateCcw className="w-3 h-3" />
              <span>Click to flip</span>
            </motion.div>
          </Card>
        </div>

        {/* Back Side */}
        <div
          className="flip-card-face flip-card-back"
          style={{
            backfaceVisibility: 'hidden',
            position: 'absolute',
            width: '100%',
            height: '100%',
            transform: 'rotateY(180deg)',
            WebkitBackfaceVisibility: 'hidden'
          }}
        >
          <Card className="bg-white/10 backdrop-blur-md border-white/20 p-5 h-full flex flex-col relative overflow-hidden">
            {/* Gradient overlay */}
            <div 
              className={`absolute inset-0 bg-gradient-to-br ${benefit.color} opacity-10`}
              style={{ borderRadius: 'inherit' }}
            />
            
            {/* Small emoji in corner */}
            <div className="absolute top-3 right-3 text-2xl opacity-50">
              {benefit.emoji}
            </div>
            
            <div className="relative z-10 flex-1 flex flex-col">
              {/* Title */}
              <h3 className="text-lg font-bold text-white mb-2">
                {benefit.title}
              </h3>
              
              {/* Gradient bar */}
              <div className={`h-0.5 w-full bg-gradient-to-r ${benefit.color} rounded-full mb-3`} />
              
              {/* Impact statement */}
              <p className="text-yellow-300 text-sm mb-3 font-semibold">
                {benefit.impact}
              </p>
              
              {/* Examples */}
              <div className="space-y-1 mb-3 flex-1">
                {benefit.examples.map((example, idx) => (
                  <Badge 
                    key={idx} 
                    className="text-xs bg-white/5 text-gray-300 border-white/20 w-full justify-center"
                  >
                    ✓ {example}
                  </Badge>
                ))}
              </div>

              {/* Fun fact */}
              <div className="bg-purple-500/20 border border-purple-400/30 rounded p-2">
                <p className="text-purple-200 text-xs italic text-center">
                  💡 {benefit.fun}
                </p>
              </div>
            </div>
            
            {/* Tap to flip back hint */}
            <motion.div
              className="absolute bottom-3 left-1/2 transform -translate-x-1/2 text-gray-300 text-xs flex items-center gap-1"
              animate={{ opacity: [0.5, 1, 0.5] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              <RotateCcw className="w-3 h-3" />
              <span>Click to flip back</span>
            </motion.div>
          </Card>
        </div>
      </motion.div>
    </motion.div>
  );
}

export function BenefitsPage({ onBack }: BenefitsPageProps) {
  const benefits = [
    {
      emoji: '💊',
      title: 'Health & Medicine',
      color: 'from-red-500 to-pink-500',
      impact: 'Better vaccines, flu treatments, stronger bones!',
      examples: ['Vaccine research', 'Flu medicine', 'Bone health'],
      fun: 'Space helps doctors make better medicine!'
    },
    {
      emoji: '🌍',
      title: 'Earth Guardian',
      color: 'from-blue-500 to-cyan-500',
      impact: 'Track storms, spot fires, save lives!',
      examples: ['Storm warnings', 'Fire alerts', 'Ocean rescue'],
      fun: 'ISS watches over Earth 24/7 like a superhero!'
    },
    {
      emoji: '🚀',
      title: 'Cool Tech',
      color: 'from-green-500 to-emerald-500',
      impact: 'Clean water, robot helpers, smart farms!',
      examples: ['Water filters', 'Robot helpers', 'LED gardens'],
      fun: 'Space tech becomes everyday Earth magic!'
    },
    {
      emoji: '🤝',
      title: 'Team Earth',
      color: 'from-purple-500 to-violet-500',
      impact: 'Countries unite in space!',
      examples: ['15+ nations', 'Shared goals', 'Peace mission'],
      fun: 'Former rivals became space buddies!'
    },
    {
      emoji: '🎓',
      title: 'Future Heroes',
      color: 'from-orange-500 to-amber-500',
      impact: 'Inspires millions of kids!',
      examples: ['Space dreams', 'Science fun', 'Virtual tours'],
      fun: 'You could be the next astronaut!'
    },
    {
      emoji: '💪',
      title: 'Super Fitness',
      color: 'from-teal-500 to-cyan-500',
      impact: 'Exercise tech for everyone!',
      examples: ['Home gyms', 'Health apps', 'Wellness tools'],
      fun: 'Astronaut workouts help people on Earth!'
    }
  ];

  return (
    <div className="min-h-screen p-4 sm:p-8 relative overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900" />
      
      {/* Floating particles */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-blue-400 rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.8, 0.2],
              scale: [1, 1.5, 1],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>
      
      <div className="relative z-10 max-w-6xl mx-auto">
        {/* Header */}
        <Button
          onClick={onBack}
          variant="ghost"
          className="text-white hover:bg-white/10 mb-6 px-4 py-2"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back
        </Button>

        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="text-center mb-6"
        >
          <motion.div
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity, repeatDelay: 1 }}
            className="inline-block text-5xl mb-3"
          >
            🌟
          </motion.div>
          <h1 className="text-3xl md:text-4xl font-bold text-white mb-2">
            ISS Superpowers for Earth! 🚀
          </h1>
          <p className="text-base text-gray-300 max-w-2xl mx-auto mb-2">
            25 years of awesome discoveries helping everyone!
          </p>
          <motion.p 
            className="text-sm text-cyan-300 flex items-center justify-center gap-2"
            animate={{ opacity: [0.6, 1, 0.6] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            <RotateCcw className="w-4 h-4" />
            Click any card to flip and reveal details!
          </motion.p>
        </motion.div>

        {/* Stats Banner */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="grid grid-cols-3 gap-4 mb-6"
        >
          <Card className="bg-gradient-to-br from-blue-500/20 to-cyan-500/20 backdrop-blur-md border-blue-400/30 p-4 text-center">
            <div className="text-3xl font-bold text-blue-300">25</div>
            <div className="text-sm text-gray-300">Years</div>
          </Card>
          <Card className="bg-gradient-to-br from-purple-500/20 to-pink-500/20 backdrop-blur-md border-purple-400/30 p-4 text-center">
            <div className="text-3xl font-bold text-purple-300">3000+</div>
            <div className="text-sm text-gray-300">Experiments</div>
          </Card>
          <Card className="bg-gradient-to-br from-green-500/20 to-emerald-500/20 backdrop-blur-md border-green-400/30 p-4 text-center">
            <div className="text-3xl font-bold text-green-300">Billions</div>
            <div className="text-sm text-gray-300">People Helped</div>
          </Card>
        </motion.div>

        {/* 3D Flip Cards Grid */}
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6 mb-8">
          {benefits.map((benefit, index) => (
            <FlipCard key={benefit.title} benefit={benefit} index={index} />
          ))}
        </div>

        {/* Fun Footer */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
          className="text-center"
        >
          <Card className="bg-gradient-to-r from-yellow-600/20 to-orange-600/20 backdrop-blur-md border-yellow-400/30 p-6">
            <div className="flex items-center justify-center gap-3 mb-3">
              <Sparkles className="w-6 h-6 text-yellow-400" />
              <h2 className="text-2xl font-bold text-white">
                The Big Picture
              </h2>
              <Sparkles className="w-6 h-6 text-yellow-400" />
            </div>
            <p className="text-lg text-white mb-4">
              Every experiment on ISS makes life better on Earth! 🌍
            </p>
            <div className="flex flex-wrap justify-center gap-3 mb-4">
              <Badge className="bg-red-500/30 text-red-200 border-red-400/30 px-4 py-2">
                <Heart className="w-4 h-4 mr-1 inline" />
                Better Health
              </Badge>
              <Badge className="bg-green-500/30 text-green-200 border-green-400/30 px-4 py-2">
                <Zap className="w-4 h-4 mr-1 inline" />
                Cool Tech
              </Badge>
              <Badge className="bg-blue-500/30 text-blue-200 border-blue-400/30 px-4 py-2">
                <Star className="w-4 h-4 mr-1 inline" />
                Safer Planet
              </Badge>
            </div>
            <Button
              onClick={onBack}
              className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3"
            >
              Let's Explore! 🚀
            </Button>
          </Card>
        </motion.div>
      </div>
    </div>
  );
}