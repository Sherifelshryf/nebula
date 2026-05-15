import { useState, useEffect, useRef } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Switch } from './ui/switch';
import { Slider } from './ui/slider';
import { 
  Eye, 
  Volume2, 
  MousePointer, 
  Keyboard, 
  Contrast, 
  Type,
  Moon,
  Sun,
  Settings,
  VolumeX
} from 'lucide-react';

interface AccessibilitySettings {
  highContrast: boolean;
  reducedMotion: boolean;
  fontSize: number;
  soundEnabled: boolean;
  keyboardNavigation: boolean;
  screenReaderOptimized: boolean;
  darkMode: boolean;
  focusVisible: boolean;
}

const DEFAULT_SETTINGS: AccessibilitySettings = {
  highContrast: false,
  reducedMotion: false,
  fontSize: 16,
  soundEnabled: true,
  keyboardNavigation: true,
  screenReaderOptimized: false,
  darkMode: false,
  focusVisible: true
};

export function AccessibilityEnhancements() {
  const [settings, setSettings] = useState<AccessibilitySettings>(DEFAULT_SETTINGS);
  const [showPanel, setShowPanel] = useState(false);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    // Load saved settings
    const saved = localStorage.getItem('accessibility-settings');
    if (saved) {
      try {
        setSettings(JSON.parse(saved));
      } catch (error) {
        console.error('Failed to load accessibility settings:', error);
      }
    }
  }, []);

  useEffect(() => {
    // Save settings
    localStorage.setItem('accessibility-settings', JSON.stringify(settings));
    
    // Apply settings to document
    applySettings(settings);
  }, [settings]);

  useEffect(() => {
    // Keyboard navigation for panel
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && showPanel) {
        setShowPanel(false);
      }
      
      // Global keyboard shortcuts
      if (e.ctrlKey || e.metaKey) {
        switch (e.key) {
          case '=':
          case '+':
            e.preventDefault();
            setSettings(prev => ({
              ...prev,
              fontSize: Math.min(prev.fontSize + 2, 24)
            }));
            break;
          case '-':
            e.preventDefault();
            setSettings(prev => ({
              ...prev,
              fontSize: Math.max(prev.fontSize - 2, 12)
            }));
            break;
          case 'd':
            e.preventDefault();
            setSettings(prev => ({ ...prev, darkMode: !prev.darkMode }));
            break;
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [showPanel]);

  const applySettings = (settings: AccessibilitySettings) => {
    const root = document.documentElement;
    
    // High contrast
    if (settings.highContrast) {
      root.classList.add('high-contrast');
    } else {
      root.classList.remove('high-contrast');
    }
    
    // Reduced motion
    if (settings.reducedMotion) {
      root.classList.add('reduced-motion');
    } else {
      root.classList.remove('reduced-motion');
    }
    
    // Font size
    root.style.setProperty('--font-size', `${settings.fontSize}px`);
    
    // Dark mode
    if (settings.darkMode) {
      root.classList.add('dark');
    } else {
      root.classList.remove('dark');
    }
    
    // Focus visible
    if (settings.focusVisible) {
      root.classList.add('focus-visible');
    } else {
      root.classList.remove('focus-visible');
    }
  };

  const updateSetting = <K extends keyof AccessibilitySettings>(
    key: K,
    value: AccessibilitySettings[K]
  ) => {
    setSettings(prev => ({ ...prev, [key]: value }));
  };

  return (
    <>
      {/* Accessibility Button */}
      <Button
        onClick={() => setShowPanel(!showPanel)}
        className="fixed bottom-4 left-4 z-40 bg-blue-600 hover:bg-blue-700 text-white rounded-full p-3"
        aria-label="Open accessibility settings"
        title="Accessibility Settings (Ctrl+A)"
      >
        <Settings className="w-5 h-5" />
      </Button>

      {/* Skip Links */}
      <div className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-2 focus:z-50">
        <Button
          onClick={() => document.getElementById('main-content')?.focus()}
          className="bg-blue-600 text-white"
        >
          Skip to main content
        </Button>
      </div>

      {/* Accessibility Panel */}
      {showPanel && (
        <motion.div
          ref={panelRef}
          initial={{ opacity: 0, x: -300 }}
          animate={{ opacity: 1, x: 0 }}
          exit={{ opacity: 0, x: -300 }}
          className="fixed left-4 bottom-20 z-50 w-80"
        >
          <Card className="bg-slate-900/95 backdrop-blur-sm border-slate-700 text-white">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <h2 className="text-lg font-bold flex items-center">
                  <Eye className="w-5 h-5 mr-2" />
                  Accessibility
                </h2>
                <Button
                  onClick={() => setShowPanel(false)}
                  variant="ghost"
                  size="sm"
                  aria-label="Close accessibility panel"
                >
                  ×
                </Button>
              </div>

              <div className="space-y-6">
                {/* Visual Settings */}
                <div>
                  <h3 className="text-sm font-semibold mb-3 flex items-center">
                    <Contrast className="w-4 h-4 mr-2" />
                    Visual
                  </h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="high-contrast" className="text-sm">
                        High Contrast
                      </label>
                      <Switch
                        id="high-contrast"
                        checked={settings.highContrast}
                        onCheckedChange={(checked) => updateSetting('highContrast', checked)}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <label htmlFor="dark-mode" className="text-sm">
                        Dark Mode
                      </label>
                      <Switch
                        id="dark-mode"
                        checked={settings.darkMode}
                        onCheckedChange={(checked) => updateSetting('darkMode', checked)}
                      />
                    </div>
                    
                    <div>
                      <label htmlFor="font-size" className="text-sm flex items-center mb-2">
                        <Type className="w-4 h-4 mr-2" />
                        Font Size: {settings.fontSize}px
                      </label>
                      <Slider
                        id="font-size"
                        min={12}
                        max={24}
                        step={2}
                        value={[settings.fontSize]}
                        onValueChange={([value]) => updateSetting('fontSize', value)}
                        className="w-full"
                      />
                    </div>
                  </div>
                </div>

                {/* Motion Settings */}
                <div>
                  <h3 className="text-sm font-semibold mb-3 flex items-center">
                    <MousePointer className="w-4 h-4 mr-2" />
                    Motion & Interaction
                  </h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="reduced-motion" className="text-sm">
                        Reduce Motion
                      </label>
                      <Switch
                        id="reduced-motion"
                        checked={settings.reducedMotion}
                        onCheckedChange={(checked) => updateSetting('reducedMotion', checked)}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <label htmlFor="focus-visible" className="text-sm">
                        Enhanced Focus
                      </label>
                      <Switch
                        id="focus-visible"
                        checked={settings.focusVisible}
                        onCheckedChange={(checked) => updateSetting('focusVisible', checked)}
                      />
                    </div>
                  </div>
                </div>

                {/* Audio Settings */}
                <div>
                  <h3 className="text-sm font-semibold mb-3 flex items-center">
                    <Volume2 className="w-4 h-4 mr-2" />
                    Audio
                  </h3>
                  
                  <div className="flex items-center justify-between">
                    <label htmlFor="sound-enabled" className="text-sm">
                      Sound Effects
                    </label>
                    <Switch
                      id="sound-enabled"
                      checked={settings.soundEnabled}
                      onCheckedChange={(checked) => updateSetting('soundEnabled', checked)}
                    />
                  </div>
                </div>

                {/* Navigation Settings */}
                <div>
                  <h3 className="text-sm font-semibold mb-3 flex items-center">
                    <Keyboard className="w-4 h-4 mr-2" />
                    Navigation
                  </h3>
                  
                  <div className="space-y-3">
                    <div className="flex items-center justify-between">
                      <label htmlFor="keyboard-nav" className="text-sm">
                        Keyboard Navigation
                      </label>
                      <Switch
                        id="keyboard-nav"
                        checked={settings.keyboardNavigation}
                        onCheckedChange={(checked) => updateSetting('keyboardNavigation', checked)}
                      />
                    </div>
                    
                    <div className="flex items-center justify-between">
                      <label htmlFor="screen-reader" className="text-sm">
                        Screen Reader Mode
                      </label>
                      <Switch
                        id="screen-reader"
                        checked={settings.screenReaderOptimized}
                        onCheckedChange={(checked) => updateSetting('screenReaderOptimized', checked)}
                      />
                    </div>
                  </div>
                </div>

                {/* Keyboard Shortcuts Info */}
                <div className="text-xs text-gray-400 bg-slate-800 rounded p-3">
                  <h4 className="font-semibold mb-1">Keyboard Shortcuts:</h4>
                  <div className="space-y-1">
                    <div>Ctrl/Cmd + = : Increase font size</div>
                    <div>Ctrl/Cmd + - : Decrease font size</div>
                    <div>Ctrl/Cmd + D : Toggle dark mode</div>
                    <div>Esc : Close dialogs</div>
                  </div>
                </div>

                {/* Reset Button */}
                <Button
                  onClick={() => setSettings(DEFAULT_SETTINGS)}
                  variant="outline"
                  size="sm"
                  className="w-full"
                >
                  Reset to Defaults
                </Button>
              </div>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Screen Reader Announcements */}
      <div 
        aria-live="polite" 
        aria-atomic="true" 
        className="sr-only"
        id="accessibility-announcements"
      />
    </>
  );
}

// Custom hook for accessibility settings
export function useAccessibility() {
  const [settings, setSettings] = useState<AccessibilitySettings>(DEFAULT_SETTINGS);

  useEffect(() => {
    const saved = localStorage.getItem('accessibility-settings');
    if (saved) {
      try {
        setSettings(JSON.parse(saved));
      } catch (error) {
        console.error('Failed to load accessibility settings:', error);
      }
    }
  }, []);

  const announceToScreenReader = (message: string) => {
    const announcer = document.getElementById('accessibility-announcements');
    if (announcer) {
      announcer.textContent = message;
      setTimeout(() => {
        announcer.textContent = '';
      }, 1000);
    }
  };

  return {
    settings,
    announceToScreenReader,
    isReducedMotion: settings.reducedMotion,
    isSoundEnabled: settings.soundEnabled,
    isScreenReaderMode: settings.screenReaderOptimized
  };
}