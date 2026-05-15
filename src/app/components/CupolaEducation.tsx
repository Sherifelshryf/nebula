import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowLeft, Eye, Camera, Globe, Satellite } from 'lucide-react';

interface CupolaEducationProps {
  onBack: () => void;
}

const earthViews = [
  {
    id: 1,
    title: "The Blue Marble",
    image: "https://images.unsplash.com/photo-1632395627760-72e6eca7f9c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlYXJ0aCUyMGZyb20lMjBzcGFjZSUyMGJsdWUlMjBtYXJibGV8ZW58MXx8fHwxNzU5MjQ2MDcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Our beautiful home planet as seen from the ISS Cupola. Notice the thin blue line of our atmosphere protecting all life.",
    coordinates: "0°N, 0°W",
    features: ["Atmosphere", "Oceans", "Continents", "Cloud Formation"]
  },
  {
    id: 2,
    title: "City Lights at Night",
    image: "https://images.unsplash.com/photo-1632395627760-72e6eca7f9c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlYXJ0aCUyMGZyb20lMjBzcGFjZSUyMGJsdWUlMjBtYXJibGV8ZW58MXx8fHwxNzU5MjQ2MDcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Urban areas glow brilliantly at night, showing human civilization from space. This helps scientists study population density and energy usage.",
    coordinates: "Various Global Cities",
    features: ["Light Pollution", "Urban Areas", "Energy Patterns", "Human Activity"]
  },
  {
    id: 3,
    title: "Weather Patterns",
    image: "https://images.unsplash.com/photo-1632395627760-72e6eca7f9c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlYXJ0aCUyMGZyb20lMjBzcGFjZSUyMGJsdWUlMjBtYXJibGV8ZW58MXx8fHwxNzU5MjQ2MDcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Massive storm systems and cloud formations are clearly visible from the ISS, helping meteorologists track and predict weather.",
    coordinates: "Global Weather Systems",
    features: ["Storm Tracking", "Cloud Formation", "Climate Monitoring", "Hurricane Patterns"]
  }
];

const cupolaFacts = [
  {
    icon: Eye,
    title: "360° View",
    description: "The Cupola has 7 windows providing a complete view of Earth and space operations."
  },
  {
    icon: Camera,
    title: "Photography Hub",
    description: "Over 3 million photos of Earth have been taken from the Cupola since 2010."
  },
  {
    icon: Globe,
    title: "Earth Science",
    description: "Astronauts use the Cupola to monitor climate change, natural disasters, and environmental patterns."
  },
  {
    icon: Satellite,
    title: "Spacecraft Operations",
    description: "The Cupola is used to guide visiting spacecraft and monitor spacewalks."
  }
];

export function CupolaEducation({ onBack }: CupolaEducationProps) {
  const [selectedView, setSelectedView] = useState(0);
  const [showInteractive, setShowInteractive] = useState(false);

  const currentView = earthViews[selectedView];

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
          <h1 className="text-3xl font-bold text-white">ISS Cupola Experience</h1>
          <p className="text-gray-300">See Earth through an astronaut's eyes</p>
        </div>
        
        <Button
          onClick={() => setShowInteractive(!showInteractive)}
          className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
        >
          <Eye className="w-4 h-4 mr-2" />
          {showInteractive ? 'Facts' : 'Interactive'}
        </Button>
      </motion.div>

      {!showInteractive ? (
        <>
          {/* Main Earth View */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="max-w-6xl mx-auto mb-8"
          >
            <Card className="p-0 bg-white/10 backdrop-blur-md border-white/20 overflow-hidden">
              <div className="relative">
                <ImageWithFallback
                  src={currentView.image}
                  alt={currentView.title}
                  className="w-full h-96 object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-6 left-6 text-white">
                  <h2 className="text-3xl font-bold mb-2">{currentView.title}</h2>
                  <p className="text-gray-200 text-lg max-w-2xl">
                    {currentView.description}
                  </p>
                  <p className="text-gray-300 mt-2">📍 {currentView.coordinates}</p>
                </div>
              </div>
            </Card>
          </motion.div>

          {/* View Selection */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="max-w-6xl mx-auto mb-8"
          >
            <div className="grid md:grid-cols-3 gap-4">
              {earthViews.map((view, index) => (
                <motion.div
                  key={view.id}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                >
                  <Card 
                    className={`p-4 cursor-pointer transition-all ${
                      selectedView === index
                        ? 'bg-blue-500/20 border-blue-400/50'
                        : 'bg-white/10 border-white/20 hover:bg-white/15'
                    }`}
                    onClick={() => setSelectedView(index)}
                  >
                    <ImageWithFallback
                      src={view.image}
                      alt={view.title}
                      className="w-full h-24 object-cover rounded mb-3"
                    />
                    <h3 className="text-white font-semibold mb-2">{view.title}</h3>
                    <div className="flex flex-wrap gap-1">
                      {view.features.map((feature, i) => (
                        <span
                          key={i}
                          className="px-2 py-1 bg-white/20 text-white text-xs rounded"
                        >
                          {feature}
                        </span>
                      ))}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Earth Benefits Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="max-w-6xl mx-auto"
          >
            <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20">
              <h2 className="text-2xl font-bold text-white mb-6 text-center">
                How Earth Observation Benefits Humanity
              </h2>
              
              <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
                {cupolaFacts.map((fact, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 * index }}
                    className="text-center"
                  >
                    <div className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-green-500 rounded-full flex items-center justify-center">
                      <fact.icon className="w-8 h-8 text-white" />
                    </div>
                    <h3 className="text-white font-semibold mb-2">{fact.title}</h3>
                    <p className="text-gray-300 text-sm">{fact.description}</p>
                  </motion.div>
                ))}
              </div>

              <div className="mt-8 p-6 bg-gradient-to-r from-blue-500/20 to-green-500/20 rounded-lg border border-blue-400/30">
                <h3 className="text-white font-bold text-lg mb-3">
                  🌍 Real-World Applications
                </h3>
                <div className="grid md:grid-cols-2 gap-4 text-gray-300">
                  <div>
                    <h4 className="text-white font-medium mb-2">Climate Research:</h4>
                    <ul className="text-sm space-y-1">
                      <li>• Tracking ice sheet changes</li>
                      <li>• Monitoring deforestation</li>
                      <li>• Studying ocean currents</li>
                    </ul>
                  </div>
                  <div>
                    <h4 className="text-white font-medium mb-2">Disaster Response:</h4>
                    <ul className="text-sm space-y-1">
                      <li>• Hurricane tracking</li>
                      <li>• Wildfire monitoring</li>
                      <li>• Earthquake damage assessment</li>
                    </ul>
                  </div>
                </div>
              </div>
            </Card>
          </motion.div>
        </>
      ) : (
        /* Interactive Experience */
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-w-4xl mx-auto"
        >
          <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-4">🛰️ Interactive Cupola View</h2>
              <p className="text-gray-300">
                Click on different areas to explore what astronauts see and study from the ISS
              </p>
            </div>

            <div className="relative bg-gradient-to-b from-black via-purple-900/30 to-blue-900/30 rounded-lg p-8 h-96">
              {/* Earth Simulation */}
              <motion.div
                className="absolute bottom-0 left-1/2 transform -translate-x-1/2 w-64 h-64 bg-gradient-to-b from-blue-400 to-green-500 rounded-full cursor-pointer"
                whileHover={{ scale: 1.05 }}
                animate={{ 
                  rotate: 360,
                }}
                transition={{ 
                  rotate: { duration: 30, repeat: Infinity, ease: "linear" }
                }}
                onClick={() => setSelectedView((prev) => (prev + 1) % earthViews.length)}
              >
                <div className="absolute inset-4 bg-white/20 rounded-full opacity-60" />
                <div className="absolute top-8 left-8 w-8 h-8 bg-green-600 rounded-full opacity-80" />
                <div className="absolute top-16 right-12 w-12 h-6 bg-yellow-600 rounded-full opacity-60" />
                <div className="absolute bottom-12 left-16 w-6 h-6 bg-brown-600 rounded-full opacity-70" />
              </motion.div>

              {/* Stars */}
              {Array.from({ length: 20 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="absolute w-1 h-1 bg-white rounded-full"
                  style={{
                    left: `${Math.random() * 100}%`,
                    top: `${Math.random() * 60}%`,
                  }}
                  animate={{
                    opacity: [0.3, 1, 0.3],
                  }}
                  transition={{
                    duration: Math.random() * 3 + 1,
                    repeat: Infinity,
                    delay: Math.random() * 2,
                  }}
                />
              ))}

              {/* Interactive Hotspots */}
              <motion.div
                className="absolute top-16 right-16 w-6 h-6 bg-yellow-400 rounded-full cursor-pointer shadow-lg"
                whileHover={{ scale: 1.2 }}
                onClick={() => alert("☀️ The Sun provides energy for all life on Earth and powers the ISS solar panels!")}
              />

              <motion.div
                className="absolute top-32 left-16 w-4 h-4 bg-gray-300 rounded-full cursor-pointer"
                whileHover={{ scale: 1.3 }}
                onClick={() => alert("🌙 The Moon affects Earth's tides and serves as a stepping stone for future deep space missions!")}
              />

              <div className="absolute bottom-4 left-4 text-white text-sm">
                <p>🖱️ Click on Earth, Sun, or Moon to learn more!</p>
              </div>
            </div>

            <div className="mt-6 text-center">
              <Button
                onClick={() => setShowInteractive(false)}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
              >
                View Real Earth Images
              </Button>
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
}