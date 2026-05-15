import { useEffect, useState, useRef } from 'react';
import { motion } from 'motion/react';
import { Hand, Smartphone, Monitor } from 'lucide-react';

interface TouchGesture {
  type: 'tap' | 'swipe' | 'pinch' | 'long-press';
  startTime: number;
  endTime?: number;
  startPosition: { x: number; y: number };
  endPosition?: { x: number; y: number };
  element?: HTMLElement;
}

interface TouchEnhancementsProps {
  isEventMode?: boolean;
  onGesture?: (gesture: TouchGesture) => void;
}

export function TouchEnhancements({ isEventMode = false, onGesture }: TouchEnhancementsProps) {
  const [touchPoints, setTouchPoints] = useState<Array<{ id: number; x: number; y: number }>>([]);
  const [showTouchIndicators, setShowTouchIndicators] = useState(isEventMode);
  const gestureRef = useRef<TouchGesture | null>(null);
  const longPressTimer = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    if (!isEventMode) return;

    // Enhanced touch handling for event mode
    const handleTouchStart = (e: TouchEvent) => {
      const touch = e.touches[0];
      const newTouchPoints = Array.from(e.touches).map((t, index) => ({
        id: index,
        x: t.clientX,
        y: t.clientY
      }));
      setTouchPoints(newTouchPoints);

      // Start gesture tracking
      gestureRef.current = {
        type: 'tap',
        startTime: Date.now(),
        startPosition: { x: touch.clientX, y: touch.clientY },
        element: e.target as HTMLElement
      };

      // Long press detection
      longPressTimer.current = setTimeout(() => {
        if (gestureRef.current) {
          gestureRef.current.type = 'long-press';
          gestureRef.current.endTime = Date.now();
          onGesture?.(gestureRef.current);
          
          // Visual feedback for long press
          showLongPressIndicator(touch.clientX, touch.clientY);
        }
      }, 500);

      e.preventDefault();
    };

    const handleTouchMove = (e: TouchEvent) => {
      const newTouchPoints = Array.from(e.touches).map((t, index) => ({
        id: index,
        x: t.clientX,
        y: t.clientY
      }));
      setTouchPoints(newTouchPoints);

      if (gestureRef.current && e.touches.length === 1) {
        const touch = e.touches[0];
        const deltaX = touch.clientX - gestureRef.current.startPosition.x;
        const deltaY = touch.clientY - gestureRef.current.startPosition.y;
        const distance = Math.sqrt(deltaX * deltaX + deltaY * deltaY);

        if (distance > 20) {
          gestureRef.current.type = 'swipe';
          gestureRef.current.endPosition = { x: touch.clientX, y: touch.clientY };
          
          // Clear long press timer
          if (longPressTimer.current) {
            clearTimeout(longPressTimer.current);
            longPressTimer.current = null;
          }
        }
      }

      e.preventDefault();
    };

    const handleTouchEnd = (e: TouchEvent) => {
      setTouchPoints([]);

      if (longPressTimer.current) {
        clearTimeout(longPressTimer.current);
        longPressTimer.current = null;
      }

      if (gestureRef.current) {
        gestureRef.current.endTime = Date.now();
        
        // Only trigger tap/swipe if not long press
        if (gestureRef.current.type !== 'long-press') {
          onGesture?.(gestureRef.current);
        }
        
        gestureRef.current = null;
      }
    };

    // Add event listeners
    document.addEventListener('touchstart', handleTouchStart, { passive: false });
    document.addEventListener('touchmove', handleTouchMove, { passive: false });
    document.addEventListener('touchend', handleTouchEnd, { passive: false });

    return () => {
      document.removeEventListener('touchstart', handleTouchStart);
      document.removeEventListener('touchmove', handleTouchMove);
      document.removeEventListener('touchend', handleTouchEnd);
      
      if (longPressTimer.current) {
        clearTimeout(longPressTimer.current);
      }
    };
  }, [isEventMode, onGesture]);

  const showLongPressIndicator = (x: number, y: number) => {
    const indicator = document.createElement('div');
    indicator.className = 'touch-long-press-indicator';
    indicator.style.cssText = `
      position: fixed;
      left: ${x - 25}px;
      top: ${y - 25}px;
      width: 50px;
      height: 50px;
      border: 3px solid #3b82f6;
      border-radius: 50%;
      pointer-events: none;
      z-index: 9999;
      animation: longPressRipple 0.6s ease-out;
    `;
    
    document.body.appendChild(indicator);
    setTimeout(() => document.body.removeChild(indicator), 600);
  };

  // Add CSS for long press animation
  useEffect(() => {
    const style = document.createElement('style');
    style.textContent = `
      @keyframes longPressRipple {
        0% {
          transform: scale(0.8);
          opacity: 1;
        }
        100% {
          transform: scale(1.5);
          opacity: 0;
        }
      }
      
      @keyframes touchRipple {
        0% {
          transform: scale(0);
          opacity: 1;
        }
        100% {
          transform: scale(4);
          opacity: 0;
        }
      }
      
      .touch-indicator {
        animation: touchRipple 0.6s ease-out;
      }
    `;
    document.head.appendChild(style);
    
    return () => document.head.removeChild(style);
  }, []);

  return (
    <>
      {/* Touch Point Indicators */}
      {showTouchIndicators && touchPoints.map(point => (
        <motion.div
          key={point.id}
          className="fixed pointer-events-none z-50 touch-indicator"
          style={{
            left: point.x - 20,
            top: point.y - 20,
            width: 40,
            height: 40,
            background: 'radial-gradient(circle, rgba(59, 130, 246, 0.5) 0%, rgba(59, 130, 246, 0.1) 70%, transparent 100%)',
            borderRadius: '50%',
            border: '2px solid rgba(59, 130, 246, 0.8)',
          }}
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          exit={{ scale: 0 }}
        />
      ))}

      {/* Touch Instructions for Event Mode */}
      {isEventMode && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="fixed bottom-4 left-1/2 transform -translate-x-1/2 z-40"
        >
          <div className="bg-blue-600/90 backdrop-blur-sm text-white px-4 py-2 rounded-full flex items-center space-x-2 text-sm">
            <Hand className="w-4 h-4" />
            <span>Touch Mode Active</span>
            <div className="flex space-x-1">
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" />
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.2s' }} />
              <div className="w-2 h-2 bg-white rounded-full animate-pulse" style={{ animationDelay: '0.4s' }} />
            </div>
          </div>
        </motion.div>
      )}
    </>
  );
}

// Hook for detecting device capabilities
export function useDeviceCapabilities() {
  const [capabilities, setCapabilities] = useState({
    isTouchDevice: false,
    isTablet: false,
    isMobile: false,
    hasHover: false,
    supportsVibration: false,
    screenSize: { width: 0, height: 0 }
  });

  useEffect(() => {
    const checkCapabilities = () => {
      const isTouchDevice = 'ontouchstart' in window || navigator.maxTouchPoints > 0;
      const userAgent = navigator.userAgent;
      const isTablet = /iPad|Android.*Mobile/i.test(userAgent) && window.innerWidth >= 768;
      const isMobile = /iPhone|Android.*Mobile/i.test(userAgent) || window.innerWidth < 768;
      const hasHover = window.matchMedia('(hover: hover)').matches;
      const supportsVibration = 'vibrate' in navigator;
      
      setCapabilities({
        isTouchDevice,
        isTablet,
        isMobile,
        hasHover,
        supportsVibration,
        screenSize: { width: window.innerWidth, height: window.innerHeight }
      });
    };

    checkCapabilities();
    window.addEventListener('resize', checkCapabilities);
    
    return () => window.removeEventListener('resize', checkCapabilities);
  }, []);

  return capabilities;
}

// Enhanced button component for touch interfaces
interface TouchButtonProps {
  children: React.ReactNode;
  onClick?: () => void;
  className?: string;
  size?: 'sm' | 'md' | 'lg';
  hapticFeedback?: boolean;
}

export function TouchButton({ 
  children, 
  onClick, 
  className = '', 
  size = 'md',
  hapticFeedback = true 
}: TouchButtonProps) {
  const handleClick = () => {
    // Haptic feedback for supported devices
    if (hapticFeedback && 'vibrate' in navigator) {
      navigator.vibrate(50);
    }
    
    onClick?.();
  };

  const sizeClasses = {
    sm: 'px-4 py-2 text-sm min-h-[44px]',
    md: 'px-6 py-3 text-base min-h-[48px]',
    lg: 'px-8 py-4 text-lg min-h-[56px]'
  };

  return (
    <motion.button
      whileTap={{ scale: 0.95 }}
      onClick={handleClick}
      className={`
        ${sizeClasses[size]} 
        ${className}
        touch-manipulation 
        select-none 
        active:scale-95 
        transition-transform 
        duration-100
        focus:outline-none 
        focus:ring-2 
        focus:ring-blue-500 
        focus:ring-offset-2
      `}
      style={{ 
        WebkitTapHighlightColor: 'transparent',
        userSelect: 'none'
      }}
    >
      {children}
    </motion.button>
  );
}