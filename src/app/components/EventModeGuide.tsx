import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Badge } from './ui/badge';
import { 
  Monitor, 
  Hand, 
  Clock, 
  Users, 
  Star,
  ArrowRight,
  CheckCircle,
  X,
  Lightbulb
} from 'lucide-react';

interface EventModeGuideProps {
  isVisible: boolean;
  onClose: () => void;
  onStartEventMode: () => void;
}

export function EventModeGuide({ isVisible, onClose, onStartEventMode }: EventModeGuideProps) {
  const [currentStep, setCurrentStep] = useState(0);

  const eventGuideSteps = [
    {
      icon: Monitor,
      title: "Optimized for Touch Screens",
      description: "Large buttons and intuitive gestures make it perfect for public displays and interactive kiosks.",
      tips: ["Use finger taps instead of mouse clicks", "Swipe gestures work in 360° viewers", "All text is sized for readability"]
    },
    {
      icon: Clock,
      title: "Quick 3-5 Minute Sessions",
      description: "Each level is designed to provide meaningful learning in short sessions, perfect for event rotation.",
      tips: ["Complete mini-games in 1-2 minutes", "Cupola experience: 2-3 minutes", "Full level: 3-5 minutes total"]
    },
    {
      icon: Users,
      title: "Group-Friendly Design",
      description: "Multiple people can gather around and participate together, making it ideal for educational events.",
      tips: ["One person can control while others watch", "Discussion-friendly information panels", "Visual feedback for group engagement"]
    },
    {
      icon: Star,
      title: "Educational Impact",
      description: "Learn real NASA science through interactive experiences that demonstrate ISS operations and space exploration.",
      tips: ["Each level teaches specific space concepts", "Real NASA data and imagery", "Connect space exploration to Earth benefits"]
    }
  ];

  const currentStepData = eventGuideSteps[currentStep];

  useEffect(() => {
    if (!isVisible) {
      setCurrentStep(0);
    }
  }, [isVisible]);

  const nextStep = () => {
    if (currentStep < eventGuideSteps.length - 1) {
      setCurrentStep(currentStep + 1);
    } else {
      onStartEventMode();
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(currentStep - 1);
    }
  };

  return (
    <AnimatePresence>
      {isVisible && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 bg-black/70 backdrop-blur-sm z-50 flex items-center justify-center p-4"
        >
          <motion.div
            initial={{ scale: 0.8, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.8, opacity: 0 }}
            className="max-w-2xl w-full"
          >
            <Card className="bg-slate-900/95 border-white/20 backdrop-blur-md">
              <CardContent className="p-8">
                {/* Header */}
                <div className="flex items-center justify-between mb-6">
                  <div className="flex items-center">
                    <Monitor className="w-8 h-8 text-blue-400 mr-3" />
                    <h2 className="text-2xl font-bold text-white">Event Mode Guide</h2>
                  </div>
                  <Button
                    onClick={onClose}
                    variant="ghost"
                    size="sm"
                    className="text-gray-400 hover:text-white"
                  >
                    <X className="w-5 h-5" />
                  </Button>
                </div>

                {/* Progress indicators */}
                <div className="flex justify-center mb-8">
                  <div className="flex space-x-2">
                    {eventGuideSteps.map((_, index) => (
                      <div
                        key={index}
                        className={`w-3 h-3 rounded-full transition-colors ${
                          index === currentStep
                            ? 'bg-blue-500'
                            : index < currentStep
                            ? 'bg-green-500'
                            : 'bg-gray-600'
                        }`}
                      />
                    ))}
                  </div>
                </div>

                {/* Current step content */}
                <motion.div
                  key={currentStep}
                  initial={{ opacity: 0, x: 20 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={{ opacity: 0, x: -20 }}
                  className="text-center mb-8"
                >
                  <div className="w-20 h-20 mx-auto mb-6 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
                    <currentStepData.icon className="w-10 h-10 text-white" />
                  </div>

                  <h3 className="text-xl font-bold text-white mb-4">
                    {currentStepData.title}
                  </h3>
                  <p className="text-gray-300 mb-6 leading-relaxed">
                    {currentStepData.description}
                  </p>

                  {/* Tips */}
                  <div className="bg-white/5 rounded-lg p-4 border border-white/10">
                    <div className="flex items-center justify-center mb-3">
                      <Lightbulb className="w-4 h-4 text-yellow-400 mr-2" />
                      <span className="text-yellow-300 font-medium">Pro Tips</span>
                    </div>
                    <div className="space-y-2">
                      {currentStepData.tips.map((tip, index) => (
                        <div key={index} className="flex items-start">
                          <CheckCircle className="w-4 h-4 text-green-400 mr-2 mt-0.5 flex-shrink-0" />
                          <span className="text-gray-300 text-sm text-left">{tip}</span>
                        </div>
                      ))}
                    </div>
                  </div>
                </motion.div>

                {/* Navigation */}
                <div className="flex items-center justify-between">
                  <Button
                    onClick={prevStep}
                    disabled={currentStep === 0}
                    variant="outline"
                    className="border-white/20 text-white hover:bg-white/10 disabled:opacity-50"
                  >
                    Previous
                  </Button>

                  <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">
                    Step {currentStep + 1} of {eventGuideSteps.length}
                  </Badge>

                  <Button
                    onClick={nextStep}
                    className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700"
                  >
                    {currentStep === eventGuideSteps.length - 1 ? (
                      <>
                        Start Event Mode
                        <Star className="w-4 h-4 ml-2" />
                      </>
                    ) : (
                      <>
                        Next
                        <ArrowRight className="w-4 h-4 ml-2" />
                      </>
                    )}
                  </Button>
                </div>

                {/* Footer */}
                <div className="mt-6 pt-4 border-t border-white/10 text-center">
                  <p className="text-gray-400 text-sm">
                    Perfect for NASA Space Apps Challenge demonstrations, science museums, and educational events
                  </p>
                </div>
              </CardContent>
            </Card>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

// Event Mode Hook for managing event-specific behaviors
export function useEventMode() {
  const [isEventMode, setIsEventMode] = useState(false);
  const [sessionStartTime, setSessionStartTime] = useState<Date | null>(null);
  const [sessionTimeLimit] = useState(5 * 60 * 1000); // 5 minutes in milliseconds

  const startEventMode = () => {
    setIsEventMode(true);
    setSessionStartTime(new Date());
  };

  const endEventMode = () => {
    setIsEventMode(false);
    setSessionStartTime(null);
  };

  const getSessionTimeRemaining = () => {
    if (!sessionStartTime) return sessionTimeLimit;
    const elapsed = Date.now() - sessionStartTime.getTime();
    return Math.max(0, sessionTimeLimit - elapsed);
  };

  const isSessionExpired = () => {
    if (!sessionStartTime) return false;
    return getSessionTimeRemaining() === 0;
  };

  return {
    isEventMode,
    startEventMode,
    endEventMode,
    sessionTimeRemaining: getSessionTimeRemaining(),
    isSessionExpired: isSessionExpired(),
    sessionTimeLimit
  };
}