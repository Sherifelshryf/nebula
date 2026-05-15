import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowLeft, Users, Droplets, Rocket, Waves } from 'lucide-react';

interface WeightlessnessEducationProps {
  onBack: () => void;
}

const experiences = [
  {
    id: 'spacewalk',
    title: 'Spacewalk (EVA)',
    description: 'Experience what it\'s like to work outside the ISS in the vacuum of space',
    icon: Rocket,
    image: "https://images.unsplash.com/photo-1614727187346-ec3a009092b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc3Ryb25hdXQlMjBzcGFjZXdhbGt8ZW58MXx8fHwxNzU5MTQ2MjI1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    details: {
      duration: '6-8 hours',
      preparation: '4+ hours',
      challenges: ['No gravity', 'Limited mobility', 'Tool management', 'Communication delays']
    }
  },
  {
    id: 'nbl',
    title: 'Neutral Buoyancy Lab',
    description: 'Train underwater to simulate weightlessness conditions',
    icon: Waves,
    image: "https://images.unsplash.com/photo-1614727187346-ec3a009092b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc3Ryb25hdXQlMjBzcGFjZXdhbGt8ZW58MXx8fHwxNzU5MTQ2MjI1fDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    details: {
      duration: '6+ hours training',
      preparation: '2 hours suiting up',
      challenges: ['Water resistance', 'Breathing underwater', 'Precise movements', 'Tool manipulation']
    }
  },
  {
    id: 'microgravity',
    title: 'Life in Microgravity',
    description: 'Daily activities become challenging when there\'s no up or down',
    icon: Users,
    image: "https://images.unsplash.com/photo-1672011123326-444f4b0b7180?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjZSUyMHN0YXRpb24lMjBlYXJ0aCUyMG9yYml0fGVufDF8fHx8MTc1OTEzODQxOXww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    details: {
      duration: 'Continuous adaptation',
      preparation: 'Months of training',
      challenges: ['Eating', 'Sleeping', 'Exercise', 'Using the bathroom']
    }
  }
];

const weightlessEffects = [
  {
    title: 'Fluid Behavior',
    description: 'Liquids form perfect spheres and float freely',
    icon: Droplets,
    simulation: 'bubble'
  },
  {
    title: 'Body Changes',
    description: 'Bones lose density, muscles weaken without gravity',
    icon: Users,
    simulation: 'body'
  },
  {
    title: 'Movement',
    description: 'Push off walls to move, everything requires anchoring',
    icon: Rocket,
    simulation: 'movement'
  }
];

export function WeightlessnessEducation({ onBack }: WeightlessnessEducationProps) {
  const [selectedExperience, setSelectedExperience] = useState('spacewalk');
  const [activeSimulation, setActiveSimulation] = useState<string | null>(null);
  const [floatingObjects, setFloatingObjects] = useState<Array<{id: number, x: number, y: number}>>([]);

  const currentExperience = experiences.find(exp => exp.id === selectedExperience)!;

  const startFloatingSimulation = () => {
    const objects = Array.from({ length: 8 }, (_, i) => ({
      id: i,
      x: Math.random() * 80 + 10,
      y: Math.random() * 60 + 20
    }));
    setFloatingObjects(objects);
    setActiveSimulation('movement');
    
    setTimeout(() => {
      setActiveSimulation(null);
      setFloatingObjects([]);
    }, 5000);
  };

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
          <h1 className="text-3xl font-bold text-white">Experience Weightlessness</h1>
          <p className="text-gray-300">Understand life and work without gravity</p>
        </div>
        
        <Button
          onClick={startFloatingSimulation}
          className="bg-gradient-to-r from-orange-500 to-red-600 hover:from-orange-600 hover:to-red-700 text-white"
        >
          <Rocket className="w-4 h-4 mr-2" />
          Float Simulation
        </Button>
      </motion.div>

      {/* Experience Selection */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="max-w-6xl mx-auto mb-8"
      >
        <div className="grid md:grid-cols-3 gap-4">
          {experiences.map((experience) => (
            <motion.div
              key={experience.id}
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.98 }}
            >
              <Card 
                className={`p-6 cursor-pointer transition-all ${
                  selectedExperience === experience.id
                    ? 'bg-orange-500/20 border-orange-400/50'
                    : 'bg-white/10 border-white/20 hover:bg-white/15'
                }`}
                onClick={() => setSelectedExperience(experience.id)}
              >
                <div className="text-center">
                  <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
                    selectedExperience === experience.id
                      ? 'bg-orange-500'
                      : 'bg-white/20'
                  }`}>
                    <experience.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-white font-bold mb-2">{experience.title}</h3>
                  <p className="text-gray-300 text-sm">{experience.description}</p>
                </div>
              </Card>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Main Experience View */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="max-w-6xl mx-auto mb-8"
      >
        <Card className="p-0 bg-white/10 backdrop-blur-md border-white/20 overflow-hidden">
          <div className="grid md:grid-cols-2">
            <div className="relative">
              <ImageWithFallback
                src={currentExperience.image}
                alt={currentExperience.title}
                className="w-full h-80 object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
              <Badge className="absolute top-4 left-4 bg-orange-500 text-white">
                {currentExperience.title}
              </Badge>
            </div>
            
            <div className="p-8">
              <h2 className="text-2xl font-bold text-white mb-4">{currentExperience.title}</h2>
              <p className="text-gray-300 mb-6">{currentExperience.description}</p>
              
              <div className="space-y-4">
                <div className="flex items-center gap-3">
                  <Badge variant="outline" className="border-blue-400 text-blue-400">
                    Duration
                  </Badge>
                  <span className="text-white">{currentExperience.details.duration}</span>
                </div>
                
                <div className="flex items-center gap-3">
                  <Badge variant="outline" className="border-green-400 text-green-400">
                    Prep Time
                  </Badge>
                  <span className="text-white">{currentExperience.details.preparation}</span>
                </div>
                
                <div>
                  <Badge variant="outline" className="border-yellow-400 text-yellow-400 mb-2">
                    Challenges
                  </Badge>
                  <div className="grid grid-cols-2 gap-2">
                    {currentExperience.details.challenges.map((challenge, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-white/10 text-white text-sm rounded-full"
                      >
                        {challenge}
                      </span>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Weightlessness Effects */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.6 }}
        className="max-w-6xl mx-auto mb-8"
      >
        <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            Effects of Weightlessness
          </h2>
          
          <div className="grid md:grid-cols-3 gap-6">
            {weightlessEffects.map((effect, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.1 * index }}
                className="text-center"
              >
                <div className="w-20 h-20 mx-auto mb-4 bg-gradient-to-r from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <effect.icon className="w-10 h-10 text-white" />
                </div>
                <h3 className="text-white font-bold mb-2">{effect.title}</h3>
                <p className="text-gray-300 text-sm">{effect.description}</p>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Interactive Floating Simulation */}
      {activeSimulation && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
        >
          <Card className="p-8 bg-black/80 backdrop-blur-md border-white/20 max-w-4xl w-full mx-4">
            <div className="text-center mb-6">
              <h3 className="text-2xl font-bold text-white mb-2">🚀 Zero Gravity Simulation</h3>
              <p className="text-gray-300">
                Watch how objects float and move in microgravity!
              </p>
            </div>
            
            <div className="relative h-80 bg-gradient-to-b from-purple-900/30 to-black rounded-lg overflow-hidden">
              {floatingObjects.map((obj) => (
                <motion.div
                  key={obj.id}
                  className="absolute w-6 h-6 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full"
                  initial={{ x: `${obj.x}%`, y: `${obj.y}%` }}
                  animate={{
                    x: [`${obj.x}%`, `${(obj.x + 30) % 100}%`, `${obj.x}%`],
                    y: [`${obj.y}%`, `${(obj.y + 20) % 80}%`, `${obj.y}%`],
                    rotate: [0, 360, 720]
                  }}
                  transition={{
                    duration: 4 + Math.random() * 2,
                    repeat: Infinity,
                    ease: "linear"
                  }}
                />
              ))}
              
              {/* Floating astronaut simulation */}
              <motion.div
                className="absolute w-12 h-12 bg-white rounded-full flex items-center justify-center"
                initial={{ x: '10%', y: '50%' }}
                animate={{
                  x: ['10%', '80%', '10%'],
                  y: ['50%', '20%', '80%', '50%'],
                  rotate: [0, 180, 360]
                }}
                transition={{
                  duration: 5,
                  repeat: Infinity,
                  ease: "easeInOut"
                }}
              >
                <Rocket className="w-6 h-6 text-black" />
              </motion.div>
            </div>
            
            <p className="text-center text-gray-300 text-sm mt-4">
              In space, there's no air resistance and no gravity to pull objects down!
            </p>
          </Card>
        </motion.div>
      )}

      {/* Benefits Section */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8 }}
        className="max-w-6xl mx-auto"
      >
        <Card className="p-8 bg-gradient-to-r from-orange-500/20 to-red-500/20 backdrop-blur-md border-orange-400/30">
          <h2 className="text-2xl font-bold text-white mb-6 text-center">
            🌍 How Weightlessness Research Benefits Earth
          </h2>
          
          <div className="grid md:grid-cols-2 gap-8">
            <div>
              <h3 className="text-white font-bold text-lg mb-4">Medical Advances</h3>
              <ul className="text-gray-300 space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1">✓</span>
                  <span>Bone density research helps treat osteoporosis</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1">✓</span>
                  <span>Muscle atrophy studies improve rehabilitation</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1">✓</span>
                  <span>Fluid shifts research aids heart disease treatment</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-green-400 mt-1">✓</span>
                  <span>Balance studies help elderly fall prevention</span>
                </li>
              </ul>
            </div>
            
            <div>
              <h3 className="text-white font-bold text-lg mb-4">Technology Development</h3>
              <ul className="text-gray-300 space-y-2">
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">✓</span>
                  <span>Robotic arm technology for surgeries</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">✓</span>
                  <span>Life support systems for extreme environments</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">✓</span>
                  <span>Materials science in manufacturing</span>
                </li>
                <li className="flex items-start gap-2">
                  <span className="text-blue-400 mt-1">✓</span>
                  <span>Remote operation capabilities</span>
                </li>
              </ul>
            </div>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}