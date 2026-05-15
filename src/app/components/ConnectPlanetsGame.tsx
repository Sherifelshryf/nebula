import { useState, useCallback } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, RotateCcw, Target, Zap } from 'lucide-react';

interface ConnectPlanetsGameProps {
  onBack: () => void;
}

interface Planet {
  id: string;
  name: string;
  x: number;
  y: number;
  color: string;
  size: number;
  connected: boolean;
  fact: string;
}

interface Connection {
  from: string;
  to: string;
  correct: boolean;
}

const initialPlanets: Planet[] = [
  {
    id: 'mercury',
    name: 'Mercury',
    x: 15,
    y: 25,
    color: '#8C7853',
    size: 20,
    connected: false,
    fact: 'Closest planet to the Sun, takes 88 Earth days to orbit'
  },
  {
    id: 'venus',
    name: 'Venus',
    x: 25,
    y: 40,
    color: '#FFC649',
    size: 25,
    connected: false,
    fact: 'Hottest planet in our solar system due to its thick atmosphere'
  },
  {
    id: 'earth',
    name: 'Earth',
    x: 35,
    y: 30,
    color: '#6B93D6',
    size: 26,
    connected: false,
    fact: 'Our home planet, the only known planet with life'
  },
  {
    id: 'mars',
    name: 'Mars',
    x: 50,
    y: 45,
    color: '#CD5C5C',
    size: 22,
    connected: false,
    fact: 'The Red Planet, target for future human missions'
  },
  {
    id: 'jupiter',
    name: 'Jupiter',
    x: 70,
    y: 35,
    color: '#D8CA9D',
    size: 50,
    connected: false,
    fact: 'Largest planet, has over 80 moons including Europa and Ganymede'
  },
  {
    id: 'saturn',
    name: 'Saturn',
    x: 85,
    y: 50,
    color: '#FAD5A5',
    size: 45,
    connected: false,
    fact: 'Famous for its beautiful ring system made of ice and rock'
  }
];

const correctConnections = [
  { from: 'mercury', to: 'venus' },
  { from: 'venus', to: 'earth' },
  { from: 'earth', to: 'mars' },
  { from: 'mars', to: 'jupiter' },
  { from: 'jupiter', to: 'saturn' }
];

export function ConnectPlanetsGame({ onBack }: ConnectPlanetsGameProps) {
  const [planets, setPlanets] = useState<Planet[]>(initialPlanets);
  const [connections, setConnections] = useState<Connection[]>([]);
  const [selectedPlanet, setSelectedPlanet] = useState<string | null>(null);
  const [score, setScore] = useState(0);
  const [level, setLevel] = useState(1);
  const [showHint, setShowHint] = useState(false);

  const handlePlanetClick = useCallback((planetId: string) => {
    if (!selectedPlanet) {
      setSelectedPlanet(planetId);
    } else if (selectedPlanet === planetId) {
      setSelectedPlanet(null);
    } else {
      // Create connection
      const isCorrect = correctConnections.some(
        conn => 
          (conn.from === selectedPlanet && conn.to === planetId) ||
          (conn.from === planetId && conn.to === selectedPlanet)
      );

      const newConnection: Connection = {
        from: selectedPlanet,
        to: planetId,
        correct: isCorrect
      };

      // Check if connection already exists
      const existingConnection = connections.find(
        conn => 
          (conn.from === selectedPlanet && conn.to === planetId) ||
          (conn.from === planetId && conn.to === selectedPlanet)
      );

      if (!existingConnection) {
        setConnections([...connections, newConnection]);
        
        if (isCorrect) {
          setScore(score + 10);
          setPlanets(prev => prev.map(planet => 
            planet.id === selectedPlanet || planet.id === planetId
              ? { ...planet, connected: true }
              : planet
          ));
        } else {
          setScore(Math.max(0, score - 5));
        }
      }

      setSelectedPlanet(null);
    }
  }, [selectedPlanet, connections, score]);

  const resetGame = () => {
    setPlanets(initialPlanets);
    setConnections([]);
    setSelectedPlanet(null);
    setScore(0);
    setLevel(1);
    setShowHint(false);
  };

  const getConnectionPath = (from: string, to: string) => {
    const fromPlanet = planets.find(p => p.id === from);
    const toPlanet = planets.find(p => p.id === to);
    
    if (!fromPlanet || !toPlanet) return '';
    
    return `M ${fromPlanet.x} ${fromPlanet.y} L ${toPlanet.x} ${toPlanet.y}`;
  };

  const correctConnectionsCount = connections.filter(conn => conn.correct).length;
  const gameComplete = correctConnectionsCount === correctConnections.length;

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
          <h1 className="text-3xl font-bold text-white">Connect the Planets</h1>
          <p className="text-gray-300">Connect planets in order from the Sun</p>
        </div>
        
        <div className="text-right">
          <Badge className="bg-blue-500 text-white mb-2">Score: {score}</Badge>
          <div className="flex gap-2">
            <Button
              onClick={() => setShowHint(!showHint)}
              variant="outline"
              size="sm"
              className="border-white/30 text-white hover:bg-white/10"
            >
              Hint
            </Button>
            <Button
              onClick={resetGame}
              variant="outline"
              size="sm"
              className="border-white/30 text-white hover:bg-white/10"
            >
              <RotateCcw className="w-4 h-4" />
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Instructions */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="max-w-4xl mx-auto mb-6"
      >
        <Card className="p-4 bg-white/10 backdrop-blur-md border-white/20">
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <Target className="w-6 h-6 text-blue-400" />
              <div>
                <p className="text-white font-medium">
                  Click planets to connect them in order of distance from the Sun
                </p>
                <p className="text-gray-300 text-sm">
                  Correct connections: {correctConnectionsCount}/{correctConnections.length}
                </p>
              </div>
            </div>
            {selectedPlanet && (
              <div className="flex items-center gap-2">
                <Zap className="w-4 h-4 text-yellow-400" />
                <span className="text-white">
                  {planets.find(p => p.id === selectedPlanet)?.name} selected
                </span>
              </div>
            )}
          </div>
        </Card>
      </motion.div>

      {/* Hint Panel */}
      {showHint && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto mb-6"
        >
          <Card className="p-4 bg-yellow-500/20 backdrop-blur-md border-yellow-400/30">
            <h3 className="text-white font-bold mb-2">💡 Hint: Solar System Order</h3>
            <p className="text-gray-300">
              Remember: Mercury → Venus → Earth → Mars → Jupiter → Saturn
            </p>
            <p className="text-gray-400 text-sm mt-1">
              "My Very Educated Mother Just Served Us..."
            </p>
          </Card>
        </motion.div>
      )}

      {/* Game Board */}
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ delay: 0.4 }}
        className="max-w-6xl mx-auto"
      >
        <Card className="p-8 bg-white/5 backdrop-blur-md border-white/20 overflow-hidden">
          <div className="relative w-full h-96 bg-gradient-to-b from-purple-900/30 to-black/50 rounded-lg">
            {/* Sun */}
            <div className="absolute left-2 top-1/2 transform -translate-y-1/2">
              <motion.div
                className="w-16 h-16 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full shadow-2xl"
                animate={{ 
                  boxShadow: [
                    '0 0 20px rgba(255, 165, 0, 0.8)',
                    '0 0 30px rgba(255, 165, 0, 1)',
                    '0 0 20px rgba(255, 165, 0, 0.8)'
                  ]
                }}
                transition={{ duration: 2, repeat: Infinity }}
              />
              <p className="text-white text-sm font-medium mt-2 text-center">Sun</p>
            </div>

            {/* SVG for connections */}
            <svg className="absolute inset-0 w-full h-full" style={{ zIndex: 1 }}>
              {connections.map((connection, index) => (
                <motion.path
                  key={index}
                  d={getConnectionPath(connection.from, connection.to)}
                  stroke={connection.correct ? '#10B981' : '#EF4444'}
                  strokeWidth="3"
                  fill="none"
                  strokeDasharray={connection.correct ? "none" : "5,5"}
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: 1 }}
                  transition={{ duration: 0.5 }}
                />
              ))}
            </svg>

            {/* Planets */}
            {planets.map((planet) => (
              <motion.div
                key={planet.id}
                className="absolute cursor-pointer"
                style={{
                  left: `${planet.x}%`,
                  top: `${planet.y}%`,
                  transform: 'translate(-50%, -50%)',
                  zIndex: 2
                }}
                whileHover={{ scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                onClick={() => handlePlanetClick(planet.id)}
              >
                <motion.div
                  className={`rounded-full transition-all duration-300 ${
                    selectedPlanet === planet.id 
                      ? 'ring-4 ring-white ring-opacity-80' 
                      : planet.connected 
                      ? 'ring-2 ring-green-400' 
                      : 'hover:ring-2 hover:ring-white hover:ring-opacity-50'
                  }`}
                  style={{
                    width: `${planet.size}px`,
                    height: `${planet.size}px`,
                    backgroundColor: planet.color,
                  }}
                  animate={selectedPlanet === planet.id ? {
                    boxShadow: [
                      '0 0 0px rgba(255, 255, 255, 0.8)',
                      '0 0 20px rgba(255, 255, 255, 1)',
                      '0 0 0px rgba(255, 255, 255, 0.8)'
                    ]
                  } : {}}
                  transition={{ duration: 1, repeat: Infinity }}
                />
                <p className="text-white text-xs font-medium mt-2 text-center whitespace-nowrap">
                  {planet.name}
                </p>
              </motion.div>
            ))}
          </div>
        </Card>
      </motion.div>

      {/* Planet Facts */}
      {selectedPlanet && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto mt-6"
        >
          <Card className="p-6 bg-blue-500/20 backdrop-blur-md border-blue-400/30">
            <h3 className="text-white font-bold text-lg mb-2">
              {planets.find(p => p.id === selectedPlanet)?.name}
            </h3>
            <p className="text-gray-300">
              {planets.find(p => p.id === selectedPlanet)?.fact}
            </p>
          </Card>
        </motion.div>
      )}

      {/* Game Complete */}
      {gameComplete && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
        >
          <Card className="p-8 bg-gradient-to-r from-green-500/20 to-blue-500/20 backdrop-blur-md border-green-400/30 text-center max-w-md">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"
            />
            <h3 className="text-3xl font-bold text-white mb-4">🎉 Solar System Connected!</h3>
            <p className="text-gray-300 text-lg mb-2">
              Final Score: {score} points
            </p>
            <p className="text-gray-400 mb-6">
              You've successfully connected all planets in order! Now you understand orbital mechanics better.
            </p>
            <div className="flex gap-4 justify-center">
              <Button
                onClick={resetGame}
                className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
              >
                Play Again
              </Button>
              <Button
                onClick={onBack}
                variant="outline"
                className="border-white/30 text-white hover:bg-white/10"
              >
                Back to Home
              </Button>
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
}