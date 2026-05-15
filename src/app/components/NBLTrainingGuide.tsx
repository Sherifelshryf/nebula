import { motion } from 'motion/react';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { 
  Waves, 
  Weight, 
  Settings, 
  Target, 
  Users, 
  Gauge, 
  Navigation, 
  Zap,
  ArrowLeft,
  Info,
  BookOpen,
  Lightbulb
} from 'lucide-react';

interface NBLTrainingGuideProps {
  onBack: () => void;
  onStartTraining: () => void;
}

export function NBLTrainingGuide({ onBack, onStartTraining }: NBLTrainingGuideProps) {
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
          <h1 className="text-3xl font-bold text-white">🏊‍♂️ NBL Physics Training Guide</h1>
          <p className="text-gray-300">Master Underwater EVA Simulation</p>
        </div>
        
        <Button
          onClick={onStartTraining}
          className="bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white px-6 py-2"
        >
          Start Training
        </Button>
      </motion.div>

      <div className="max-w-6xl mx-auto space-y-6">
        {/* Introduction */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="p-8 bg-gradient-to-r from-blue-500/20 to-cyan-500/20 backdrop-blur-md border-blue-400/30">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-cyan-500 rounded-full flex items-center justify-center">
                <Waves className="w-8 h-8 text-white" />
              </div>
              <div>
                <h2 className="text-2xl font-bold text-white mb-4">Advanced Physics Simulation</h2>
                <p className="text-gray-300 text-lg leading-relaxed">
                  Experience NASA's Neutral Buoyancy Laboratory like never before with our realistic physics simulation. 
                  This training module uses advanced algorithms to simulate real underwater conditions, including buoyancy forces, 
                  water resistance, and the unique challenges of performing complex tasks while submerged in a spacesuit.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Physics Principles */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid md:grid-cols-2 gap-6"
        >
          <Card className="p-6 bg-white/10 backdrop-blur-md border-white/20">
            <div className="flex items-center gap-3 mb-4">
              <Weight className="w-6 h-6 text-yellow-400" />
              <h3 className="text-xl font-bold text-white">Buoyancy Physics</h3>
            </div>
            <div className="space-y-3 text-gray-300">
              <p>Our simulation implements Archimedes' principle:</p>
              <div className="bg-slate-800/50 p-3 rounded-lg font-mono text-sm">
                Buoyant Force = ρ × V × g
              </div>
              <ul className="space-y-2 text-sm">
                <li>• <strong>ρ</strong> = Water density (1000 kg/m³)</li>
                <li>• <strong>V</strong> = Displaced volume (suit + ballast)</li>
                <li>• <strong>g</strong> = Gravitational acceleration</li>
              </ul>
              <p className="text-xs">
                Adjust ballast weight to achieve neutral buoyancy where buoyant force equals total weight.
              </p>
            </div>
          </Card>

          <Card className="p-6 bg-white/10 backdrop-blur-md border-white/20">
            <div className="flex items-center gap-3 mb-4">
              <Zap className="w-6 h-6 text-purple-400" />
              <h3 className="text-xl font-bold text-white">Water Resistance</h3>
            </div>
            <div className="space-y-3 text-gray-300">
              <p>Drag forces oppose movement through water:</p>
              <div className="bg-slate-800/50 p-3 rounded-lg font-mono text-sm">
                Drag = 0.5 × Cd × ρ × v²
              </div>
              <ul className="space-y-2 text-sm">
                <li>• <strong>Cd</strong> = Drag coefficient (suit-dependent)</li>
                <li>• <strong>v²</strong> = Velocity squared</li>
                <li>• Higher speeds = exponentially more resistance</li>
              </ul>
              <p className="text-xs">
                Different spacesuits have varying drag coefficients affecting maneuverability.
              </p>
            </div>
          </Card>
        </motion.div>

        {/* Suit Characteristics */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20">
            <h3 className="text-2xl font-bold text-white mb-6 flex items-center gap-3">
              <Users className="w-6 h-6" />
              Spacesuit Characteristics
            </h3>
            
            <div className="grid md:grid-cols-3 gap-6">
              {/* EMU */}
              <div className="bg-gradient-to-br from-gray-500/20 to-gray-600/20 p-6 rounded-lg border border-gray-400/30">
                <div className="w-12 h-12 bg-gradient-to-r from-white to-gray-300 rounded-full mb-4 flex items-center justify-center">
                  <Users className="w-6 h-6 text-gray-700" />
                </div>
                <h4 className="text-white font-bold mb-2">EMU (Legacy)</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Weight:</span>
                    <span className="text-white">113 kg</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Mobility:</span>
                    <Badge className="bg-yellow-500 text-black text-xs">7/10</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Drag Coeff:</span>
                    <span className="text-white">0.8</span>
                  </div>
                </div>
                <p className="text-gray-300 text-xs mt-3">
                  Established workhorse with proven reliability but limited mobility.
                </p>
              </div>

              {/* Orlan */}
              <div className="bg-gradient-to-br from-blue-500/20 to-blue-600/20 p-6 rounded-lg border border-blue-400/30">
                <div className="w-12 h-12 bg-gradient-to-r from-blue-400 to-blue-600 rounded-full mb-4 flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-white font-bold mb-2">Orlan MKS</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Weight:</span>
                    <span className="text-white">112 kg</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Mobility:</span>
                    <Badge className="bg-green-500 text-white text-xs">8/10</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Drag Coeff:</span>
                    <span className="text-white">0.75</span>
                  </div>
                </div>
                <p className="text-gray-300 text-xs mt-3">
                  Russian design with rear-entry system offering improved maneuverability.
                </p>
              </div>

              {/* xEMU */}
              <div className="bg-gradient-to-br from-orange-500/20 to-red-500/20 p-6 rounded-lg border border-orange-400/30">
                <div className="w-12 h-12 bg-gradient-to-r from-orange-400 to-red-500 rounded-full mb-4 flex items-center justify-center">
                  <Users className="w-6 h-6 text-white" />
                </div>
                <h4 className="text-white font-bold mb-2">xEMU (Next-Gen)</h4>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-400">Weight:</span>
                    <span className="text-white">64 kg</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Mobility:</span>
                    <Badge className="bg-green-500 text-white text-xs">9/10</Badge>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-400">Drag Coeff:</span>
                    <span className="text-white">0.6</span>
                  </div>
                </div>
                <p className="text-gray-300 text-xs mt-3">
                  Future-ready design optimized for enhanced mobility and reduced weight.
                </p>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Controls Guide */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
          className="grid md:grid-cols-2 gap-6"
        >
          <Card className="p-6 bg-white/10 backdrop-blur-md border-white/20">
            <div className="flex items-center gap-3 mb-4">
              <Navigation className="w-6 h-6 text-green-400" />
              <h3 className="text-xl font-bold text-white">Movement Controls</h3>
            </div>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-slate-800/50 p-2 rounded text-center">
                  <div className="text-white font-mono">W / ↑</div>
                  <div className="text-gray-400 text-xs">Forward Thrust</div>
                </div>
                <div className="bg-slate-800/50 p-2 rounded text-center">
                  <div className="text-white font-mono">S / ↓</div>
                  <div className="text-gray-400 text-xs">Backward Thrust</div>
                </div>
                <div className="bg-slate-800/50 p-2 rounded text-center">
                  <div className="text-white font-mono">A / ←</div>
                  <div className="text-gray-400 text-xs">Left Thrust</div>
                </div>
                <div className="bg-slate-800/50 p-2 rounded text-center">
                  <div className="text-white font-mono">D / →</div>
                  <div className="text-gray-400 text-xs">Right Thrust</div>
                </div>
              </div>
            </div>
          </Card>

          <Card className="p-6 bg-white/10 backdrop-blur-md border-white/20">
            <div className="flex items-center gap-3 mb-4">
              <Settings className="w-6 h-6 text-blue-400" />
              <h3 className="text-xl font-bold text-white">Advanced Controls</h3>
            </div>
            <div className="space-y-3">
              <div className="grid grid-cols-2 gap-3 text-sm">
                <div className="bg-slate-800/50 p-2 rounded text-center">
                  <div className="text-white font-mono">Q / E</div>
                  <div className="text-gray-400 text-xs">Rotate Left/Right</div>
                </div>
                <div className="bg-slate-800/50 p-2 rounded text-center">
                  <div className="text-white font-mono">Space</div>
                  <div className="text-gray-400 text-xs">Ascend</div>
                </div>
                <div className="bg-slate-800/50 p-2 rounded text-center">
                  <div className="text-white font-mono">Shift</div>
                  <div className="text-gray-400 text-xs">Descend</div>
                </div>
                <div className="bg-slate-800/50 p-2 rounded text-center">
                  <div className="text-white font-mono">Slider</div>
                  <div className="text-gray-400 text-xs">Ballast Weight</div>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Training Objectives */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.5 }}
        >
          <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20">
            <div className="flex items-center gap-3 mb-6">
              <Target className="w-6 h-6 text-red-400" />
              <h3 className="text-2xl font-bold text-white">Training Objectives</h3>
            </div>
            
            <div className="grid md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <h4 className="text-white font-bold flex items-center gap-2">
                  <Info className="w-4 h-4" />
                  Primary Goals
                </h4>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                    <span>Achieve and maintain neutral buoyancy</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                    <span>Navigate to all target locations</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                    <span>Master 3D rotation and orientation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-blue-400 rounded-full mt-2 flex-shrink-0" />
                    <span>Demonstrate stable position holding</span>
                  </li>
                </ul>
              </div>
              
              <div className="space-y-4">
                <h4 className="text-white font-bold flex items-center gap-2">
                  <Lightbulb className="w-4 h-4" />
                  Success Tips
                </h4>
                <ul className="space-y-2 text-gray-300">
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0" />
                    <span>Fine-tune ballast weight for neutral buoyancy</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0" />
                    <span>Use gentle, controlled movements</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0" />
                    <span>Practice momentum conservation</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <div className="w-2 h-2 bg-yellow-400 rounded-full mt-2 flex-shrink-0" />
                    <span>Monitor stability score continuously</span>
                  </li>
                </ul>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Real-World Connection */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.6 }}
        >
          <Card className="p-8 bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-md border-green-400/30">
            <div className="flex items-start gap-6">
              <div className="w-16 h-16 bg-gradient-to-r from-green-500 to-emerald-500 rounded-full flex items-center justify-center flex-shrink-0">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <div>
                <h3 className="text-2xl font-bold text-white mb-4">Real-World Applications</h3>
                <p className="text-gray-300 mb-4 leading-relaxed">
                  This simulation mirrors actual NASA NBL training protocols used to prepare astronauts for spacewalks. 
                  The physics calculations and challenges you'll face are based on real underwater training scenarios 
                  that astronauts complete before their missions to the International Space Station.
                </p>
                <div className="flex flex-wrap gap-2">
                  <Badge className="bg-blue-500/20 text-blue-300">ISS EVA Preparation</Badge>
                  <Badge className="bg-purple-500/20 text-purple-300">Artemis Lunar Training</Badge>
                  <Badge className="bg-green-500/20 text-green-300">Emergency Procedures</Badge>
                  <Badge className="bg-orange-500/20 text-orange-300">Tool Operations</Badge>
                </div>
              </div>
            </div>
          </Card>
        </motion.div>

        {/* Start Training Button */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.7 }}
          className="text-center"
        >
          <Button
            onClick={onStartTraining}
            className="bg-gradient-to-r from-blue-500 to-cyan-600 hover:from-blue-600 hover:to-cyan-700 text-white px-12 py-4 text-lg font-bold"
          >
            🚀 Begin NBL Physics Training
          </Button>
          <p className="text-gray-400 mt-3 text-sm">
            Are you ready to experience NASA's underwater astronaut training?
          </p>
        </motion.div>
      </div>
    </div>
  );
}