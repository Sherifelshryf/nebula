import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { User, Rocket, UserCircle2, Sparkles } from 'lucide-react';

interface LoginProps {
  onComplete: (userType: 'admin' | 'user', userName: string, avatar: string) => void;
}

// Available avatars for user selection
const AVATARS = [
  { id: 'astronaut', emoji: '👨‍🚀', label: 'Astronaut' },
  { id: 'scientist', emoji: '👨‍🔬', label: 'Scientist' },
  { id: 'engineer', emoji: '👨‍💻', label: 'Engineer' },
  { id: 'pilot', emoji: '👨‍✈️', label: 'Pilot' },
  { id: 'rocket', emoji: '🚀', label: 'Rocket' },
  { id: 'satellite', emoji: '🛰️', label: 'Satellite' },
  { id: 'planet', emoji: '🪐', label: 'Planet' },
  { id: 'star', emoji: '⭐', label: 'Star' },
];

export function Login({ onComplete }: LoginProps) {
  const [userName, setUserName] = useState('');
  const [selectedAvatar, setSelectedAvatar] = useState<string>('');
  const [isLoading, setIsLoading] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!userName.trim() || !selectedAvatar) return;

    setIsLoading(true);
    
    // Simulate loading
    setTimeout(() => {
      onComplete('user', userName.trim(), selectedAvatar);
      setIsLoading(false);
    }, 1000);
  };

  return (
    <div className="min-h-screen flex items-center justify-center p-4">
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="w-full max-w-2xl"
      >
        <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20">
          <div className="text-center mb-8">
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
              className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center"
            >
              <Rocket className="w-8 h-8 text-white" />
            </motion.div>
            
            <h1 className="text-3xl font-bold text-white mb-2">
              ISS History Explorer
            </h1>
            <p className="text-gray-300">
              NASA Space Apps Challenge 2025
            </p>
            <Badge className="bg-blue-500/20 text-blue-300 border-blue-400/30 mt-3">
              <Sparkles className="w-3 h-3 mr-1" />
              User Access
            </Badge>
          </div>

          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Name Input */}
            <div>
              <label className="block text-white font-medium mb-2">
                Your Name
              </label>
              <Input
                type="text"
                placeholder="Enter your name"
                value={userName}
                onChange={(e) => setUserName(e.target.value)}
                className="bg-white/10 border-white/20 text-white placeholder:text-gray-400"
                required
              />
            </div>

            {/* Avatar Selection */}
            <div>
              <label className="block text-white font-medium mb-3">
                Choose Your Avatar
              </label>
              <div className="grid grid-cols-4 gap-3">
                {AVATARS.map((avatar) => (
                  <motion.button
                    key={avatar.id}
                    type="button"
                    onClick={() => setSelectedAvatar(avatar.id)}
                    className={`
                      relative p-4 rounded-lg border-2 transition-all
                      ${selectedAvatar === avatar.id 
                        ? 'border-blue-400 bg-blue-500/30 shadow-lg shadow-blue-500/50' 
                        : 'border-white/20 bg-white/5 hover:border-white/40 hover:bg-white/10'
                      }
                    `}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    <div className="text-4xl mb-1">{avatar.emoji}</div>
                    <div className="text-xs text-gray-300">{avatar.label}</div>
                    {selectedAvatar === avatar.id && (
                      <motion.div
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="absolute -top-1 -right-1 w-5 h-5 bg-blue-500 rounded-full flex items-center justify-center"
                      >
                        <div className="w-2 h-2 bg-white rounded-full" />
                      </motion.div>
                    )}
                  </motion.button>
                ))}
              </div>
              {!selectedAvatar && (
                <p className="text-sm text-gray-400 mt-2">Please select an avatar to continue</p>
              )}
            </div>

            {/* User Features Info */}
          

            {/* Submit Button */}
            <Button
              type="submit"
              disabled={!userName.trim() || !selectedAvatar || isLoading}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white py-3"
            >
              {isLoading ? (
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                  className="w-5 h-5 border-2 border-white border-t-transparent rounded-full"
                />
              ) : (
                <>
                  <Rocket className="w-5 h-5 mr-2" />
                  Start Your ISS Journey
                </>
              )}
            </Button>
          </form>

          {/* Info */}
          <div className="mt-6 text-center">
            <p className="text-gray-400 text-xs">
              Built for NASA Space Apps Challenge 2024 - Team NEBULA
            </p>
          </div>
        </Card>
      </motion.div>
    </div>
  );
}
