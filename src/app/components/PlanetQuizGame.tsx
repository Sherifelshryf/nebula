import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { PLANETS, RANKS, Planet } from '../data/planets';
import { ArrowLeft, Rocket, Star, Trophy, Brain, Target, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';

interface PlanetQuizGameProps {
  onBack: () => void;
}

type GameState = 'intro' | 'playing' | 'result' | 'complete';

export function PlanetQuizGame({ onBack }: PlanetQuizGameProps) {
  const [gameState, setGameState] = useState<GameState>('intro');
  const [currentPlanetIndex, setCurrentPlanetIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [score, setScore] = useState(0);
  const [correctAnswers, setCorrectAnswers] = useState(0);
  const [completedPlanets, setCompletedPlanets] = useState<Set<number>>(new Set());
  const [showAnimation, setShowAnimation] = useState(false);

  const currentPlanet = PLANETS[currentPlanetIndex];
  
  const getCurrentRank = () => {
    return RANKS.findLast(rank => score >= rank.minPoints) || RANKS[0];
  };

  const handleStartGame = () => {
    setGameState('playing');
    setCurrentPlanetIndex(0);
    setScore(0);
    setCorrectAnswers(0);
    setCompletedPlanets(new Set());
  };

  const handleAnswerSelect = (answerIndex: number) => {
    if (selectedAnswer !== null) return;
    
    setSelectedAnswer(answerIndex);
    setShowResult(true);
    
    const isCorrect = answerIndex === currentPlanet.correctAnswer;
    
    if (isCorrect) {
      setScore(prev => prev + currentPlanet.points);
      setCorrectAnswers(prev => prev + 1);
      setShowAnimation(true);
      
      // Trigger rocket animation
      setTimeout(() => {
        setShowAnimation(false);
      }, 2000);
    }
    
    setCompletedPlanets(prev => new Set([...prev, currentPlanet.id]));
  };

  const handleNextPlanet = () => {
    if (currentPlanetIndex < PLANETS.length - 1) {
      setCurrentPlanetIndex(prev => prev + 1);
      setSelectedAnswer(null);
      setShowResult(false);
    } else {
      setGameState('complete');
    }
  };

  const handleRestart = () => {
    setGameState('intro');
    setCurrentPlanetIndex(0);
    setSelectedAnswer(null);
    setShowResult(false);
    setScore(0);
    setCorrectAnswers(0);
    setCompletedPlanets(new Set());
  };

  const isCorrect = selectedAnswer === currentPlanet.correctAnswer;
  const currentRank = getCurrentRank();

  if (gameState === 'intro') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519983734742-08e9ec8b0ac5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8fDE3NTg2NjE3NTF8MA&ixlib=rb-4.1.0&q=80&w=1080')] bg-cover bg-center opacity-20" />
        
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
              className="w-32 h-32 mx-auto mb-6 relative"
            >
              <div className="absolute inset-0 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full opacity-20"></div>
              <div className="absolute inset-2 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full opacity-30"></div>
              <div className="absolute inset-4 bg-gradient-to-r from-green-400 to-blue-500 rounded-full opacity-40"></div>
              <div className="absolute inset-6 bg-gradient-to-r from-red-400 to-pink-500 rounded-full opacity-50"></div>
              <div className="absolute inset-0 flex items-center justify-center">
                <Rocket className="w-12 h-12 text-white" />
              </div>
            </motion.div>
            
            <h1 className="text-5xl font-bold text-white mb-4">
              🎮 Planet Explorer
            </h1>
            <h2 className="text-2xl text-purple-300 mb-6">
              Quiz Adventure
            </h2>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.5 }}
            className="max-w-2xl mb-12"
          >
            <p className="text-lg text-gray-300 mb-8 leading-relaxed">
              Embark on an epic journey through our solar system! 🚀 
              Explore each planet, answer quiz questions, and unlock cosmic knowledge. 
              Collect points to become the ultimate Galaxy Genius! ⭐
            </p>
            
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-8">
              <div className="text-center">
                <div className="text-2xl mb-2">🌍</div>
                <div className="text-white font-semibold">8 Planets</div>
                <div className="text-gray-400 text-sm">To Explore</div>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-2">🧠</div>
                <div className="text-white font-semibold">Quiz Mode</div>
                <div className="text-gray-400 text-sm">Educational</div>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-2">🏆</div>
                <div className="text-white font-semibold">Ranks</div>
                <div className="text-gray-400 text-sm">Achievement</div>
              </div>
              <div className="text-center">
                <div className="text-2xl mb-2">📸</div>
                <div className="text-white font-semibold">NASA Images</div>
                <div className="text-gray-400 text-sm">Real Photos</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 1 }}
            className="flex gap-4"
          >
            <Button
              onClick={onBack}
              variant="outline"
              className="px-6 py-3 text-lg border-white/20 text-white hover:bg-white/10"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to ISS
            </Button>
            <Button
              onClick={handleStartGame}
              className="bg-gradient-to-r from-purple-500 to-pink-600 hover:from-purple-600 hover:to-pink-700 text-white px-8 py-3 text-lg font-semibold rounded-lg transform transition-all duration-300 hover:scale-105 shadow-2xl"
            >
              <Rocket className="w-5 h-5 mr-2" />
              Start Adventure
            </Button>
          </motion.div>
        </div>
      </div>
    );
  }

  if (gameState === 'complete') {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-900 via-blue-900 to-indigo-900 relative overflow-hidden">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519983734742-08e9ec8b0ac5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8fDE3NTg2NjE3NTF8MA&ixlib=rb-4.1.0&q=80&w=1080')] bg-cover bg-center opacity-20" />
        
        <div className="relative z-10 flex flex-col items-center justify-center min-h-screen p-8 text-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 1 }}
            className="mb-8"
          >
            <div className="w-32 h-32 mx-auto mb-6 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center">
              <Trophy className="w-16 h-16 text-white" />
            </div>
            
            <h1 className="text-4xl font-bold text-white mb-4">
              🎉 Mission Complete!
            </h1>
            <div className={`text-2xl mb-6 ${currentRank.color}`}>
              {currentRank.emoji} {currentRank.name}
            </div>
          </motion.div>

          <Card className="bg-white/10 border-white/20 backdrop-blur-sm mb-8">
            <CardContent className="p-6">
              <div className="grid grid-cols-3 gap-6 text-center">
                <div>
                  <div className="text-3xl font-bold text-white">{score}</div>
                  <div className="text-gray-300">Total Points</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-green-400">{correctAnswers}</div>
                  <div className="text-gray-300">Correct Answers</div>
                </div>
                <div>
                  <div className="text-3xl font-bold text-purple-400">{PLANETS.length}</div>
                  <div className="text-gray-300">Planets Explored</div>
                </div>
              </div>
            </CardContent>
          </Card>

          <div className="flex gap-4">
            <Button
              onClick={onBack}
              variant="outline"
              className="px-6 py-3 border-white/20 text-white hover:bg-white/10"
            >
              <ArrowLeft className="w-5 h-5 mr-2" />
              Back to ISS
            </Button>
            <Button
              onClick={handleRestart}
              className="bg-gradient-to-r from-green-500 to-blue-600 hover:from-green-600 hover:to-blue-700 text-white px-6 py-3"
            >
              <Rocket className="w-5 h-5 mr-2" />
              Play Again
            </Button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1519983734742-08e9ec8b0ac5?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx8fDE3NTg2NjE3NTF8MA&ixlib=rb-4.1.0&q=80&w=1080')] bg-cover bg-center opacity-10" />
      
      {/* Header */}
      <div className="relative z-10 p-6 border-b border-white/10">
        <div className="flex items-center justify-between">
          <Button
            onClick={onBack}
            variant="ghost"
            className="text-white hover:bg-white/10"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back
          </Button>
          
          <div className="flex items-center gap-4">
            <Badge className="bg-purple-500/20 text-purple-300 border-purple-500/30">
              Planet {currentPlanetIndex + 1} of {PLANETS.length}
            </Badge>
            <Badge className="bg-yellow-500/20 text-yellow-300 border-yellow-500/30">
              <Star className="w-4 h-4 mr-1" />
              {score} Points
            </Badge>
            <Badge className={`${currentRank.color} bg-white/10 border-white/20`}>
              {currentRank.emoji} {currentRank.name}
            </Badge>
          </div>
        </div>
      </div>

      <div className="relative z-10 flex flex-col items-center justify-center min-h-[calc(100vh-100px)] p-8">
        <motion.div
          key={currentPlanet.id}
          initial={{ opacity: 0, y: 50 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -50 }}
          transition={{ duration: 0.5 }}
          className="w-full max-w-4xl"
        >
          {/* Planet Display */}
          <div className="text-center mb-8">
            <motion.div
              className={`w-32 h-32 mx-auto mb-6 bg-gradient-to-r ${currentPlanet.color} rounded-full flex items-center justify-center relative`}
              animate={{ rotate: 360 }}
              transition={{ duration: 10, repeat: Infinity, ease: "linear" }}
            >
              <span className="text-4xl">{currentPlanet.emoji}</span>
              
              {/* Rocket animation overlay */}
              <AnimatePresence>
                {showAnimation && isCorrect && (
                  <motion.div
                    initial={{ scale: 0, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0, opacity: 0 }}
                    className="absolute inset-0 flex items-center justify-center"
                  >
                    <motion.div
                      animate={{ y: [-10, -50], opacity: [1, 0] }}
                      transition={{ duration: 2 }}
                      className="text-4xl"
                    >
                      🚀
                    </motion.div>
                    <motion.div
                      animate={{ scale: [1, 1.5], opacity: [1, 0] }}
                      transition={{ duration: 2 }}
                      className="absolute inset-0 bg-yellow-400 rounded-full"
                    />
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
            
            <h2 className="text-4xl font-bold text-white mb-2">{currentPlanet.name}</h2>
            <p className="text-gray-300">Answer the question to unlock this planet!</p>
          </div>

          {/* Question Card */}
          <Card className="bg-white/10 border-white/20 backdrop-blur-sm mb-6">
            <CardContent className="p-6">
              <h3 className="text-2xl font-semibold text-white mb-6 text-center">
                {currentPlanet.question}
              </h3>
              
              <div className="grid gap-3">
                {currentPlanet.options.map((option, index) => (
                  <Button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    disabled={selectedAnswer !== null}
                    className={`
                      p-4 text-left justify-start h-auto transition-all duration-300
                      ${selectedAnswer === null 
                        ? 'bg-white/5 hover:bg-white/15 border-white/20 text-white' 
                        : selectedAnswer === index
                          ? index === currentPlanet.correctAnswer
                            ? 'bg-green-500/20 border-green-500/50 text-green-300'
                            : 'bg-red-500/20 border-red-500/50 text-red-300'
                          : index === currentPlanet.correctAnswer
                            ? 'bg-green-500/20 border-green-500/50 text-green-300'
                            : 'bg-white/5 border-white/20 text-gray-400'
                      }
                    `}
                    variant="outline"
                  >
                    <span className="font-medium mr-3 text-lg">
                      {String.fromCharCode(65 + index)}.
                    </span>
                    {option}
                  </Button>
                ))}
              </div>
            </CardContent>
          </Card>

          {/* Result Display */}
          <AnimatePresence>
            {showResult && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -20 }}
                transition={{ duration: 0.5 }}
              >
                <Card className={`mb-6 ${isCorrect ? 'bg-green-500/20 border-green-500/50' : 'bg-orange-500/20 border-orange-500/50'}`}>
                  <CardContent className="p-6">
                    <div className="flex items-start gap-4">
                      <div className="text-4xl">
                        {isCorrect ? '🎉' : '🤔'}
                      </div>
                      <div className="flex-1">
                        <h4 className={`font-semibold mb-2 ${isCorrect ? 'text-green-300' : 'text-orange-300'}`}>
                          {isCorrect ? `Correct! +${currentPlanet.points} points` : 'Not quite right, but great try!'}
                        </h4>
                        <p className="text-gray-300 leading-relaxed">
                          {currentPlanet.funFact}
                        </p>
                      </div>
                    </div>
                  </CardContent>
                </Card>

                <div className="text-center">
                  <Button
                    onClick={handleNextPlanet}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white px-8 py-3 text-lg font-semibold"
                  >
                    {currentPlanetIndex < PLANETS.length - 1 ? (
                      <>
                        <Rocket className="w-5 h-5 mr-2" />
                        Next Planet
                      </>
                    ) : (
                      <>
                        <Trophy className="w-5 h-5 mr-2" />
                        Complete Mission
                      </>
                    )}
                  </Button>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>
    </div>
  );
}