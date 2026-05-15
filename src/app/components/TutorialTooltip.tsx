import { useEffect, useRef, useState } from 'react';
import { Button } from './ui/button';
import { X } from 'lucide-react';

export interface TutorialStep {
  id: string;
  targetId: string;
  title: string;
  description: string;
  position?: 'top' | 'bottom' | 'left' | 'right';
}

interface TutorialTooltipProps {
  step: TutorialStep;
  currentStep: number;
  totalSteps: number;
  onNext: () => void;
  onSkip: () => void;
}

export function TutorialTooltip({ 
  step, 
  currentStep, 
  totalSteps, 
  onNext, 
  onSkip 
}: TutorialTooltipProps) {
  const tooltipRef = useRef<HTMLDivElement>(null);
  const [tooltipPosition, setTooltipPosition] = useState({ top: 0, left: 0 });
  const [isTransitioning, setIsTransitioning] = useState(false);

  useEffect(() => {
    const targetElement = document.getElementById(step.targetId);
    const tooltip = tooltipRef.current;

    if (!targetElement || !tooltip) return;

    // Add brief fade for smooth transition between steps
    setIsTransitioning(true);
    const transitionTimeout = setTimeout(() => setIsTransitioning(false), 150);

    const updatePosition = () => {
      const targetRect = targetElement.getBoundingClientRect();
      const tooltipRect = tooltip.getBoundingClientRect();
      const position = step.position || 'bottom';

      let top = 0;
      let left = 0;

      switch (position) {
        case 'top':
          top = targetRect.top - tooltipRect.height - 15;
          left = targetRect.left + (targetRect.width / 2) - (tooltipRect.width / 2);
          break;
        case 'bottom':
          top = targetRect.bottom + 15;
          left = targetRect.left + (targetRect.width / 2) - (tooltipRect.width / 2);
          break;
        case 'left':
          top = targetRect.top + (targetRect.height / 2) - (tooltipRect.height / 2);
          left = targetRect.left - tooltipRect.width - 15;
          break;
        case 'right':
          top = targetRect.top + (targetRect.height / 2) - (tooltipRect.height / 2);
          left = targetRect.right + 15;
          break;
      }

      // Keep tooltip within viewport
      const viewportWidth = window.innerWidth;
      const viewportHeight = window.innerHeight;

      if (left < 10) left = 10;
      if (left + tooltipRect.width > viewportWidth - 10) {
        left = viewportWidth - tooltipRect.width - 10;
      }
      if (top < 10) top = 10;
      if (top + tooltipRect.height > viewportHeight - 10) {
        top = viewportHeight - tooltipRect.height - 10;
      }

      setTooltipPosition({ top, left });
    };

    // Delay initial position for smoother appearance
    const positionTimeout = setTimeout(() => updatePosition(), 50);

    // Update on scroll and resize
    window.addEventListener('scroll', updatePosition, true);
    window.addEventListener('resize', updatePosition);

    // Highlight target element with subtle pulsing glow
    targetElement.style.position = 'relative';
    targetElement.style.zIndex = '9998';
    targetElement.style.boxShadow = '0 0 0 4px rgba(59, 130, 246, 0.5), 0 0 20px 8px rgba(59, 130, 246, 0.3)';
    targetElement.style.borderRadius = '8px';
    targetElement.style.transition = 'box-shadow 0.4s ease-in-out';
    
    // Add subtle pulsing animation
    const pulseAnimation = targetElement.animate(
      [
        { boxShadow: '0 0 0 4px rgba(59, 130, 246, 0.5), 0 0 20px 8px rgba(59, 130, 246, 0.3)' },
        { boxShadow: '0 0 0 4px rgba(59, 130, 246, 0.7), 0 0 25px 10px rgba(59, 130, 246, 0.4)' },
        { boxShadow: '0 0 0 4px rgba(59, 130, 246, 0.5), 0 0 20px 8px rgba(59, 130, 246, 0.3)' }
      ],
      {
        duration: 2500,
        iterations: Infinity,
        easing: 'ease-in-out'
      }
    );

    return () => {
      clearTimeout(transitionTimeout);
      clearTimeout(positionTimeout);
      window.removeEventListener('scroll', updatePosition, true);
      window.removeEventListener('resize', updatePosition);
      pulseAnimation.cancel();
      targetElement.style.position = '';
      targetElement.style.zIndex = '';
      targetElement.style.boxShadow = '';
      targetElement.style.borderRadius = '';
      targetElement.style.transition = '';
    };
  }, [step]);

  return (
    <>
      {/* Backdrop overlay */}
      <div 
        className="fixed inset-0 bg-black/50 z-[9997]"
        onClick={onSkip}
      />

      {/* Tooltip */}
      <div
        ref={tooltipRef}
        className="fixed bg-white border-2 border-blue-500 rounded-lg shadow-xl p-4 max-w-xs z-[9999] transition-all duration-300 ease-out"
        style={{
          top: `${tooltipPosition.top}px`,
          left: `${tooltipPosition.left}px`,
          opacity: isTransitioning ? 0.7 : 1,
        }}
      >
        {/* Header */}
        <div className="flex items-center justify-between mb-3">
          <div className="bg-blue-500 text-white px-3 py-1 rounded-full text-sm">
            {currentStep}/{totalSteps}
          </div>
          <button
            onClick={onSkip}
            className="text-gray-400 hover:text-gray-600"
            aria-label="Close tutorial"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Content */}
        <div className="mb-4">
          <h3 className="text-lg font-bold text-gray-900 mb-2">
            {step.title}
          </h3>
          <p className="text-sm text-gray-700">
            {step.description}
          </p>
        </div>

        {/* Actions */}
        <div className="flex items-center justify-end gap-2">
          <Button
            onClick={onSkip}
            variant="outline"
            className="text-sm"
          >
            Skip Tutorial
          </Button>
          <Button
            onClick={onNext}
            className="bg-blue-600 hover:bg-blue-700 text-white text-sm"
          >
            {currentStep === totalSteps ? 'Finish' : 'Next'}
          </Button>
        </div>
      </div>
    </>
  );
}
