import { motion } from 'motion/react';
import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { GameLevel } from '../types/game';
import { ArrowLeft, Calendar, Star, Rocket, CheckCircle, Info, Gamepad2 } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { Mission360Viewer } from './Mission360Viewer';
import { SpacewalkSimulator } from './mini-games/SpacewalkSimulator';
import { EarthSpottingGame } from './mini-games/EarthSpottingGame';
import { NeutralBuoyancyGame } from './mini-games/NeutralBuoyancyGame';
import { ISSModuleBuilder } from './ISSModuleBuilder';
import { FloatingAvatars } from './FloatingAvatars';
import { GameFeedback, AudioFeedback } from './GameFeedback';
import { CupolaExperience } from './CupolaExperience';
import { EnhancedNBLTraining } from './EnhancedNBLTraining';
import { NASAEducationPanel } from './NASAEducationPanel';
import { ConnectFourTimeline } from './ConnectFourTimeline';
import { MiniLabsExperience } from './MiniLabsExperience';

interface LevelViewProps {
  level: GameLevel;
  onComplete: () => void;
  onBack: () => void;
  isCompleted: boolean;
  completedLevels?: number[];
  onCupolaUse?: () => void;
  onNBLCompletion?: () => void;
  onMiniLabCompletion?: () => void;
}

export function LevelView({ level, onComplete, onBack, isCompleted, completedLevels = [], onCupolaUse, onNBLCompletion, onMiniLabCompletion }: LevelViewProps) {
  const [miniGameCompleted, setMiniGameCompleted] = useState(false);
  const [cupolaCompleted, setCupolaCompleted] = useState(false);
  const [nblCompleted, setNblCompleted] = useState(false);
  const [timelineCompleted, setTimelineCompleted] = useState(false);
  const [labsCompleted, setLabsCompleted] = useState(false);
  const [showSuccessFeedback, setShowSuccessFeedback] = useState(false);
  const [showAudioFeedback, setShowAudioFeedback] = useState(false);
  const [audioFeedbackType, setAudioFeedbackType] = useState<'ping' | 'whoosh' | 'success' | 'rocket'>('success');

  const handleMiniGameComplete = () => {
    setMiniGameCompleted(true);
    setShowSuccessFeedback(true);
    setAudioFeedbackType('success');
    setShowAudioFeedback(true);
    setTimeout(() => setShowAudioFeedback(false), 600);
  };

  const handleCupolaComplete = () => {
    setCupolaCompleted(true);
    setShowSuccessFeedback(true);
    setAudioFeedbackType('success');
    onCupolaUse?.();
    setShowAudioFeedback(true);
    setTimeout(() => setShowAudioFeedback(false), 600);
  };

  const handleNBLComplete = () => {
    setNblCompleted(true);
    setShowSuccessFeedback(true);
    setAudioFeedbackType('success');
    onNBLCompletion?.();
    setShowAudioFeedback(true);
    setTimeout(() => setShowAudioFeedback(false), 600);
  };

  const handleTimelineComplete = () => {
    setTimelineCompleted(true);
    setShowSuccessFeedback(true);
    setAudioFeedbackType('success');
    setShowAudioFeedback(true);
    setTimeout(() => setShowAudioFeedback(false), 600);
  };

  const handleLabsComplete = () => {
    setLabsCompleted(true);
    setShowSuccessFeedback(true);
    setAudioFeedbackType('success');
    onMiniLabCompletion?.();
    setShowAudioFeedback(true);
    setTimeout(() => setShowAudioFeedback(false), 600);
  };

  const handleLevelComplete = () => {
    setShowSuccessFeedback(true);
    setAudioFeedbackType('rocket');
    setShowAudioFeedback(true);
    setTimeout(() => {
      setShowAudioFeedback(false);
      onComplete();
    }, 2000);
  };

  const getMiniGameForLevel = () => {
    const gameType = (level.id - 1) % 3;
    switch (gameType) {
      case 0:
        return <SpacewalkSimulator onComplete={handleMiniGameComplete} isCompleted={miniGameCompleted} />;
      case 1:
        return <EarthSpottingGame onComplete={handleMiniGameComplete} isCompleted={miniGameCompleted} />;
      case 2:
        return <NeutralBuoyancyGame onComplete={handleMiniGameComplete} isCompleted={miniGameCompleted} />;
      default:
        return <SpacewalkSimulator onComplete={handleMiniGameComplete} isCompleted={miniGameCompleted} />;
    }
  };
  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-blue-900 to-purple-900 relative overflow-hidden">
      {/* Floating Guide Avatar */}
      <FloatingAvatars variant="guide" position="bottom-right" />
      
      {/* Game Feedback */}
      <GameFeedback
        type="completion"
        message={showSuccessFeedback && miniGameCompleted ? "Mini-Game Completed!" : "Mission Accomplished!"}
        show={showSuccessFeedback}
        onComplete={() => setShowSuccessFeedback(false)}
      />
      
      {/* Audio Feedback */}
      {showAudioFeedback && <AudioFeedback type={audioFeedbackType} />}
      {/* Background Image */}
      <div className="absolute inset-0 opacity-20">
        {level.imageUrl ? (
          <ImageWithFallback
            src={level.imageUrl}
            alt={`ISS ${level.year}`}
            className="w-full h-full object-cover"
          />
        ) : (
          <div className="w-full h-full bg-gradient-to-br from-blue-900/50 to-purple-900/50" />
        )}
      </div>

      {/* Floating particles */}
      <div className="absolute inset-0">
        {[...Array(20)].map((_, i) => (
          <motion.div
            key={i}
            className="absolute w-1 h-1 bg-white rounded-full"
            style={{
              left: `${Math.random() * 100}%`,
              top: `${Math.random() * 100}%`,
            }}
            animate={{
              y: [-10, 10, -10],
              opacity: [0.3, 1, 0.3],
            }}
            transition={{
              duration: 3 + Math.random() * 2,
              repeat: Infinity,
              delay: Math.random() * 2,
            }}
          />
        ))}
      </div>

      <div className="relative z-10 p-8">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="flex items-center justify-between mb-8"
        >
          <Button
            onClick={() => {
              console.log('Back button clicked');
              onBack();
            }}
            variant="ghost"
            className="text-white hover:bg-white/10"
          >
            <ArrowLeft className="w-5 h-5 mr-2" />
            Back to Timeline
          </Button>
          
          {isCompleted && (
            <Badge className="bg-green-600 hover:bg-green-600">
              <CheckCircle className="w-4 h-4 mr-2" />
              Mission Complete
            </Badge>
          )}
        </motion.div>

        <div className="max-w-4xl mx-auto">
          {/* Mission Header */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-center mb-12"
          >
            <div className="flex items-center justify-center mb-4">
              <Calendar className="w-6 h-6 text-blue-400 mr-3" />
              <span className="text-2xl font-bold text-blue-400">{level.year}</span>
            </div>
            
            <h1 className="text-5xl font-bold text-white mb-4 leading-tight">
              {level.title}
            </h1>
            
            <p className="text-xl text-gray-300 max-w-2xl mx-auto">
              {level.description}
            </p>
          </motion.div>

          {/* Timeline Experience - Full Width */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.3 }}
            className="mb-8"
          >
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="p-6">
                <h3 className="text-white font-semibold mb-4 flex items-center">
                  <Calendar className="w-5 h-5 mr-2 text-blue-400" />
                  ISS History Timeline Explorer
                </h3>
                <ConnectFourTimeline
                  completedLevels={completedLevels}
                  onYearSelect={(year) => console.log('Year selected:', year)}
                  onComplete={handleTimelineComplete}
                />
                {timelineCompleted && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-3 p-3 bg-blue-600/20 rounded-lg border border-blue-400/30"
                  >
                    <div className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-blue-400 mr-2" />
                      <span className="text-blue-200 font-semibold text-sm">Timeline Exploration Complete!</span>
                    </div>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* Mission Content - Upper Row */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="grid lg:grid-cols-2 gap-6 mb-8"
          >
            {/* Left Column - Mission Details */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="p-8">
                <div className="flex items-center mb-6">
                  <Info className="w-6 h-6 text-blue-400 mr-3" />
                  <h2 className="text-2xl font-bold text-white">Mission Details</h2>
                </div>
                
                <p className="text-gray-300 leading-relaxed mb-6">
                  {level.content}
                </p>
                
                <div className="bg-blue-500/20 rounded-lg p-4 border border-blue-400/30 mb-6">
                  <div className="flex items-center mb-2">
                    <Star className="w-5 h-5 text-yellow-400 mr-2" />
                    <span className="text-white font-semibold">Key Milestone</span>
                  </div>
                  <p className="text-blue-200">{level.milestone}</p>
                </div>

                {/* Mission Experience */}
                <div className="space-y-4">
                  {/* ISS Module Builder */}
                  <div>
                    <h3 className="text-white font-semibold mb-3 flex items-center">
                      <Rocket className="w-5 h-5 mr-2 text-purple-400" />
                      Station Configuration
                    </h3>
                    <ISSModuleBuilder 
                      completedLevels={completedLevels}
                      currentLevel={level.id}
                    />
                  </div>

                  {/* 360 Viewer */}
                  <div>
                    <Mission360Viewer 
                      missionId={level.id}
                      missionYear={level.year}
                      missionTitle={level.title}
                    />
                  </div>
                </div>
              </CardContent>
            </Card>

            {/* Right Column - Training Experiences */}
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="p-6">
                <div className="space-y-6">
                  {/* NBL Training Section */}
                  <div>
                    <h3 className="text-white font-semibold mb-4 flex items-center">
                      <Gamepad2 className="w-5 h-5 mr-2 text-green-400" />
                      Neutral Buoyancy Lab Training
                    </h3>
                    <EnhancedNBLTraining
                      mission={`${level.year} - ${level.title}`}
                      trainingType="EVA and Module Operations"
                      onComplete={handleNBLComplete}
                      isCompleted={nblCompleted}
                    />
                    {nblCompleted && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mt-3 p-3 bg-green-600/20 rounded-lg border border-green-400/30"
                      >
                        <div className="flex items-center">
                          <CheckCircle className="w-4 h-4 text-green-400 mr-2" />
                          <span className="text-green-200 font-semibold text-sm">NBL Training Complete!</span>
                        </div>
                      </motion.div>
                    )}
                  </div>

                  {/* Cupola Experience Section */}
                  <div>
                    <h3 className="text-white font-semibold mb-4 flex items-center">
                      <Star className="w-5 h-5 mr-2 text-blue-400" />
                      Cupola Earth Observation
                    </h3>
                    <CupolaExperience 
                      onComplete={handleCupolaComplete}
                      isCompleted={cupolaCompleted}
                    />
                    {cupolaCompleted && (
                      <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="mt-3 p-3 bg-blue-600/20 rounded-lg border border-blue-400/30"
                      >
                        <div className="flex items-center">
                          <CheckCircle className="w-4 h-4 text-blue-400 mr-2" />
                          <span className="text-blue-200 font-semibold text-sm">Earth Observation Complete!</span>
                        </div>
                      </motion.div>
                    )}
                  </div>
                </div>
              </CardContent>
            </Card>
          </motion.div>

          {/* Mini-Labs Experience - Full Width */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="mb-8"
          >
            <Card className="bg-white/10 backdrop-blur-md border-white/20">
              <CardContent className="p-6">
                <h3 className="text-white font-semibold mb-4 flex items-center">
                  <Gamepad2 className="w-5 h-5 mr-2 text-purple-400" />
                  Space Science Mini-Labs
                </h3>
                <MiniLabsExperience
                  onComplete={handleLabsComplete}
                  isCompleted={labsCompleted}
                />
                {labsCompleted && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.8 }}
                    animate={{ opacity: 1, scale: 1 }}
                    className="mt-3 p-3 bg-purple-600/20 rounded-lg border border-purple-400/30"
                  >
                    <div className="flex items-center">
                      <CheckCircle className="w-4 h-4 text-purple-400 mr-2" />
                      <span className="text-purple-200 font-semibold text-sm">All Mini-Labs Complete!</span>
                    </div>
                  </motion.div>
                )}
              </CardContent>
            </Card>
          </motion.div>

          {/* NASA Education Panel - Full Width */}
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.7 }}
            className="mb-12"
          >
            <NASAEducationPanel levelId={level.id} levelYear={level.year} />
          </motion.div>

          {/* Complete Mission Button */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="text-center"
          >
            <Button
              onClick={() => {
                console.log('Complete button clicked');
                handleLevelComplete();
              }}
              disabled={isCompleted || !nblCompleted || !cupolaCompleted || !timelineCompleted || !labsCompleted}
              size="lg"
              className={`px-8 py-4 text-lg font-semibold rounded-full transform transition-all duration-300 hover:scale-105 ${
                isCompleted
                  ? 'bg-green-600 hover:bg-green-600 cursor-default'
                  : nblCompleted && cupolaCompleted && timelineCompleted && labsCompleted
                  ? 'bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700'
                  : 'bg-gray-600 cursor-not-allowed opacity-50'
              }`}
            >
              {isCompleted ? (
                <>
                  <CheckCircle className="w-5 h-5 mr-2" />
                  Mission Completed
                </>
              ) : (
                <>
                  <Star className="w-5 h-5 mr-2" />
                  Complete Mission
                </>
              )}
            </Button>
            
            {!isCompleted && (!nblCompleted || !cupolaCompleted || !timelineCompleted || !labsCompleted) && (
              <p className="text-gray-400 text-sm mt-4">
                Complete all four components: Timeline Explorer, NBL Training, Cupola Experience, and Mini-Labs
              </p>
            )}
            {!isCompleted && nblCompleted && cupolaCompleted && timelineCompleted && labsCompleted && (
              <p className="text-green-400 text-sm mt-4">
                All NASA experiences complete! Ready to complete the mission
              </p>
            )}
          </motion.div>
        </div>
      </div>
    </div>
  );
}