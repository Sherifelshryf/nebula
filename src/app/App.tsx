import { useState, useEffect, useMemo, lazy, Suspense } from 'react';
import { motion } from 'motion/react';
import { Button } from './components/ui/button';
import { Login } from './components/Login';
import { HomePage } from './components/HomePage';
import { QRCodeInstructions } from './components/QRCodeInstructions';
import { QRScanInstructions } from './components/QRScanInstructions';
import { QuestionManagement } from './components/QuestionManagement';
import { QuestionViewer } from './components/QuestionViewer';
import { QuestionPage } from './components/QuestionPage';
import { QRCodeGenerator } from './components/QRCodeGenerator';
import { TutorialPage } from './components/TutorialPage';
import { BenefitsPage } from './components/BenefitsPage';
import { TutorialTooltip } from './components/TutorialTooltip';

import { NASANBLSimulator } from './components/NASANBLSimulator';

import { EnhancedCupolaExperience } from './components/EnhancedCupolaExperience';
import { RulesPage } from './components/RulesPage';
import { StarField } from './components/StarField';
import { MovingPlanets } from './components/MovingPlanets';
import { InteractiveGamesHub } from './components/InteractiveGamesHub';
import { QRErrorBoundary } from './components/QRErrorBoundary';
import { CardGame } from './components/CardGame';
import { SuitBalanceChallenge } from './components/SuitBalanceChallenge';
import { MiniLabsExperience } from './components/MiniLabsExperience';
import { NBLMiniGame } from './components/NBLMiniGame';
import { questions, getQuestionsByYear, getQuestionById } from './data/questions';
import { 
  homeTutorialSteps, 
  cupolaTutorialSteps, 
  nblTutorialSteps,
  miniLabsTutorialSteps,
  gamesTutorialSteps
} from './data/tutorial-steps';

// Lazy load Three.js component to prevent multiple instances warning
const ThreeJSNBLSimulator = lazy(() => 
  import('./components/ThreeJSNBLSimulator').then(module => ({ 
    default: module.ThreeJSNBLSimulator 
  }))
);

export type AppScreen = 
  | 'login'
  | 'home'
  | 'qr-instructions'
  | 'qr-scan-instructions'
  | 'question-management'
  | 'qr-generator'
  | 'question-viewer'
  | 'qr-question-page'
  | 'neutral-buoyancy-lab'
  | 'cupola-experience'
  | 'rules'
  | 'interactive-games'
  | 'card-game'
  | 'suit-balance-challenge'
  | 'threejs-nbl-simulator'
  | 'mini-labs'
  | 'tutorial'
  | 'nbl-mini-game'
  | 'benefits';

export interface UserProfile {
  name: string;
  userType: 'admin' | 'user';
  avatar?: string;
}

export interface GameProgress {
  nblCompleted: boolean;
  cupolaCompleted: boolean;
  totalScore: number;
  achievements: string[];
}

interface TutorialState {
  hasSeenTutorial: boolean;
  isFirstLogin: boolean;
}

export default function App() {
  // Initialize state with defaults
  const [currentScreen, setCurrentScreen] = useState<AppScreen>('login');
  const [userProfile, setUserProfile] = useState<UserProfile | null>(null);
  const [currentQuestionId, setCurrentQuestionId] = useState<string | null>(null);
  const [gameProgress, setGameProgress] = useState<GameProgress>({
    nblCompleted: false,
    cupolaCompleted: false,
    totalScore: 0,
    achievements: []
  });
  
  // Tutorial state
  const [tutorialState, setTutorialState] = useState<TutorialState>({
    hasSeenTutorial: false,
    isFirstLogin: true
  });

  // Button tutorial state
  const [showButtonTutorial, setShowButtonTutorial] = useState(false);
  const [currentTutorialStep, setCurrentTutorialStep] = useState(0);

  // Handle QR parameter detection ON MOUNT ONLY
  useEffect(() => {
    console.log('========== QR DETECTION useEffect RUNNING ==========');
    
    // Performance optimization: only check if we're not already in QR mode
    if (currentScreen === 'qr-question-page') {
      console.log('Already in QR mode, skipping detection');
      return;
    }
    
    const urlParams = new URLSearchParams(window.location.search);
    const qrParam = urlParams.get('qr');
    
    console.log('URL:', window.location.href);
    console.log('QR Param:', qrParam);
    
    if (qrParam) {
      const question = getQuestionById(qrParam);
      console.log('Question found:', question);
      
      if (question) {
        console.log('✅ Setting state to QR mode');
        setCurrentScreen('qr-question-page');
        setCurrentQuestionId(qrParam);
        
        // Clear the URL parameter after a delay to prevent bookmarking/sharing
        // Increased delay for slower devices and better user experience
        const cleanupTimer = setTimeout(() => {
          console.log('Cleaning up QR parameter from URL');
          try {
            const currentUrl = new URL(window.location.href);
            currentUrl.searchParams.delete('qr');
            window.history.replaceState({}, document.title, currentUrl.pathname);
          } catch (error) {
            console.error('Error cleaning up URL parameter:', error);
          }
        }, 5000);
        
        // Cleanup function to clear timer if component unmounts
        return () => clearTimeout(cleanupTimer);
      } else {
        console.log('❌ Question not found for ID:', qrParam);
        // Clear invalid QR parameter immediately
        try {
          const currentUrl = new URL(window.location.href);
          currentUrl.searchParams.delete('qr');
          window.history.replaceState({}, document.title, currentUrl.pathname);
        } catch (error) {
          console.error('Error cleaning up invalid QR parameter:', error);
        }
      }
    } else {
      console.log('No QR param detected');
    }
  }, []); // Empty dependency array = run once on mount

  const navigateToScreen = (screen: AppScreen) => {
    setCurrentScreen(screen);
  };

  const handleLoginComplete = (userType: 'admin' | 'user', userName: string, avatar?: string) => {
    setUserProfile({ name: userName, userType, avatar });
    setCurrentScreen('home');
    
    // Check if user has seen tutorial (kept for tracking but no auto-start)
    const hasSeenTutorial = localStorage.getItem(`tutorial_seen_${userName}`) === 'true';
    
    setTutorialState({
      hasSeenTutorial,
      isFirstLogin: false
    });

    // Removed automatic tutorial start - now manual via button
  };

  const handleTutorialNext = () => {
    const steps = getTutorialStepsForScreen();
    if (currentTutorialStep < steps.length - 1) {
      setCurrentTutorialStep(currentTutorialStep + 1);
    } else {
      handleTutorialSkip();
    }
  };

  const handleTutorialSkip = () => {
    setShowButtonTutorial(false);
    setCurrentTutorialStep(0);
    if (userProfile) {
      localStorage.setItem(`button_tutorial_seen_${userProfile.name}`, 'true');
    }
  };

  const startTutorial = () => {
    setShowButtonTutorial(true);
    setCurrentTutorialStep(0);
  };

  const getTutorialStepsForScreen = () => {
    switch (currentScreen) {
      case 'home':
        return homeTutorialSteps;
      case 'cupola-experience':
        return cupolaTutorialSteps;
      case 'neutral-buoyancy-lab':
        return nblTutorialSteps;
      case 'mini-labs':
        return miniLabsTutorialSteps;
      case 'interactive-games':
        return gamesTutorialSteps;
      default:
        return [];
    }
  };



  const updateGameProgress = (updates: Partial<GameProgress>) => {
    setGameProgress(prev => ({ ...prev, ...updates }));
  };

  const addScore = (points: number) => {
    setGameProgress(prev => ({ ...prev, totalScore: prev.totalScore + points }));
  };

  const addAchievement = (achievement: string) => {
    setGameProgress(prev => ({
      ...prev,
      achievements: [...prev.achievements, achievement]
    }));
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 relative overflow-hidden">
      <StarField />
      <MovingPlanets />
      
      <div className="relative z-10">

        {currentScreen === 'login' && (
          <Login onComplete={handleLoginComplete} />
        )}
        
        {currentScreen === 'home' && userProfile && (
          <HomePage 
            userProfile={userProfile}
            gameProgress={gameProgress}
            onNavigate={navigateToScreen}
            onShowTutorial={startTutorial}
          />
        )}

        {currentScreen === 'tutorial' && (
          <TutorialPage onBack={() => navigateToScreen('home')} />
        )}

        {currentScreen === 'benefits' && (
          <BenefitsPage onBack={() => navigateToScreen('home')} />
        )}
        
        {currentScreen === 'qr-instructions' && (
          <QRCodeInstructions 
            onBack={() => navigateToScreen('home')}
          />
        )}

        {currentScreen === 'qr-scan-instructions' && (
          <QRScanInstructions 
            onBack={() => navigateToScreen('home')}
          />
        )}

        {currentScreen === 'question-management' && userProfile && (
          <QuestionManagement 
            onBack={() => navigateToScreen('home')}
            onNavigateToQRGenerator={() => navigateToScreen('qr-generator')}
            userType={userProfile.userType}
          />
        )}

        {currentScreen === 'qr-generator' && (
          <QRCodeGenerator 
            onBack={() => navigateToScreen('question-management')}
          />
        )}


        
        {currentScreen === 'question-viewer' && currentQuestionId && (
          <QuestionViewer 
            questionId={currentQuestionId}
            onBack={() => {
              setCurrentQuestionId(null);
              navigateToScreen(userProfile ? 'home' : 'login');
            }}
            onComplete={(correct) => {
              if (correct && userProfile) {
                addScore(100);
                addAchievement(`Answered ${currentQuestionId} correctly`);
              }
              setCurrentQuestionId(null);
              navigateToScreen(userProfile ? 'home' : 'login');
            }}
          />
        )}

        {currentScreen === 'qr-question-page' && currentQuestionId && (
          <QRErrorBoundary onReset={() => {
            setCurrentQuestionId(null);
            setCurrentScreen('login');
          }}>
            {(() => {
              console.log('🎯 QR QUESTION PAGE BLOCK EXECUTING');
              console.log('currentQuestionId in render:', currentQuestionId);
              const question = getQuestionById(currentQuestionId);
              console.log('Question lookup result:', question);
              return question ? (
                <div>
                  <QuestionPage 
                    question={question}
                  />
                  {/* Hidden dev info for testing */}
                  {process.env.NODE_ENV === 'development' && (
                    <div className="fixed bottom-4 right-4 bg-blue-900/80 text-white p-2 rounded text-xs">
                      QR Page: {question.id}
                    </div>
                  )}
                </div>
              ) : (
                <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
                  <div className="text-center text-white">
                    <h1 className="text-2xl font-bold mb-4">Question Not Found</h1>
                    <p className="text-gray-300">The QR code you scanned is invalid or the question has been removed.</p>
                    <Button 
                      onClick={() => {
                        setCurrentQuestionId(null);
                        setCurrentScreen('login');
                      }}
                      className="mt-4 bg-blue-600 hover:bg-blue-700"
                    >
                      Return to Login
                    </Button>
                  </div>
                </div>
              );
            })()}
          </QRErrorBoundary>
        )}
        
        {currentScreen === 'neutral-buoyancy-lab' && (
          <NASANBLSimulator 
            onBack={() => navigateToScreen('home')}
            onComplete={(score) => {
              addScore(score);
              updateGameProgress({ nblCompleted: true });
              if (score >= 800) addAchievement('NBL Mission Specialist');
              if (score >= 1200) addAchievement('Elite EVA Trainer');
            }}
          />
        )}


        
        {currentScreen === 'cupola-experience' && (
          <EnhancedCupolaExperience 
            onBack={() => navigateToScreen('home')}
            onComplete={(score) => {
              addScore(score);
              updateGameProgress({ cupolaCompleted: true });
              if (score >= 700) addAchievement('Earth Monitoring Specialist');
              // Check for final completion
              if (gameProgress.nblCompleted) {
                addAchievement('ISS Master Explorer');
              }
            }}
          />
        )}
        

        
        {currentScreen === 'rules' && (
          <RulesPage onBack={() => navigateToScreen('home')} />
        )}

        {currentScreen === 'interactive-games' && (
          <InteractiveGamesHub onBack={() => navigateToScreen('home')} />
        )}

        {currentScreen === 'card-game' && (
          <CardGame onBack={() => navigateToScreen('home')} />
        )}

        {currentScreen === 'suit-balance-challenge' && (
          <SuitBalanceChallenge 
            onBack={() => navigateToScreen('home')}
            onComplete={(score) => {
              addScore(score);
              addAchievement('NBL Balance Master');
            }}
          />
        )}

        {currentScreen === 'threejs-nbl-simulator' && (
          <Suspense fallback={
            <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 flex items-center justify-center">
              <div className="text-center text-white">
                <div className="w-16 h-16 border-4 border-blue-500 border-t-transparent rounded-full animate-spin mx-auto mb-4"></div>
                <p className="text-xl">Loading 3D Simulator...</p>
              </div>
            </div>
          }>
            <ThreeJSNBLSimulator 
              onBack={() => navigateToScreen('home')}
              onComplete={(score) => {
                addScore(score);
                addAchievement('3D Physics Master');
              }}
            />
          </Suspense>
        )}

        {currentScreen === 'mini-labs' && (
          <MiniLabsExperience onBack={() => navigateToScreen('home')} />
        )}

        {currentScreen === 'nbl-mini-game' && (
          <NBLMiniGame 
            onBack={() => navigateToScreen('home')}
            onComplete={(score) => {
              addScore(score);
              addAchievement('NBL Mini-Game Master');
            }}
          />
        )}

        {/* Button Tutorial Tooltip */}
        {showButtonTutorial && getTutorialStepsForScreen().length > 0 && (
          <TutorialTooltip
            step={getTutorialStepsForScreen()[currentTutorialStep]}
            currentStep={currentTutorialStep + 1}
            totalSteps={getTutorialStepsForScreen().length}
            onNext={handleTutorialNext}
            onSkip={handleTutorialSkip}
          />
        )}
      </div>
    </div>
  );
}