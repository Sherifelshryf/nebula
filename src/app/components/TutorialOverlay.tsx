import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { X, ChevronRight, SkipForward } from 'lucide-react';

interface TutorialStep {
  id: string;
  title: string;
  description: string;
  targetSelector: string;
  position: 'top' | 'bottom' | 'left' | 'right';
}

const tutorialSteps: TutorialStep[] = [
  {
    id: 'rules-info',
    title: 'Rules & Information',
    description: 'Click this button to learn about the ISS history game rules, mission objectives, and how to play the card game with QR codes.',
    targetSelector: '[data-tutorial="rules-info"]',
    position: 'bottom'
  },
  {
    id: 'mission-progress',
    title: 'Mission Progress',
    description: 'Track your astronaut training progress here. See your completed missions, scores, and achievements as you advance through the program.',
    targetSelector: '[data-tutorial="mission-progress"]',
    position: 'bottom'
  },
  {
    id: 'connect-planets-info',
    title: 'Connect the Planets - How to Play',
    description: 'Learn how to play our educational card game. This explains the rules for the physical card game using QR codes.',
    targetSelector: '[data-tutorial="connect-planets-info"]',
    position: 'bottom'
  },
  {
    id: 'connect-planets-play',
    title: 'Play Connect the Planets',
    description: 'Start the card game experience! This will take you to the game interface where you can scan QR codes and answer questions.',
    targetSelector: '[data-tutorial="connect-planets-play"]',
    position: 'bottom'
  },
  {
    id: 'nbl-training',
    title: 'Neutral Buoyancy Laboratory',
    description: 'Begin astronaut training in our NBL simulator. Experience underwater training like real NASA astronauts use to prepare for spacewalks.',
    targetSelector: '[data-tutorial="nbl-training"]',
    position: 'bottom'
  },
  {
    id: 'cupola-experience',
    title: 'ISS Cupola Observatory',
    description: 'Enter the ISS Cupola to observe Earth from space. View authentic NASA images and learn about Earth monitoring from the International Space Station.',
    targetSelector: '[data-tutorial="cupola-experience"]',
    position: 'bottom'
  },
  {
    id: 'science-experiments',
    title: 'Interactive Science Experiments',
    description: 'Explore hands-on mini-lab experiments that demonstrate space physics concepts. Perfect for understanding how things work differently in space.',
    targetSelector: '[data-tutorial="science-experiments"]',
    position: 'bottom'
  },
  {
    id: 'mission-control',
    title: 'Mission Control Center',
    description: 'View your overall mission progress, leaderboard standings, and achievements. Track your journey to becoming a certified space explorer.',
    targetSelector: '[data-tutorial="mission-control"]',
    position: 'bottom'
  }
];

interface TutorialOverlayProps {
  isVisible: boolean;
  onComplete: () => void;
  onSkip: () => void;
}

export function TutorialOverlay({ isVisible, onComplete, onSkip }: TutorialOverlayProps) {
  const [currentStep, setCurrentStep] = useState(0);
  const [targetPosition, setTargetPosition] = useState({ x: 0, y: 0, width: 0, height: 0 });

  useEffect(() => {
    if (!isVisible) return;

    const updatePosition = () => {
      const step = tutorialSteps[currentStep];
      const element = document.querySelector(step.targetSelector);
      
      if (element) {
        const rect = element.getBoundingClientRect();
        setTargetPosition({
          x: rect.left,
          y: rect.top,
          width: rect.width,
          height: rect.height
        });
      }
    };

    // Initial position
    updatePosition();

    // Update on window resize
    window.addEventListener('resize', updatePosition);
    window.addEventListener('scroll', updatePosition);

    return () => {
      window.removeEventListener('resize', updatePosition);
      window.removeEventListener('scroll', updatePosition);
    };
  }, [currentStep, isVisible]);

  const handleNext = () => {
    if (currentStep < tutorialSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onComplete();
    }
  };

  const getPopupPosition = () => {
    const step = tutorialSteps[currentStep];
    const padding = 20;
    let x = targetPosition.x;
    let y = targetPosition.y;

    switch (step.position) {
      case 'bottom':
        x = Math.max(200, Math.min(window.innerWidth - 520, targetPosition.x + targetPosition.width / 2 - 200));
        y = targetPosition.y + targetPosition.height + padding;
        break;
      case 'top':
        x = Math.max(200, Math.min(window.innerWidth - 520, targetPosition.x + targetPosition.width / 2 - 200));
        y = targetPosition.y - padding - 280; // Approximate popup height
        break;
      case 'left':
        x = Math.max(20, targetPosition.x - 320 - padding);
        y = Math.max(20, Math.min(window.innerHeight - 300, targetPosition.y + targetPosition.height / 2 - 140));
        break;
      case 'right':
        x = Math.min(window.innerWidth - 320 - 20, targetPosition.x + targetPosition.width + padding);
        y = Math.max(20, Math.min(window.innerHeight - 300, targetPosition.y + targetPosition.height / 2 - 140));
        break;
    }

    return { x, y };
  };

  if (!isVisible) return null;

  const step = tutorialSteps[currentStep];
  const popupPosition = getPopupPosition();

  return (
    <AnimatePresence mode="wait">
      <motion.div
        key="tutorial-overlay"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="fixed inset-0 z-50"
      >
        {/* Dark overlay */}
        <div className="absolute inset-0 bg-black/60 backdrop-blur-sm" />
        
        {/* Highlight spotlight */}
        <motion.div
          key={`spotlight-${currentStep}`}
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.3 }}
          className="absolute border-4 border-blue-400 rounded-lg shadow-lg"
          style={{
            left: targetPosition.x - 8,
            top: targetPosition.y - 8,
            width: targetPosition.width + 16,
            height: targetPosition.height + 16,
            boxShadow: `
              0 0 0 9999px rgba(0, 0, 0, 0.6),
              0 0 20px rgba(59, 130, 246, 0.8),
              inset 0 0 20px rgba(59, 130, 246, 0.4)
            `
          }}
        />

        {/* Tutorial popup */}
        <motion.div
          key={`popup-${currentStep}`}
          initial={{ opacity: 0, scale: 0.8, x: popupPosition.x, y: popupPosition.y }}
          animate={{ opacity: 1, scale: 1, x: popupPosition.x, y: popupPosition.y }}
          exit={{ opacity: 0, scale: 0.8 }}
          transition={{ 
            type: "spring", 
            stiffness: 300, 
            damping: 30,
            duration: 0.4
          }}
          className="absolute w-80 bg-gradient-to-br from-slate-800 to-slate-900 border border-blue-400/50 rounded-xl shadow-2xl p-6"
          style={{
            background: 'linear-gradient(135deg, rgb(30, 41, 59) 0%, rgb(15, 23, 42) 100%)',
            backdropFilter: 'blur(10px)',
            boxShadow: '0 25px 50px -12px rgba(0, 0, 0, 0.8), 0 0 30px rgba(59, 130, 246, 0.3)'
          }}
        >
          {/* Progress indicator */}
          <div className="flex items-center justify-between mb-4">
            <div className="flex space-x-1">
              {tutorialSteps.map((_, index) => (
                <div
                  key={index}
                  className={`w-2 h-2 rounded-full transition-colors duration-300 ${
                    index <= currentStep 
                      ? 'bg-blue-400' 
                      : 'bg-slate-600'
                  }`}
                />
              ))}
            </div>
            
            <div className="text-sm text-blue-300 font-medium">
              {currentStep + 1}/{tutorialSteps.length}
            </div>
          </div>

          {/* Content */}
          <motion.div
            key={`content-${currentStep}`}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.3, delay: 0.1 }}
          >
            <h3 className="text-lg font-semibold text-white mb-2">
              {step.title}
            </h3>
            <p className="text-gray-300 text-sm leading-relaxed mb-6">
              {step.description}
            </p>
          </motion.div>

          {/* Action buttons */}
          <div className="flex items-center justify-between">
            <Button
              onClick={onSkip}
              variant="ghost"
              size="sm"
              className="text-gray-400 hover:text-white hover:bg-slate-700/50 transition-colors"
            >
              <SkipForward className="w-4 h-4 mr-1" />
              Skip Tutorial
            </Button>

            <Button
              onClick={handleNext}
              className="bg-blue-600 hover:bg-blue-700 text-white transition-colors shadow-lg"
              size="sm"
            >
              {currentStep === tutorialSteps.length - 1 ? 'Complete' : 'Next'}
              <ChevronRight className="w-4 h-4 ml-1" />
            </Button>
          </div>

          {/* Pointer arrow */}
          <div
            className="absolute w-0 h-0 border-l-8 border-r-8 border-t-8 border-transparent border-t-slate-800"
            style={{
              left: '50%',
              top: step.position === 'bottom' ? '-8px' : 'auto',
              bottom: step.position === 'top' ? '-8px' : 'auto',
              transform: 'translateX(-50%)',
              filter: 'drop-shadow(0 2px 4px rgba(0, 0, 0, 0.3))'
            }}
          />
        </motion.div>
      </motion.div>
    </AnimatePresence>
  );
}