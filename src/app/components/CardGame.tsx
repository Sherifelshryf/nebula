import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { HowToPlayDialog } from './HowToPlayDialog';
import { ArrowLeft, QrCode, CheckCircle, XCircle, RotateCcw, ExternalLink, Play, HelpCircle } from 'lucide-react';

interface CardGameProps {
  onBack: () => void;
}

interface VideoResource {
  title: string;
  source: string;
  url: string;
}

interface GameCard {
  id: number;
  year: string;
  title: string;
  image: string;
  fact: string;
  question: string;
  options: string[];
  correctAnswer: number;
  videoResources: VideoResource[];
  difficulty: 'Easy' | 'Medium' | 'Hard';
}

// NASA-approved video resources and links
const nasaVideoResources = {
  "1958": [
    {
      title: "The Birth of NASA Documentary",
      source: "NASA+",
      url: "https://www.youtube.com/watch?v=VV6QeZFaVSQ"
    }
  ],
  "1961": [
    {
      title: "Yuri Gagarin Documentary",
      source: "YouTube",
      url: "https://youtu.be/7iMa03BApcQ?si=NFoGtYdglLTjSwmP"
    },
    {
      title: "Yuri Gagarin: First Human in Space - Photos & Information",
      source: "NASA",
      url: "https://science.nasa.gov/resource/yuri-gagarin-first-human-in-space/"
    }
  ],
  "1969": [
    {
      title: "Apollo 11: First Steps on the Moon",
      source: "YouTube",
      url: "https://youtu.be/B6Na63NNxFY?si=OUJ9Iy5EIuBgsPSe"
    }
  ],
  "1975": [
    {
      title: "Apollo-Soyuz Handshake in Space",
      source: "YouTube",
      url: "https://www.youtube.com/watch?v=H8vrjx3YwxA"
    }
  ],
  "1981": [
    {
      title: "First Space Shuttle Launch 1981",
      source: "YouTube",
      url: "https://www.youtube.com/watch?v=1ZDLx4hxLNY"
    }
  ],
  "1990": [
    {
      title: "The Story of Hubble Telescope",
      source: "YouTube",
      url: "https://www.youtube.com/watch?v=oAVjF7ensg"
    }
  ],
  "2020": [
    {
      title: "SpaceX Crew Dragon Demo-2",
      source: "YouTube",
      url: "https://www.youtube.com/watch?v=Eo7N4xkGkyw"
    }
  ],
  "2021": [
    {
      title: "James Webb Telescope Explained",
      source: "YouTube",
      url: "https://youtu.be/mmguh7eks_U?si=Jnh9BnXSwe7xqt4U"
    }
  ]
};

const gameCards: GameCard[] = [
  {
    id: 1,
    year: "1958",
    title: "The Birth of NASA",
    image: "https://images.unsplash.com/photo-1584464491033-06628f3a6b7b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxyb2NrZXQlMjBsYXVuY2h8ZW58MXx8fHwxNzU5MTM4NDE5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    fact: "NASA was established on July 29, 1958, as a response to the Soviet Union's successful launch of Sputnik. This marked the beginning of America's organized effort to explore space.",
    question: "When was NASA officially established?",
    options: ["July 29, 1957", "July 29, 1958", "October 4, 1957", "January 31, 1958"],
    correctAnswer: 1,
    videoResources: nasaVideoResources["1958"],
    difficulty: "Easy"
  },
  {
    id: 2,
    year: "1961",
    title: "First Human in Space",
    image: "https://images.unsplash.com/photo-1614727187346-ec3a009092b0?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhc3Ryb25hdXQlMjBzcGFjZXdhbGt8ZW58MXx8fHwxNzU5MTQ2MjI1fDA&ixlib=rb-4.1.0&q=80&w=1080",
    fact: "Yuri Gagarin became the first human to journey into outer space on April 12, 1961, completing an orbit of Earth in 108 minutes aboard Vostok 1.",
    question: "Who was the first human to travel to space?",
    options: ["Alan Shepard", "John Glenn", "Yuri Gagarin", "Gherman Titov"],
    correctAnswer: 2,
    videoResources: nasaVideoResources["1961"],
    difficulty: "Easy"
  },
  {
    id: 3,
    year: "1969",
    title: "Moon Landing Achievement",
    image: "https://images.unsplash.com/photo-1446776653964-20c1d3a81b06?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxtb29uJTIwc3VyZmFjZXxlbnwxfHx8fDE3NTkxMzg0MTl8MA&ixlib=rb-4.1.0&q=80&w=1080",
    fact: "Apollo 11 successfully landed the first humans on the Moon on July 20, 1969. Neil Armstrong and Buzz Aldrin spent 21.5 hours on the lunar surface.",
    question: "Which Apollo mission first landed humans on the Moon?",
    options: ["Apollo 8", "Apollo 10", "Apollo 11", "Apollo 12"],
    correctAnswer: 2,
    videoResources: nasaVideoResources["1969"],
    difficulty: "Medium"
  },
  {
    id: 4,
    year: "1975",
    title: "Apollo-Soyuz Test Project",
    image: "https://images.unsplash.com/photo-1672011123326-444f4b0b7180?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjZSUyMHN0YXRpb24lMjBlYXJ0aCUyMG9yYml0fGVufDF8fHx8MTc1OTEzODQxOXww&ixlib=rb-4.1.0&q=80&w=1080",
    fact: "The Apollo-Soyuz Test Project in July 1975 was the first joint U.S.-Soviet space flight, marking a détente in the Space Race and paving the way for future cooperation.",
    question: "What was significant about the Apollo-Soyuz mission?",
    options: ["First space station", "First joint U.S.-Soviet mission", "First Moon landing", "First spacewalk"],
    correctAnswer: 1,
    videoResources: nasaVideoResources["1975"],
    difficulty: "Hard"
  },
  {
    id: 5,
    year: "1981",
    title: "Space Shuttle Era Begins",
    image: "https://images.unsplash.com/photo-1517976487492-5750f3195933?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjZSUyMHNodXR0bGV8ZW58MXx8fHwxNzU5MTM4NDE5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    fact: "STS-1, the first Space Shuttle mission, launched on April 12, 1981, with Columbia becoming the first reusable spacecraft to orbit Earth and return safely.",
    question: "What was the name of the first Space Shuttle to fly?",
    options: ["Discovery", "Atlantis", "Columbia", "Challenger"],
    correctAnswer: 2,
    videoResources: nasaVideoResources["1981"],
    difficulty: "Medium"
  },
  {
    id: 6,
    year: "1990",
    title: "Hubble Space Telescope",
    image: "https://images.unsplash.com/photo-1602103819203-524a979843de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxodWJibGUlMjB0ZWxlc2NvcGV8ZW58MXx8fHwxNzU5MTM4NDE5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    fact: "The Hubble Space Telescope was deployed on April 24, 1990, revolutionizing our understanding of the universe with its crystal-clear images from above Earth's atmosphere.",
    question: "When was the Hubble Space Telescope launched?",
    options: ["1989", "1990", "1991", "1992"],
    correctAnswer: 1,
    videoResources: nasaVideoResources["1990"],
    difficulty: "Easy"
  },
  {
    id: 7,
    year: "2020",
    title: "Commercial Crew Success",
    image: "https://images.unsplash.com/photo-1581833971358-2c8b550f87b3?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxzcGFjZXglMjBkcmFnb258ZW58MXx8fHwxNzU5MTM4NDE5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    fact: "SpaceX's Crew Dragon successfully transported NASA astronauts to the ISS in May 2020, marking the return of human spaceflight capability to American soil.",
    question: "Which company first transported NASA astronauts to the ISS under the Commercial Crew Program?",
    options: ["Boeing", "SpaceX", "Blue Origin", "Virgin Galactic"],
    correctAnswer: 1,
    videoResources: nasaVideoResources["2020"],
    difficulty: "Medium"
  },
  {
    id: 8,
    year: "2021",
    title: "James Webb Space Telescope",
    image: "https://images.unsplash.com/photo-1602103819203-524a979843de?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxqdW1lcyUyMHdlYmIlMjB0ZWxlc2NvcGV8ZW58MXx8fHwxNzU5MTM4NDE5fDA&ixlib=rb-4.1.0&q=80&w=1080",
    fact: "The James Webb Space Telescope launched on December 25, 2021, as the most powerful space telescope ever built, designed to peer deeper into space than ever before.",
    question: "What makes the James Webb Space Telescope special?",
    options: ["It orbits the Moon", "It's the most powerful space telescope", "It lands on planets", "It's a reusable telescope"],
    correctAnswer: 1,
    videoResources: nasaVideoResources["2021"],
    difficulty: "Hard"
  }
];

export function CardGame({ onBack }: CardGameProps) {
  const [currentCardIndex, setCurrentCardIndex] = useState(0);
  const [showAnswer, setShowAnswer] = useState(false);
  const [selectedOption, setSelectedOption] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [completedCards, setCompletedCards] = useState<number[]>([]);
  const [showHowToPlay, setShowHowToPlay] = useState(false);

  const currentCard = gameCards[currentCardIndex];

  const handleAnswerSelect = (optionIndex: number) => {
    if (showAnswer) return;
    
    setSelectedOption(optionIndex);
    setShowAnswer(true);
    
    if (optionIndex === currentCard.correctAnswer) {
      setScore(score + 1);
    }
    
    if (!completedCards.includes(currentCard.id)) {
      setCompletedCards([...completedCards, currentCard.id]);
    }
  };

  const nextCard = () => {
    if (currentCardIndex < gameCards.length - 1) {
      setCurrentCardIndex(currentCardIndex + 1);
      setShowAnswer(false);
      setSelectedOption(null);
    }
  };

  const previousCard = () => {
    if (currentCardIndex > 0) {
      setCurrentCardIndex(currentCardIndex - 1);
      setShowAnswer(false);
      setSelectedOption(null);
    }
  };

  const resetGame = () => {
    setCurrentCardIndex(0);
    setShowAnswer(false);
    setSelectedOption(null);
    setScore(0);
    setCompletedCards([]);
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Easy': return 'bg-green-500';
      case 'Medium': return 'bg-yellow-500';
      case 'Hard': return 'bg-red-500';
      default: return 'bg-gray-500';
    }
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
          className="border-white/30 text-white hover:bg-white/10"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>
        
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white">NASA History Cards</h1>
          <p className="text-gray-300">Card {currentCardIndex + 1} of {gameCards.length} • Digital Preview</p>
          <p className="text-blue-300 text-sm mt-1">Physical card game: Scan QR codes to access NASA resources</p>
        </div>
        
        <div className="text-right flex flex-col gap-2 items-end">
          <p className="text-white font-semibold">Score: {score}/{completedCards.length}</p>
          <div className="flex gap-2">
            <Button
              onClick={() => setShowHowToPlay(true)}
              variant="outline"
              size="sm"
              className="border-purple-400/30 text-purple-300 hover:bg-purple-400/10"
            >
              <HelpCircle className="w-4 h-4 mr-1" />
              How to Play
            </Button>
            <Button
              onClick={resetGame}
              variant="outline"
              size="sm"
              className="border-white/30 text-white hover:bg-white/10"
            >
              <RotateCcw className="w-4 h-4 mr-1" />
              Reset
            </Button>
          </div>
        </div>
      </motion.div>

      {/* Progress Bar */}
      <motion.div 
        className="w-full bg-white/20 rounded-full h-2 mb-8"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        <div 
          className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
          style={{ width: `${((currentCardIndex + 1) / gameCards.length) * 100}%` }}
        />
      </motion.div>

      {/* Main Card */}
      <motion.div
        className="max-w-4xl mx-auto"
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
      >
        <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20">
          <div className="grid md:grid-cols-2 gap-8">
            {/* Card Image and Info */}
            <div>
              <div className="relative mb-4">
                <ImageWithFallback
                  src={currentCard.image}
                  alt={currentCard.title}
                  className="w-full h-64 object-cover rounded-lg"
                />
                <Badge className={`absolute top-3 right-3 ${getDifficultyColor(currentCard.difficulty)} text-white`}>
                  {currentCard.difficulty}
                </Badge>
                <Badge className="absolute top-3 left-3 bg-blue-600 text-white">
                  {currentCard.year}
                </Badge>
              </div>
              
              <h2 className="text-2xl font-bold text-white mb-4">{currentCard.title}</h2>
              
              <p className="text-gray-300 mb-6 leading-relaxed">
                {currentCard.fact}
              </p>
              
              {/* NASA Video Resources Section */}
              <div className="bg-white/5 rounded-lg p-4 border border-white/20">
                <div className="flex items-center gap-3 mb-4">
                  <Play className="w-5 h-5 text-blue-400" />
                  <span className="text-white font-medium">NASA Resources ({currentCard.year})</span>
                </div>
                <p className="text-gray-300 text-sm mb-4">
                  Watch authentic NASA videos and explore official resources about this historic moment
                </p>
                
                <div className="space-y-3">
                  {currentCard.videoResources.map((resource, index) => (
                    <motion.a
                      key={index}
                      href={resource.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-between p-3 bg-white/10 rounded-lg border border-white/20 hover:bg-white/20 transition-all duration-300 group"
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                    >
                      <div className="flex-1">
                        <p className="text-white font-medium text-sm group-hover:text-blue-300 transition-colors">
                          {resource.title}
                        </p>
                        <p className="text-gray-400 text-xs mt-1">
                          Source: {resource.source}
                        </p>
                      </div>
                      <ExternalLink className="w-4 h-4 text-gray-400 group-hover:text-blue-300 transition-colors ml-2" />
                    </motion.a>
                  ))}
                </div>
                
                {/* QR Code Instructions */}
                <div className="mt-4 pt-4 border-t border-white/10">
                  <div className="flex items-center gap-2 mb-2">
                    <QrCode className="w-4 h-4 text-gray-400" />
                    <span className="text-gray-300 text-sm font-medium">Physical Card Game</span>
                  </div>
                  <p className="text-gray-400 text-xs">
                    In the real card game, scan QR codes on the back of physical cards to access these resources and answer questions to collect 4 cards and win!
                  </p>
                </div>
              </div>
            </div>

            {/* Question Section */}
            <div>
              <h3 className="text-xl font-bold text-white mb-6">{currentCard.question}</h3>
              
              <div className="space-y-3">
                {currentCard.options.map((option, index) => (
                  <motion.button
                    key={index}
                    onClick={() => handleAnswerSelect(index)}
                    className={`w-full p-4 rounded-lg border-2 text-left transition-all duration-300 ${
                      showAnswer
                        ? index === currentCard.correctAnswer
                          ? 'border-green-500 bg-green-500/20 text-white'
                          : index === selectedOption && index !== currentCard.correctAnswer
                          ? 'border-red-500 bg-red-500/20 text-white'
                          : 'border-white/20 bg-white/5 text-gray-300'
                        : selectedOption === index
                        ? 'border-blue-400 bg-blue-500/20 text-white'
                        : 'border-white/30 bg-white/10 text-white hover:bg-white/20'
                    }`}
                    disabled={showAnswer}
                    whileHover={!showAnswer ? { scale: 1.02 } : {}}
                    whileTap={!showAnswer ? { scale: 0.98 } : {}}
                  >
                    <div className="flex items-center justify-between">
                      <span>{option}</span>
                      {showAnswer && (
                        <div className="ml-2">
                          {index === currentCard.correctAnswer ? (
                            <CheckCircle className="w-5 h-5 text-green-400" />
                          ) : index === selectedOption ? (
                            <XCircle className="w-5 h-5 text-red-400" />
                          ) : null}
                        </div>
                      )}
                    </div>
                  </motion.button>
                ))}
              </div>

              {/* Answer Feedback */}
              {showAnswer && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`mt-6 p-4 rounded-lg ${
                    selectedOption === currentCard.correctAnswer
                      ? 'bg-green-500/20 border border-green-500/50'
                      : 'bg-red-500/20 border border-red-500/50'
                  }`}
                >
                  <p className="text-white font-medium">
                    {selectedOption === currentCard.correctAnswer ? '🎉 Correct!' : '❌ Incorrect!'}
                  </p>
                  <p className="text-gray-300 text-sm mt-1">
                    The correct answer is: {currentCard.options[currentCard.correctAnswer]}
                  </p>
                </motion.div>
              )}

              {/* Navigation */}
              <div className="flex justify-between mt-8">
                <Button
                  onClick={previousCard}
                  disabled={currentCardIndex === 0}
                  variant="outline"
                  className="border-white/30 text-white hover:bg-white/10 disabled:opacity-50"
                >
                  Previous Card
                </Button>
                
                <Button
                  onClick={nextCard}
                  disabled={currentCardIndex === gameCards.length - 1}
                  className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white disabled:opacity-50"
                >
                  Next Card
                </Button>
              </div>
            </div>
          </div>
        </Card>
      </motion.div>

      {/* Game Complete */}
      {currentCardIndex === gameCards.length - 1 && showAnswer && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-2xl mx-auto mt-8"
        >
          <Card className="p-6 bg-gradient-to-r from-green-500/20 to-blue-500/20 backdrop-blur-md border-green-400/30 text-center">
            <h3 className="text-2xl font-bold text-white mb-4">🎉 NASA History Quiz Complete!</h3>
            <p className="text-gray-300 text-lg">
              You scored {score} out of {gameCards.length}!
            </p>
            <p className="text-gray-400 mt-2">
              Excellent work learning about NASA's historic achievements! In the physical card game, collect 4 different cards by scanning QR codes and answering questions correctly to win.
            </p>
            <p className="text-blue-300 mt-3 text-sm font-medium">
              🚀 Ready to play the real card game? Get your physical NASA history cards and start scanning!
            </p>
          </Card>
        </motion.div>
      )}

      {/* How to Play Dialog */}
      <HowToPlayDialog open={showHowToPlay} onOpenChange={setShowHowToPlay} />
    </div>
  );
}