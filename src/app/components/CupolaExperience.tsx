import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowLeft, Eye, AlertTriangle, CheckCircle, User, ArrowUp, ArrowDown, ArrowLeft as MoveLeft, ArrowRight, Wrench, Zap, Thermometer } from 'lucide-react';

interface CupolaExperienceProps {
  onBack: () => void;
  onComplete: (score: number) => void;
}

interface ISSLocation {
  id: string;
  name: string;
  x: number;
  y: number;
  description: string;
  problem: Problem | null;
  visited: boolean;
}

interface Problem {
  id: string;
  title: string;
  description: string;
  type: 'equipment' | 'resource' | 'science';
  severity: 'low' | 'medium' | 'high';
  solution: string;
  points: number;
  solved: boolean;
}

const earthViews = [
  {
    id: 1,
    title: "Hurricane Tracking",
    image: "https://images.unsplash.com/photo-1632395627760-72e6eca7f9c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlYXJ0aCUyMGZyb20lMjBzcGFjZSUyMGJsdWUlMjBtYXJibGV8ZW58MXx8fHwxNzU5MjQ2MDcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Monitoring a massive hurricane system approaching the Caribbean. This data helps predict landfall and save lives.",
    coordinates: "23°N, 80°W"
  },
  {
    id: 2,
    title: "Amazon Deforestation",
    image: "https://images.unsplash.com/photo-1632395627760-72e6eca7f9c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlYXJ0aCUyMGZyb20lMjBzcGFjZSUyMGJsdWUlMjBtYXJibGV8ZW58MXx8fHwxNzU5MjQ2MDcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Tracking illegal deforestation in the Amazon rainforest. Space-based monitoring is crucial for environmental protection.",
    coordinates: "3°S, 60°W"
  },
  {
    id: 3,
    title: "Urban Growth Patterns",
    image: "https://images.unsplash.com/photo-1632395627760-72e6eca7f9c7?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxlYXJ0aCUyMGZyb20lMjBzcGFjZSUyMGJsdWUlMjBtYXJibGV8ZW58MXx8fHwxNzU5MjQ2MDcwfDA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral",
    description: "Observing rapid urban expansion in developing regions. This data helps city planners create sustainable growth strategies.",
    coordinates: "28°N, 77°E"
  }
];

const issLocations: ISSLocation[] = [
  {
    id: 'cupola',
    name: 'Cupola Observatory',
    x: 50,
    y: 30,
    description: 'The seven-windowed observation dome',
    problem: null,
    visited: false
  },
  {
    id: 'columbus',
    name: 'Columbus Laboratory',
    x: 25,
    y: 45,
    description: 'European Space Agency research facility',
    problem: {
      id: 'cooling-failure',
      title: 'Cooling System Malfunction',
      description: 'The Columbus lab cooling system has failed, threatening sensitive experiments.',
      type: 'equipment',
      severity: 'high',
      solution: 'NASA engineers rerouted coolant flow through backup systems and performed EVA repairs within 48 hours.',
      points: 200,
      solved: false
    },
    visited: false
  },
  {
    id: 'destiny',
    name: 'Destiny Lab',
    x: 75,
    y: 35,
    description: 'US National Laboratory module',
    problem: {
      id: 'power-shortage',
      title: 'Power Distribution Issue',
      description: 'Critical experiments are losing power due to electrical system problems.',
      type: 'resource',
      severity: 'medium',
      solution: 'Ground control worked with crew to identify faulty circuit breakers and switch to redundant power systems.',
      points: 150,
      solved: false
    },
    visited: false
  },
  {
    id: 'kibo',
    name: 'Kibo Laboratory',
    x: 40,
    y: 65,
    description: 'Japanese Experiment Module',
    problem: {
      id: 'experiment-contamination',
      title: 'Protein Crystal Contamination',
      description: 'A protein crystallization experiment has been contaminated, threatening months of research.',
      type: 'science',
      severity: 'low',
      solution: 'Scientists redesigned the experiment protocol and crew implemented new containment procedures.',
      points: 100,
      solved: false
    },
    visited: false
  },
  {
    id: 'unity',
    name: 'Unity Node',
    x: 50,
    y: 50,
    description: 'Central connecting hub',
    problem: null,
    visited: false
  }
];

export function CupolaExperience({ onBack, onComplete }: CupolaExperienceProps) {
  const [avatarPosition, setAvatarPosition] = useState({ x: 50, y: 50 }); // Start at Unity
  const [currentLocation, setCurrentLocation] = useState<ISSLocation | null>(null);
  const [locations, setLocations] = useState<ISSLocation[]>(issLocations);
  const [selectedEarthView, setSelectedEarthView] = useState(0);
  const [score, setScore] = useState(0);
  const [showProblemModal, setShowProblemModal] = useState(false);
  const [activeProblem, setActiveProblem] = useState<Problem | null>(null);

  const moveAvatar = (direction: 'up' | 'down' | 'left' | 'right') => {
    setAvatarPosition(prev => {
      const newPos = { ...prev };
      const moveDistance = 15;
      
      switch (direction) {
        case 'up':
          newPos.y = Math.max(20, prev.y - moveDistance);
          break;
        case 'down':
          newPos.y = Math.min(80, prev.y + moveDistance);
          break;
        case 'left':
          newPos.x = Math.max(15, prev.x - moveDistance);
          break;
        case 'right':
          newPos.x = Math.min(85, prev.x + moveDistance);
          break;
      }
      
      // Check if avatar is near any location
      const nearbyLocation = locations.find(loc => 
        Math.abs(loc.x - newPos.x) < 10 && Math.abs(loc.y - newPos.y) < 10
      );
      
      if (nearbyLocation && nearbyLocation.id !== currentLocation?.id) {
        setCurrentLocation(nearbyLocation);
        
        // Mark location as visited
        setLocations(prev => prev.map(loc => 
          loc.id === nearbyLocation.id ? { ...loc, visited: true } : loc
        ));
        
        // Show problem if location has one
        if (nearbyLocation.problem && !nearbyLocation.problem.solved) {
          setActiveProblem(nearbyLocation.problem);
          setShowProblemModal(true);
        }
      }
      
      return newPos;
    });
  };

  const solveProblem = (problemId: string) => {
    setLocations(prev => prev.map(loc => ({
      ...loc,
      problem: loc.problem?.id === problemId 
        ? { ...loc.problem, solved: true }
        : loc.problem
    })));
    
    const problem = activeProblem;
    if (problem) {
      const newScore = score + problem.points;
      setScore(newScore);
      
      // Check if all problems are solved
      const allProblemsSolved = locations.every(loc => 
        !loc.problem || loc.problem.solved || loc.problem.id === problemId
      );
      
      if (allProblemsSolved) {
        setTimeout(() => onComplete(newScore), 2000);
      }
    }
    
    setShowProblemModal(false);
    setActiveProblem(null);
  };

  const getProblemIcon = (type: string) => {
    switch (type) {
      case 'equipment': return Wrench;
      case 'resource': return Zap;
      case 'science': return Eye;
      default: return AlertTriangle;
    }
  };

  const getSeverityColor = (severity: string) => {
    switch (severity) {
      case 'high': return 'bg-red-500';
      case 'medium': return 'bg-yellow-500';
      case 'low': return 'bg-blue-500';
      default: return 'bg-gray-500';
    }
  };

  const allProblemsSolved = locations.every(loc => !loc.problem || loc.problem.solved);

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
          <h1 className="text-3xl font-bold text-white">Cupola Experience 🌍</h1>
          <p className="text-gray-300">Navigate the ISS and solve mission-critical problems</p>
        </div>
        
        <div className="text-right">
          <Badge className="bg-green-500 text-white mb-2 px-4 py-2">
            Score: {score}
          </Badge>
          <div className="text-gray-300 text-sm">
            Problems Solved: {locations.filter(loc => loc.problem?.solved).length}/3
          </div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-8">
        {/* ISS Navigation */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
          >
            <Card className="p-6 bg-white/10 backdrop-blur-md border-white/20">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-xl font-bold text-white">ISS Station Navigation</h3>
                
                {/* Movement Controls */}
                <div className="grid grid-cols-3 gap-1">
                  <div></div>
                  <Button
                    onClick={() => moveAvatar('up')}
                    size="sm"
                    className="bg-blue-500 hover:bg-blue-600 text-white p-2"
                  >
                    <ArrowUp className="w-4 h-4" />
                  </Button>
                  <div></div>
                  
                  <Button
                    onClick={() => moveAvatar('left')}
                    size="sm"
                    className="bg-blue-500 hover:bg-blue-600 text-white p-2"
                  >
                    <MoveLeft className="w-4 h-4" />
                  </Button>
                  <div className="flex items-center justify-center">
                    <User className="w-4 h-4 text-blue-400" />
                  </div>
                  <Button
                    onClick={() => moveAvatar('right')}
                    size="sm"
                    className="bg-blue-500 hover:bg-blue-600 text-white p-2"
                  >
                    <ArrowRight className="w-4 h-4" />
                  </Button>
                  
                  <div></div>
                  <Button
                    onClick={() => moveAvatar('down')}
                    size="sm"
                    className="bg-blue-500 hover:bg-blue-600 text-white p-2"
                  >
                    <ArrowDown className="w-4 h-4" />
                  </Button>
                  <div></div>
                </div>
              </div>
              
              {/* ISS Layout */}
              <div className="relative h-96 bg-gradient-to-b from-black via-gray-900 to-black rounded-lg overflow-hidden border border-white/20">
                {/* Station locations */}
                {locations.map((location) => (
                  <motion.div
                    key={location.id}
                    className={`absolute w-8 h-8 rounded-full border-2 flex items-center justify-center ${
                      location.problem && !location.problem.solved
                        ? 'bg-red-500 border-red-300 animate-pulse'
                        : location.visited
                        ? 'bg-green-500 border-green-300'
                        : 'bg-blue-500 border-blue-300'
                    }`}
                    style={{
                      left: `${location.x}%`,
                      top: `${location.y}%`,
                      transform: 'translate(-50%, -50%)'
                    }}
                    whileHover={{ scale: 1.2 }}
                  >
                    {location.problem && !location.problem.solved ? (
                      <AlertTriangle className="w-4 h-4 text-white" />
                    ) : location.visited ? (
                      <CheckCircle className="w-4 h-4 text-white" />
                    ) : (
                      <Eye className="w-4 h-4 text-white" />
                    )}
                  </motion.div>
                ))}
                
                {/* Avatar */}
                <motion.div
                  className="absolute w-6 h-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full border-2 border-white flex items-center justify-center"
                  style={{
                    left: `${avatarPosition.x}%`,
                    top: `${avatarPosition.y}%`,
                    transform: 'translate(-50%, -50%)'
                  }}
                  animate={{
                    scale: [1, 1.1, 1],
                  }}
                  transition={{
                    duration: 2,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  <User className="w-3 h-3 text-white" />
                </motion.div>
                
                {/* Connection lines */}
                <svg className="absolute inset-0 w-full h-full pointer-events-none">
                  {locations.map((location, index) => (
                    <motion.line
                      key={index}
                      x1="50%"
                      y1="50%"
                      x2={`${location.x}%`}
                      y2={`${location.y}%`}
                      stroke="rgba(255, 255, 255, 0.2)"
                      strokeWidth="1"
                      strokeDasharray="3,3"
                    />
                  ))}
                </svg>
              </div>
              
              {/* Location Legend */}
              <div className="mt-4 grid grid-cols-2 md:grid-cols-3 gap-2 text-xs">
                {locations.map((location) => (
                  <div
                    key={location.id}
                    className={`flex items-center gap-2 p-2 rounded ${
                      currentLocation?.id === location.id
                        ? 'bg-blue-500/20 border border-blue-400/50'
                        : 'bg-white/10'
                    }`}
                  >
                    <div
                      className={`w-3 h-3 rounded-full ${
                        location.problem && !location.problem.solved
                          ? 'bg-red-500'
                          : location.visited
                          ? 'bg-green-500'
                          : 'bg-blue-500'
                      }`}
                    />
                    <span className="text-white">{location.name}</span>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Current Location & Earth View */}
        <div className="space-y-6">
          {/* Current Location Info */}
          {currentLocation && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card className={`p-6 backdrop-blur-md border-white/20 ${
                currentLocation.problem && !currentLocation.problem.solved
                  ? 'bg-red-500/20 border-red-400/50'
                  : 'bg-white/10'
              }`}>
                <h3 className="text-xl font-bold text-white mb-2">
                  {currentLocation.name}
                </h3>
                <p className="text-gray-300 mb-4">{currentLocation.description}</p>
                
                {currentLocation.problem && !currentLocation.problem.solved && (
                  <div className="p-3 bg-red-900/50 rounded border border-red-500/50">
                    <div className="flex items-center gap-2 mb-2">
                      <AlertTriangle className="w-4 h-4 text-red-400" />
                      <span className="text-red-300 font-medium">Problem Detected</span>
                    </div>
                    <p className="text-red-200 text-sm">{currentLocation.problem.description}</p>
                  </div>
                )}
                
                {currentLocation.problem?.solved && (
                  <div className="p-3 bg-green-900/50 rounded border border-green-500/50">
                    <div className="flex items-center gap-2">
                      <CheckCircle className="w-4 h-4 text-green-400" />
                      <span className="text-green-300 font-medium">Problem Resolved</span>
                    </div>
                  </div>
                )}
              </Card>
            </motion.div>
          )}

          {/* Earth View from Cupola */}
          {currentLocation?.id === 'cupola' && (
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
            >
              <Card className="p-6 bg-white/10 backdrop-blur-md border-white/20">
                <h3 className="text-lg font-bold text-white mb-4">Earth Observation</h3>
                
                <div className="mb-4">
                  <ImageWithFallback
                    src={earthViews[selectedEarthView].image}
                    alt={earthViews[selectedEarthView].title}
                    className="w-full h-40 object-cover rounded-lg"
                  />
                </div>
                
                <h4 className="text-white font-semibold mb-2">
                  {earthViews[selectedEarthView].title}
                </h4>
                <p className="text-gray-300 text-sm mb-3">
                  {earthViews[selectedEarthView].description}
                </p>
                <p className="text-blue-400 text-xs mb-4">
                  📍 {earthViews[selectedEarthView].coordinates}
                </p>
                
                <div className="flex gap-2">
                  {earthViews.map((_, index) => (
                    <button
                      key={index}
                      onClick={() => setSelectedEarthView(index)}
                      className={`w-3 h-3 rounded-full ${
                        selectedEarthView === index ? 'bg-blue-400' : 'bg-gray-600'
                      }`}
                    />
                  ))}
                </div>
              </Card>
            </motion.div>
          )}

          {/* Mission Progress */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="p-6 bg-white/10 backdrop-blur-md border-white/20">
              <h3 className="text-lg font-bold text-white mb-4">Mission Progress</h3>
              
              <div className="space-y-3">
                {locations.filter(loc => loc.problem).map((location) => (
                  <div
                    key={location.id}
                    className={`flex items-center gap-3 p-3 rounded ${
                      location.problem?.solved
                        ? 'bg-green-500/20 border border-green-400/50'
                        : 'bg-red-500/20 border border-red-400/50'
                    }`}
                  >
                    {location.problem?.solved ? (
                      <CheckCircle className="w-5 h-5 text-green-400" />
                    ) : (
                      <AlertTriangle className="w-5 h-5 text-red-400" />
                    )}
                    
                    <div className="flex-1">
                      <div className="text-white text-sm font-medium">
                        {location.name}
                      </div>
                      <div className="text-gray-400 text-xs">
                        {location.problem?.title}
                      </div>
                    </div>
                    
                    <Badge className={`${getSeverityColor(location.problem?.severity || 'low')} text-white text-xs`}>
                      +{location.problem?.points}
                    </Badge>
                  </div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Problem Solving Modal */}
      {showProblemModal && activeProblem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
        >
          <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20 max-w-2xl mx-4">
            <div className="text-center mb-6">
              {(() => {
                const Icon = getProblemIcon(activeProblem.type);
                return <Icon className="w-16 h-16 mx-auto mb-4 text-red-400" />;
              })()}
              
              <Badge className={`${getSeverityColor(activeProblem.severity)} text-white mb-4`}>
                {activeProblem.severity.toUpperCase()} PRIORITY
              </Badge>
              
              <h3 className="text-2xl font-bold text-white mb-4">
                🚨 {activeProblem.title}
              </h3>
              <p className="text-gray-300 mb-6">
                {activeProblem.description}
              </p>
            </div>
            
            <div className="bg-blue-500/20 rounded-lg p-6 border border-blue-400/30 mb-6">
              <h4 className="text-white font-bold mb-3">NASA's Solution:</h4>
              <p className="text-gray-300">{activeProblem.solution}</p>
            </div>
            
            <div className="flex gap-4 justify-center">
              <Button
                onClick={() => solveProblem(activeProblem.id)}
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-3"
              >
                Implement Solution (+{activeProblem.points} pts)
              </Button>
              <Button
                onClick={() => setShowProblemModal(false)}
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10"
              >
                Review Later
              </Button>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Mission Complete */}
      {allProblemsSolved && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
        >
          <Card className="p-8 bg-gradient-to-r from-green-500/20 to-blue-500/20 backdrop-blur-md border-green-400/30 text-center max-w-md">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center"
            >
              <CheckCircle className="w-8 h-8 text-white" />
            </motion.div>
            
            <h3 className="text-3xl font-bold text-white mb-4">
              🎉 All Missions Complete!
            </h3>
            <p className="text-gray-300 text-lg mb-2">
              Final Score: {score} points
            </p>
            <p className="text-gray-400 mb-6">
              You've successfully solved all ISS problems and completed the Cupola Experience!
            </p>
            
            <Button
              onClick={onBack}
              className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-3"
            >
              View Final Results
            </Button>
          </Card>
        </motion.div>
      )}
    </div>
  );
}