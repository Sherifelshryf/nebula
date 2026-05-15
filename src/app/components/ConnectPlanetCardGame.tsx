import { useState, useCallback } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, Info, Lightbulb, Trophy, RotateCcw } from 'lucide-react';

interface ConnectPlanetCardGameProps {
  onBack: () => void;
  onComplete: (score: number) => void;
}

interface GameCard {
  id: number;
  year: number;
  event: string;
  fact: string;
  question: string;
  options: string[];
  correctAnswer: number;
  hint: string;
  player: 1 | 2 | null;
}

const nasaEvents: Omit<GameCard, 'id' | 'player'>[] = [
  {
    year: 1998,
    event: "Zarya Module Launch",
    fact: "The first component of the ISS, the Zarya module, was launched by Russia on November 20, 1998.",
    question: "What was the first ISS module launched?",
    options: ["Unity", "Zarya", "Destiny", "Columbus"],
    correctAnswer: 1,
    hint: "It means 'dawn' in Russian"
  },
  {
    year: 2000,
    event: "First Crew Arrives",
    fact: "Expedition 1 crew arrived on October 31, 2000, beginning continuous human presence in space.",
    question: "When did continuous human habitation of the ISS begin?",
    options: ["1999", "2000", "2001", "2002"],
    correctAnswer: 1,
    hint: "The new millennium year"
  },
  {
    year: 2001,
    event: "Destiny Lab Added",
    fact: "The Destiny laboratory was added, providing the primary research facility for US experiments.",
    question: "What is the name of the US laboratory module?",
    options: ["Harmony", "Destiny", "Atlantis", "Columbus"],
    correctAnswer: 1,
    hint: "It shares a name with a concept about fate"
  },
  {
    year: 2008,
    event: "Kibo Lab Installation",
    fact: "Japan's Kibo laboratory was installed, becoming the largest single ISS module.",
    question: "Which country contributed the Kibo laboratory?",
    options: ["Europe", "Russia", "Japan", "Canada"],
    correctAnswer: 2,
    hint: "Land of the rising sun"
  },
  {
    year: 2010,
    event: "Cupola Installation",
    fact: "The Cupola observation dome was installed, providing 360-degree views of Earth and space.",
    question: "How many windows does the Cupola have?",
    options: ["5", "6", "7", "8"],
    correctAnswer: 2,
    hint: "Lucky number in many cultures"
  },
  {
    year: 2011,
    event: "Space Shuttle Retirement",
    fact: "The Space Shuttle program ended, transitioning crew transport to Soyuz spacecraft.",
    question: "What spacecraft took over crew transport after the Shuttle?",
    options: ["Dragon", "Soyuz", "Orion", "Starliner"],
    correctAnswer: 1,
    hint: "Named after a Soviet spacecraft"
  },
  {
    year: 2012,
    event: "SpaceX Dragon Arrival",
    fact: "SpaceX Dragon became the first commercial spacecraft to dock with the ISS.",
    question: "What was significant about SpaceX Dragon's 2012 mission?",
    options: ["First reusable rocket", "First commercial docking", "Longest mission", "Largest payload"],
    correctAnswer: 1,
    hint: "Private company milestone"
  },
  {
    year: 2014,
    event: "One-Year Mission",
    fact: "Scott Kelly and Mikhail Kornienko began a one-year mission to study long-duration spaceflight effects.",
    question: "How long was the longest continuous ISS mission?",
    options: ["8 months", "1 year", "18 months", "2 years"],
    correctAnswer: 1,
    hint: "365 days approximately"
  },
  {
    year: 2015,
    event: "First Lettuce Harvest",
    fact: "Astronauts ate the first space-grown lettuce, marking progress in space agriculture.",
    question: "What was the first food grown and eaten in space?",
    options: ["Tomatoes", "Lettuce", "Radishes", "Potatoes"],
    correctAnswer: 1,
    hint: "Common salad green"
  },
  {
    year: 2016,
    event: "BEAM Expansion",
    fact: "The BEAM expandable habitat was attached to test inflatable space structures.",
    question: "What does BEAM stand for?",
    options: ["Basic Emergency Air Module", "Bigelow Expandable Activity Module", "Backup Equipment Access Module", "Biological Experiment Analysis Module"],
    correctAnswer: 1,
    hint: "Named after an aerospace company"
  },
  {
    year: 2017,
    event: "Record Spacewalk",
    fact: "Peggy Whitson set the record for most spacewalks by a woman and most time in space by a US astronaut.",
    question: "Who holds the record for most spacewalks by a woman?",
    options: ["Sunita Williams", "Peggy Whitson", "Christina Koch", "Jessica Meir"],
    correctAnswer: 1,
    hint: "Her last name suggests fairness"
  },
  {
    year: 2018,
    event: "20th Anniversary",
    fact: "The ISS celebrated 20 years since the first module launch, marking two decades of construction.",
    question: "How many years of construction did the ISS represent in 2018?",
    options: ["15 years", "18 years", "20 years", "22 years"],
    correctAnswer: 2,
    hint: "Two decades"
  },
  {
    year: 2019,
    event: "All-Female Spacewalk",
    fact: "Christina Koch and Jessica Meir conducted the first all-female spacewalk in ISS history.",
    question: "When was the first all-female spacewalk?",
    options: ["2018", "2019", "2020", "2021"],
    correctAnswer: 1,
    hint: "Year before the pandemic"
  },
  {
    year: 2020,
    event: "Crew Dragon Demo-2",
    fact: "SpaceX Crew Dragon successfully transported astronauts, ending US reliance on Russian Soyuz.",
    question: "What ended US dependence on Russian spacecraft?",
    options: ["Boeing Starliner", "SpaceX Crew Dragon", "Orion capsule", "Dream Chaser"],
    correctAnswer: 1,
    hint: "Elon Musk's company"
  },
  {
    year: 2021,
    event: "Private Axiom Mission",
    fact: "The first fully private crew mission to the ISS launched, opening commercial space travel.",
    question: "What company organized the first private ISS mission?",
    options: ["SpaceX", "Blue Origin", "Axiom Space", "Virgin Galactic"],
    correctAnswer: 2,
    hint: "Shares name with a mathematical principle"
  },
  {
    year: 2023,
    event: "25th Anniversary",
    fact: "The ISS celebrated 25 years of international cooperation and scientific discovery in space.",
    question: "What milestone did the ISS reach in 2023?",
    options: ["20th anniversary", "25th anniversary", "30th anniversary", "First decade"],
    correctAnswer: 1,
    hint: "Quarter century"
  }
];

export function ConnectPlanetCardGame({ onBack, onComplete }: ConnectPlanetCardGameProps) {
  // Create game board with 16 slots (4x4 grid)
  const [gameBoard, setGameBoard] = useState<(GameCard | null)[]>(Array(16).fill(null));
  const [availableCards] = useState<GameCard[]>(() => 
    nasaEvents.map((event, index) => ({ ...event, id: index, player: null }))
  );
  const [currentPlayer, setCurrentPlayer] = useState<1 | 2>(1);
  const [selectedCard, setSelectedCard] = useState<GameCard | null>(null);
  const [showInstructions, setShowInstructions] = useState(true);
  const [gameWon, setGameWon] = useState<1 | 2 | null>(null);
  const [score, setScore] = useState({ player1: 0, player2: 0 });
  const [showHint, setShowHint] = useState(false);

  const checkWin = useCallback((board: (GameCard | null)[], lastPosition: number, player: 1 | 2) => {
    const row = Math.floor(lastPosition / 4);
    const col = lastPosition % 4;

    // Check horizontal
    let count = 1;
    // Check left
    for (let i = col - 1; i >= 0; i--) {
      if (board[row * 4 + i]?.player === player) count++;
      else break;
    }
    // Check right
    for (let i = col + 1; i < 4; i++) {
      if (board[row * 4 + i]?.player === player) count++;
      else break;
    }
    if (count >= 4) return true;

    // Check vertical
    count = 1;
    // Check up
    for (let i = row - 1; i >= 0; i--) {
      if (board[i * 4 + col]?.player === player) count++;
      else break;
    }
    // Check down
    for (let i = row + 1; i < 4; i++) {
      if (board[i * 4 + col]?.player === player) count++;
      else break;
    }
    if (count >= 4) return true;

    // Check diagonal (top-left to bottom-right)
    count = 1;
    // Check up-left
    for (let i = 1; row - i >= 0 && col - i >= 0; i++) {
      if (board[(row - i) * 4 + (col - i)]?.player === player) count++;
      else break;
    }
    // Check down-right
    for (let i = 1; row + i < 4 && col + i < 4; i++) {
      if (board[(row + i) * 4 + (col + i)]?.player === player) count++;
      else break;
    }
    if (count >= 4) return true;

    // Check diagonal (top-right to bottom-left)
    count = 1;
    // Check up-right
    for (let i = 1; row - i >= 0 && col + i < 4; i++) {
      if (board[(row - i) * 4 + (col + i)]?.player === player) count++;
      else break;
    }
    // Check down-left
    for (let i = 1; row + i < 4 && col - i >= 0; i++) {
      if (board[(row + i) * 4 + (col - i)]?.player === player) count++;
      else break;
    }
    if (count >= 4) return true;

    return false;
  }, []);

  const handleCardSelect = (card: GameCard) => {
    if (gameWon) return;
    setSelectedCard(card);
    setShowHint(false);
  };

  const handleSlotClick = (slotIndex: number) => {
    if (!selectedCard || gameWon) return;

    const newBoard = [...gameBoard];
    const cardWithPlayer = { ...selectedCard, player: currentPlayer };
    newBoard[slotIndex] = cardWithPlayer;
    setGameBoard(newBoard);

    // Check for win
    if (checkWin(newBoard, slotIndex, currentPlayer)) {
      setGameWon(currentPlayer);
      const finalScore = currentPlayer === 1 ? score.player1 + 100 : score.player2 + 100;
      setScore(prev => ({
        ...prev,
        [`player${currentPlayer}`]: prev[`player${currentPlayer}` as keyof typeof prev] + 100
      }));
      setTimeout(() => onComplete(finalScore), 2000);
    } else {
      // Switch players
      setCurrentPlayer(currentPlayer === 1 ? 2 : 1);
    }

    setSelectedCard(null);
  };

  const resetGame = () => {
    setGameBoard(Array(16).fill(null));
    setCurrentPlayer(1);
    setSelectedCard(null);
    setGameWon(null);
    setScore({ player1: 0, player2: 0 });
    setShowHint(false);
  };

  const getPlayerColor = (player: 1 | 2) => {
    return player === 1 ? 'from-blue-500 to-cyan-500' : 'from-orange-500 to-red-500';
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
          <h1 className="text-3xl font-bold text-white">Connect the Planet</h1>
          <p className="text-gray-300">Strategic NASA History Card Game</p>
        </div>
        
        <div className="flex gap-2">
          <Button
            onClick={() => setShowInstructions(true)}
            variant="outline"
            size="sm"
            className="border-purple-400/30 text-purple-300 hover:bg-purple-400/10 hover:text-white"
          >
            <Info className="w-4 h-4" />
          </Button>
          <Button
            onClick={resetGame}
            variant="outline"
            size="sm"
            className="border-orange-400/30 text-orange-300 hover:bg-orange-400/10 hover:text-white"
          >
            <RotateCcw className="w-4 h-4" />
          </Button>
        </div>
      </motion.div>

      {/* Instructions Modal */}
      {showInstructions && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
        >
          <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20 max-w-2xl mx-4">
            <h2 className="text-2xl font-bold text-white mb-4">How to Play Connect the Planet</h2>
            <div className="space-y-4 text-gray-300">
              <div className="flex items-start gap-3">
                <Badge className="bg-blue-500 text-white">1</Badge>
                <p>Choose a NASA history card from your collection</p>
              </div>
              <div className="flex items-start gap-3">
                <Badge className="bg-blue-500 text-white">2</Badge>
                <p>Place it on any empty slot in the 4×4 game board</p>
              </div>
              <div className="flex items-start gap-3">
                <Badge className="bg-blue-500 text-white">3</Badge>
                <p>Answer the card's question correctly to claim that slot</p>
              </div>
              <div className="flex items-start gap-3">
                <Badge className="bg-blue-500 text-white">4</Badge>
                <p>Get 4 cards in a row (horizontal, vertical, or diagonal) to win!</p>
              </div>
              <div className="flex items-start gap-3">
                <Badge className="bg-yellow-500 text-black">💡</Badge>
                <p>Use hints when you're stuck - each card has a unique clue!</p>
              </div>
            </div>
            <Button
              onClick={() => setShowInstructions(false)}
              className="w-full mt-6 bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white"
            >
              Start Playing!
            </Button>
          </Card>
        </motion.div>
      )}

      {/* Current Player & Score */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.2 }}
        className="max-w-6xl mx-auto mb-6"
      >
        <div className="flex justify-between items-center">
          <div className="flex items-center gap-4">
            <Badge className={`bg-gradient-to-r ${getPlayerColor(1)} text-white px-4 py-2`}>
              Player 1: {score.player1} pts
            </Badge>
            <Badge className={`bg-gradient-to-r ${getPlayerColor(2)} text-white px-4 py-2`}>
              Player 2: {score.player2} pts
            </Badge>
          </div>
          
          {!gameWon && (
            <div className="flex items-center gap-3">
              <span className="text-white">Current Turn:</span>
              <Badge className={`bg-gradient-to-r ${getPlayerColor(currentPlayer)} text-white px-4 py-2`}>
                Player {currentPlayer}
              </Badge>
            </div>
          )}
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto grid lg:grid-cols-3 gap-8">
        {/* Game Board */}
        <div className="lg:col-span-2">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.4 }}
          >
            <Card className="p-6 bg-white/10 backdrop-blur-md border-white/20">
              <h3 className="text-xl font-bold text-white mb-4 text-center">ISS Mission Board</h3>
              
              <div className="grid grid-cols-4 gap-3">
                {gameBoard.map((card, index) => (
                  <motion.div
                    key={index}
                    onClick={() => !card && handleSlotClick(index)}
                    className={`aspect-square rounded-lg border-2 p-3 cursor-pointer transition-all ${
                      card
                        ? `bg-gradient-to-r ${getPlayerColor(card.player!)} border-white/50`
                        : selectedCard
                        ? 'border-yellow-400 bg-yellow-400/20 hover:bg-yellow-400/30'
                        : 'border-white/30 bg-white/10 hover:bg-white/20'
                    }`}
                    whileHover={{ scale: card ? 1 : 1.05 }}
                    whileTap={{ scale: card ? 1 : 0.95 }}
                  >
                    {card ? (
                      <div className="h-full flex flex-col justify-center text-center">
                        <div className="text-white font-bold text-sm mb-1">{card.year}</div>
                        <div className="text-white text-xs">{card.event}</div>
                        <Badge className="mt-1 bg-white/20 text-white text-xs">
                          P{card.player}
                        </Badge>
                      </div>
                    ) : (
                      <div className="h-full flex items-center justify-center text-gray-400 text-xs">
                        Slot {index + 1}
                      </div>
                    )}
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>

        {/* Card Selection Panel */}
        <div>
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: 0.6 }}
          >
            <Card className="p-6 bg-white/10 backdrop-blur-md border-white/20">
              <h3 className="text-xl font-bold text-white mb-4">NASA History Cards</h3>
              
              {selectedCard && (
                <div className="mb-6 p-4 bg-yellow-500/20 rounded-lg border border-yellow-400/30">
                  <div className="flex justify-between items-start mb-3">
                    <h4 className="text-white font-bold">{selectedCard.year}: {selectedCard.event}</h4>
                    <Button
                      onClick={() => setShowHint(!showHint)}
                      size="sm"
                      variant="outline"
                      className="border-yellow-400/50 text-yellow-400 hover:bg-yellow-400/20"
                    >
                      <Lightbulb className="w-4 h-4" />
                    </Button>
                  </div>
                  
                  <p className="text-gray-300 text-sm mb-4">{selectedCard.fact}</p>
                  
                  <div className="mb-4">
                    <p className="text-white font-medium mb-2">{selectedCard.question}</p>
                    <div className="space-y-2">
                      {selectedCard.options.map((option, index) => (
                        <button
                          key={index}
                          className="w-full text-left p-2 rounded bg-white/10 hover:bg-white/20 text-white text-sm"
                        >
                          {option}
                        </button>
                      ))}
                    </div>
                  </div>
                  
                  {showHint && (
                    <div className="p-3 bg-blue-500/20 rounded border border-blue-400/30">
                      <p className="text-blue-300 text-sm">💡 Hint: {selectedCard.hint}</p>
                    </div>
                  )}
                </div>
              )}

              <div className="space-y-3 max-h-96 overflow-y-auto">
                {availableCards.slice(0, 8).map((card) => (
                  <motion.div
                    key={card.id}
                    onClick={() => handleCardSelect(card)}
                    className={`p-3 rounded-lg border cursor-pointer transition-all ${
                      selectedCard?.id === card.id
                        ? 'border-yellow-400 bg-yellow-400/20'
                        : 'border-white/30 bg-white/10 hover:bg-white/20'
                    }`}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <div className="flex justify-between items-start mb-2">
                      <span className="text-white font-bold text-sm">{card.year}</span>
                      <Badge className="bg-blue-500 text-white text-xs">{card.event}</Badge>
                    </div>
                    <p className="text-gray-300 text-xs">{card.question}</p>
                  </motion.div>
                ))}
              </div>
            </Card>
          </motion.div>
        </div>
      </div>

      {/* Game Won Modal */}
      {gameWon && (
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
        >
          <Card className="p-8 bg-gradient-to-r from-green-500/20 to-blue-500/20 backdrop-blur-md border-green-400/30 text-center max-w-md">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center"
            >
              <Trophy className="w-8 h-8 text-white" />
            </motion.div>
            
            <h3 className="text-3xl font-bold text-white mb-4">
              🎉 Player {gameWon} Wins!
            </h3>
            <p className="text-gray-300 text-lg mb-2">
              Final Score: {gameWon === 1 ? score.player1 : score.player2} points
            </p>
            <p className="text-gray-400 mb-6">
              Excellent knowledge of ISS history! Mission 2 is now unlocked.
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
                className="border-green-400/30 text-green-300 hover:bg-green-400/10 hover:text-white"
              >
                Continue Journey
              </Button>
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
}