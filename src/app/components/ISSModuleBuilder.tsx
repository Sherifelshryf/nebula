import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { Puzzle, CheckCircle } from 'lucide-react';

interface ISSModuleBuilderProps {
  completedLevels: number[];
  currentLevel?: number;
}

interface ModulePiece {
  id: number;
  name: string;
  year: number;
  color: string;
  shape: string;
  position: { x: number; y: number };
  size: { width: number; height: number };
}

const MODULE_PIECES: ModulePiece[] = [
  {
    id: 1,
    name: "Zarya",
    year: 1998,
    color: "bg-blue-500",
    shape: "rounded-lg",
    position: { x: 50, y: 50 },
    size: { width: 60, height: 20 }
  },
  {
    id: 2,
    name: "Unity",
    year: 2000,
    color: "bg-green-500",
    shape: "rounded-full",
    position: { x: 110, y: 55 },
    size: { width: 15, height: 15 }
  },
  {
    id: 3,
    name: "Destiny",
    year: 2001,
    color: "bg-purple-500",
    shape: "rounded-lg",
    position: { x: 125, y: 45 },
    size: { width: 40, height: 25 }
  },
  {
    id: 4,
    name: "Quest",
    year: 2005,
    color: "bg-yellow-500",
    shape: "rounded",
    position: { x: 165, y: 35 },
    size: { width: 20, height: 15 }
  },
  {
    id: 5,
    name: "Kibo",
    year: 2008,
    color: "bg-red-500",
    shape: "rounded-lg",
    position: { x: 40, y: 25 },
    size: { width: 50, height: 20 }
  },
  {
    id: 6,
    name: "Cupola",
    year: 2011,
    color: "bg-cyan-500",
    shape: "rounded-full",
    position: { x: 90, y: 25 },
    size: { width: 18, height: 18 }
  },
  {
    id: 7,
    name: "PMM",
    year: 2015,
    color: "bg-orange-500",
    shape: "rounded",
    position: { x: 30, y: 50 },
    size: { width: 20, height: 30 }
  },
  {
    id: 8,
    name: "BEAM",
    year: 2019,
    color: "bg-pink-500",
    shape: "rounded-lg",
    position: { x: 165, y: 55 },
    size: { width: 25, height: 20 }
  },
  {
    id: 9,
    name: "Dragon",
    year: 2020,
    color: "bg-indigo-500",
    shape: "rounded-full",
    position: { x: 125, y: 25 },
    size: { width: 20, height: 20 }
  },
  {
    id: 10,
    name: "Gateway",
    year: 2023,
    color: "bg-emerald-500",
    shape: "rounded-lg",
    position: { x: 70, y: 70 },
    size: { width: 45, height: 15 }
  }
];

export function ISSModuleBuilder({ completedLevels, currentLevel }: ISSModuleBuilderProps) {
  const completedPieces = MODULE_PIECES.filter(piece => 
    completedLevels.includes(piece.id)
  );

  const nextPiece = currentLevel ? MODULE_PIECES.find(piece => 
    piece.id === currentLevel
  ) : null;

  const totalModules = MODULE_PIECES.length;
  const progressPercentage = (completedPieces.length / totalModules) * 100;

  return (
    <Card className="bg-white/10 backdrop-blur-md border-white/20">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="flex items-center">
            <Puzzle className="w-5 h-5 text-blue-400 mr-2" />
            <h3 className="text-white font-semibold">ISS Assembly Progress</h3>
          </div>
          <Badge variant="outline" className="border-blue-400 text-blue-400">
            {completedPieces.length}/{totalModules} Modules
          </Badge>
        </div>

        {/* Progress Bar */}
        <div className="mb-6">
          <div className="flex justify-between text-sm text-gray-400 mb-2">
            <span>Assembly Progress</span>
            <span>{progressPercentage.toFixed(0)}%</span>
          </div>
          <div className="w-full bg-gray-700 rounded-full h-2 overflow-hidden">
            <motion.div
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${progressPercentage}%` }}
              transition={{ duration: 1, ease: "easeOut" }}
            />
          </div>
        </div>

        {/* ISS Assembly Visualization */}
        <div className="relative bg-gradient-to-br from-slate-900 to-black rounded-lg h-48 overflow-hidden border border-white/10">
          {/* Stars background */}
          {[...Array(30)].map((_, i) => (
            <div
              key={i}
              className="absolute w-0.5 h-0.5 bg-white rounded-full opacity-60"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
              }}
            />
          ))}

          {/* Earth curve */}
          <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-blue-600/30 to-transparent rounded-b-lg" />

          {/* Completed modules */}
          <AnimatePresence>
            {completedPieces.map((piece, index) => (
              <motion.div
                key={piece.id}
                className={`absolute ${piece.color} ${piece.shape} opacity-90`}
                style={{
                  left: `${piece.position.x}px`,
                  top: `${piece.position.y}px`,
                  width: `${piece.size.width}px`,
                  height: `${piece.size.height}px`,
                }}
                initial={{ 
                  scale: 0, 
                  opacity: 0, 
                  rotate: -180 
                }}
                animate={{ 
                  scale: 1, 
                  opacity: 0.9, 
                  rotate: 0 
                }}
                transition={{ 
                  duration: 0.8, 
                  delay: index * 0.2,
                  type: "spring",
                  stiffness: 100
                }}
                whileHover={{ 
                  scale: 1.1, 
                  opacity: 1,
                  transition: { duration: 0.2 }
                }}
              >
                {/* Module glow effect */}
                <div className="absolute inset-0 bg-white/20 rounded-full blur-sm animate-pulse" />
                
                {/* Module label */}
                <motion.div
                  className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-black/70 px-2 py-1 rounded text-xs text-white opacity-0 hover:opacity-100 transition-opacity"
                  whileHover={{ opacity: 1 }}
                >
                  {piece.name} ({piece.year})
                </motion.div>
              </motion.div>
            ))}
          </AnimatePresence>

          {/* Next piece preview */}
          {nextPiece && !completedLevels.includes(nextPiece.id) && (
            <motion.div
              className="absolute border-2 border-dashed border-yellow-400/50"
              style={{
                left: `${nextPiece.position.x}px`,
                top: `${nextPiece.position.y}px`,
                width: `${nextPiece.size.width}px`,
                height: `${nextPiece.size.height}px`,
              }}
              animate={{
                opacity: [0.3, 0.7, 0.3],
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
              }}
            >
              <div className="absolute -top-6 left-1/2 transform -translate-x-1/2 bg-yellow-600/80 px-2 py-1 rounded text-xs text-white">
                Next: {nextPiece.name}
              </div>
            </motion.div>
          )}

          {/* Connection lines between modules */}
          {completedPieces.length > 1 && (
            <svg className="absolute inset-0 w-full h-full pointer-events-none">
              {completedPieces.slice(0, -1).map((piece, index) => {
                const nextPiece = completedPieces[index + 1];
                if (!nextPiece) return null;
                
                return (
                  <motion.line
                    key={`${piece.id}-${nextPiece.id}`}
                    x1={piece.position.x + piece.size.width / 2}
                    y1={piece.position.y + piece.size.height / 2}
                    x2={nextPiece.position.x + nextPiece.size.width / 2}
                    y2={nextPiece.position.y + nextPiece.size.height / 2}
                    stroke="rgba(255, 255, 255, 0.3)"
                    strokeWidth="1"
                    strokeDasharray="2,2"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ duration: 1, delay: index * 0.3 }}
                  />
                );
              })}
            </svg>
          )}
        </div>

        {/* Module List */}
        <div className="mt-4 space-y-2 max-h-32 overflow-y-auto">
          {MODULE_PIECES.map((piece) => {
            const isCompleted = completedLevels.includes(piece.id);
            const isCurrent = currentLevel === piece.id;
            
            return (
              <motion.div
                key={piece.id}
                className={`flex items-center justify-between p-2 rounded-lg transition-colors ${
                  isCompleted 
                    ? 'bg-green-600/20 border border-green-400/30' 
                    : isCurrent
                    ? 'bg-yellow-600/20 border border-yellow-400/30'
                    : 'bg-white/5 border border-white/10'
                }`}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: piece.id * 0.1 }}
              >
                <div className="flex items-center">
                  <div 
                    className={`w-4 h-4 ${piece.shape} ${piece.color} mr-3 ${
                      !isCompleted ? 'opacity-50' : ''
                    }`} 
                  />
                  <div>
                    <span className={`text-sm font-medium ${
                      isCompleted ? 'text-white' : 'text-gray-400'
                    }`}>
                      {piece.name}
                    </span>
                    <span className="text-xs text-gray-500 ml-2">
                      {piece.year}
                    </span>
                  </div>
                </div>
                
                {isCompleted && (
                  <CheckCircle className="w-4 h-4 text-green-400" />
                )}
                {isCurrent && !isCompleted && (
                  <motion.div
                    animate={{ rotate: 360 }}
                    transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
                    className="w-4 h-4 border-2 border-yellow-400 border-t-transparent rounded-full"
                  />
                )}
              </motion.div>
            );
          })}
        </div>

        {completedPieces.length === totalModules && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="mt-4 text-center p-4 bg-green-600/20 rounded-lg border border-green-400/30"
          >
            <div className="text-2xl mb-2">🎉</div>
            <h4 className="text-white font-bold">ISS Assembly Complete!</h4>
            <p className="text-green-200 text-sm">
              25 years of international cooperation achieved!
            </p>
          </motion.div>
        )}
      </CardContent>
    </Card>
  );
}