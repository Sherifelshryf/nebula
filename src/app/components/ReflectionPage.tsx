import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Textarea } from './ui/textarea';
import { Badge } from './ui/badge';
import { ArrowLeft, Heart, Lightbulb, Globe, Users, Send } from 'lucide-react';

interface ReflectionPageProps {
  onBack: () => void;
}

const reflectionPrompts = [
  {
    id: 'medical',
    title: 'Medical Breakthroughs',
    icon: Heart,
    question: 'How does studying the human body in space help develop treatments for diseases on Earth?',
    examples: ['Bone density research → Osteoporosis treatment', 'Muscle atrophy → Rehabilitation therapy', 'Balance studies → Fall prevention']
  },
  {
    id: 'technology',
    title: 'Technology Innovation',
    icon: Lightbulb,
    question: 'What space technologies have found their way into everyday life on Earth?',
    examples: ['GPS navigation', 'Weather forecasting', 'Memory foam', 'Water purification']
  },
  {
    id: 'environment',
    title: 'Environmental Monitoring',
    icon: Globe,
    question: 'How does observing Earth from space help us protect our planet?',
    examples: ['Climate change tracking', 'Disaster response', 'Deforestation monitoring', 'Ocean health']
  },
  {
    id: 'international',
    title: 'Global Cooperation',
    icon: Users,
    question: 'How does the ISS demonstrate what humans can achieve when we work together?',
    examples: ['15+ countries collaborating', 'Peaceful space exploration', 'Shared scientific goals', 'Cultural exchange']
  }
];

const inspirationalQuotes = [
  {
    quote: "The ISS is a testament to what we can accomplish when we work together for a common goal.",
    author: "NASA Astronaut"
  },
  {
    quote: "Every experiment in space has the potential to improve life on Earth.",
    author: "ESA Scientist"
  },
  {
    quote: "Looking at Earth from space reminds us that we all share the same small, beautiful planet.",
    author: "International Astronaut"
  }
];

export function ReflectionPage({ onBack }: ReflectionPageProps) {
  const [selectedPrompt, setSelectedPrompt] = useState<string | null>(null);
  const [userReflection, setUserReflection] = useState('');
  const [submittedReflections, setSubmittedReflections] = useState<string[]>([]);
  const [showInteractive, setShowInteractive] = useState(false);

  const handleSubmitReflection = () => {
    if (userReflection.trim() && selectedPrompt) {
      setSubmittedReflections([...submittedReflections, selectedPrompt]);
      setUserReflection('');
      setSelectedPrompt(null);
    }
  };

  const currentPrompt = reflectionPrompts.find(p => p.id === selectedPrompt);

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
          Back to Labs
        </Button>
        
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white">Space Benefits Reflection</h1>
          <p className="text-gray-300">How does space research benefit life on Earth?</p>
        </div>
        
        <Button
          onClick={() => setShowInteractive(!showInteractive)}
          className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white"
        >
          {showInteractive ? 'Written Response' : 'Interactive Mode'}
        </Button>
      </motion.div>

      {!showInteractive ? (
        <>
          {/* Main Question */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="max-w-4xl mx-auto mb-8"
          >
            <Card className="p-8 bg-gradient-to-r from-blue-500/20 to-purple-500/20 backdrop-blur-md border-blue-400/30">
              <div className="text-center">
                <motion.div
                  animate={{ rotate: 360 }}
                  transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
                  className="w-16 h-16 mx-auto mb-6 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center"
                >
                  <Globe className="w-8 h-8 text-white" />
                </motion.div>
                
                <h2 className="text-3xl font-bold text-white mb-6">
                  "How does this unique experience benefit humans on Earth?"
                </h2>
                
                <p className="text-gray-300 text-lg mb-8 max-w-2xl mx-auto">
                  After exploring the ISS Cupola, experiencing weightlessness, and conducting virtual experiments, 
                  reflect on how space research improves life for everyone on our planet.
                </p>
              </div>
            </Card>
          </motion.div>

          {/* Reflection Prompts */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4 }}
            className="max-w-6xl mx-auto mb-8"
          >
            <h3 className="text-2xl font-bold text-white mb-6 text-center">Choose a Topic to Explore</h3>
            
            <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-4">
              {reflectionPrompts.map((prompt) => (
                <motion.div
                  key={prompt.id}
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                >
                  <Card 
                    className={`p-6 cursor-pointer transition-all h-full ${
                      selectedPrompt === prompt.id
                        ? 'bg-blue-500/20 border-blue-400/50'
                        : submittedReflections.includes(prompt.id)
                        ? 'bg-green-500/20 border-green-400/50'
                        : 'bg-white/10 border-white/20 hover:bg-white/15'
                    }`}
                    onClick={() => setSelectedPrompt(prompt.id)}
                  >
                    <div className="text-center">
                      <div className={`w-16 h-16 mx-auto mb-4 rounded-full flex items-center justify-center ${
                        submittedReflections.includes(prompt.id)
                          ? 'bg-green-500'
                          : selectedPrompt === prompt.id
                          ? 'bg-blue-500'
                          : 'bg-white/20'
                      }`}>
                        {submittedReflections.includes(prompt.id) ? (
                          <span className="text-white text-xl">✓</span>
                        ) : (
                          <prompt.icon className="w-8 h-8 text-white" />
                        )}
                      </div>
                      
                      <h3 className="text-white font-bold mb-2">{prompt.title}</h3>
                      <p className="text-gray-300 text-sm">{prompt.question}</p>
                      
                      {submittedReflections.includes(prompt.id) && (
                        <Badge className="mt-2 bg-green-500 text-white">Completed</Badge>
                      )}
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Selected Prompt Detail */}
          {selectedPrompt && currentPrompt && (
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              className="max-w-4xl mx-auto mb-8"
            >
              <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20">
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 bg-blue-500 rounded-full flex items-center justify-center">
                    <currentPrompt.icon className="w-6 h-6 text-white" />
                  </div>
                  <h3 className="text-2xl font-bold text-white">{currentPrompt.title}</h3>
                </div>
                
                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-3">Reflection Question:</h4>
                  <p className="text-gray-300 text-lg">{currentPrompt.question}</p>
                </div>
                
                <div className="mb-6">
                  <h4 className="text-white font-semibold mb-3">Examples to Consider:</h4>
                  <div className="grid md:grid-cols-2 gap-2">
                    {currentPrompt.examples.map((example, index) => (
                      <div key={index} className="flex items-start gap-2">
                        <span className="text-blue-400 mt-1">•</span>
                        <span className="text-gray-300 text-sm">{example}</span>
                      </div>
                    ))}
                  </div>
                </div>
                
                <div className="space-y-4">
                  <label className="block text-white font-semibold">Your Reflection:</label>
                  <Textarea
                    value={userReflection}
                    onChange={(e) => setUserReflection(e.target.value)}
                    placeholder="Share your thoughts on how this space research benefits humanity..."
                    className="bg-white/10 border-white/30 text-white placeholder-gray-400 min-h-32"
                    rows={4}
                  />
                  
                  <div className="flex gap-4">
                    <Button
                      onClick={handleSubmitReflection}
                      disabled={!userReflection.trim()}
                      className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white disabled:opacity-50"
                    >
                      <Send className="w-4 h-4 mr-2" />
                      Submit Reflection
                    </Button>
                    
                    <Button
                      onClick={() => setSelectedPrompt(null)}
                      variant="outline"
                      className="border-purple-400/30 text-purple-300 hover:bg-purple-400/10 hover:text-white"
                    >
                      Choose Different Topic
                    </Button>
                  </div>
                </div>
              </Card>
            </motion.div>
          )}

          {/* Inspirational Quotes */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="max-w-4xl mx-auto"
          >
            <h3 className="text-2xl font-bold text-white mb-6 text-center">Inspiration from Space</h3>
            
            <div className="grid md:grid-cols-3 gap-4">
              {inspirationalQuotes.map((quote, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 * index }}
                >
                  <Card className="p-6 bg-gradient-to-br from-purple-500/20 to-blue-500/20 border-purple-400/30 h-full">
                    <div className="text-center">
                      <p className="text-gray-300 italic mb-4">"{quote.quote}"</p>
                      <p className="text-blue-400 font-semibold">— {quote.author}</p>
                    </div>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </>
      ) : (
        /* Interactive Mode */
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="max-w-4xl mx-auto"
        >
          <Card className="p-8 bg-white/10 backdrop-blur-md border-white/20">
            <div className="text-center mb-8">
              <h2 className="text-3xl font-bold text-white mb-4">🚀 Interactive Benefits Map</h2>
              <p className="text-gray-300">
                Click on different areas to discover how space research impacts daily life
              </p>
            </div>

            <div className="relative bg-gradient-to-b from-black via-blue-900/30 to-green-900/30 rounded-lg p-8 h-96">
              {/* Earth at center */}
              <motion.div
                className="absolute left-1/2 top-1/2 transform -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-gradient-to-b from-blue-400 to-green-500 rounded-full cursor-pointer"
                whileHover={{ scale: 1.1 }}
                animate={{ rotate: 360 }}
                transition={{ rotate: { duration: 30, repeat: Infinity, ease: "linear" } }}
              >
                <div className="absolute inset-4 bg-white/20 rounded-full opacity-60" />
              </motion.div>

              {/* Benefit bubbles around Earth */}
              {[
                { label: 'Medicine', icon: '💊', x: '20%', y: '30%', color: 'bg-red-500' },
                { label: 'Technology', icon: '📱', x: '80%', y: '25%', color: 'bg-blue-500' },
                { label: 'Climate', icon: '🌡️', x: '85%', y: '70%', color: 'bg-green-500' },
                { label: 'Food', icon: '🌾', x: '15%', y: '75%', color: 'bg-yellow-500' },
                { label: 'Energy', icon: '⚡', x: '50%', y: '15%', color: 'bg-purple-500' },
                { label: 'Water', icon: '💧', x: '50%', y: '85%', color: 'bg-cyan-500' }
              ].map((benefit, index) => (
                <motion.div
                  key={index}
                  className={`absolute w-16 h-16 ${benefit.color} rounded-full cursor-pointer flex items-center justify-center text-2xl`}
                  style={{ left: benefit.x, top: benefit.y }}
                  whileHover={{ scale: 1.2 }}
                  onClick={() => alert(`${benefit.icon} ${benefit.label}: Space research has led to breakthrough innovations in this field!`)}
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ delay: index * 0.2 }}
                >
                  {benefit.icon}
                </motion.div>
              ))}

              {/* Connection lines */}
              <svg className="absolute inset-0 w-full h-full pointer-events-none">
                {[
                  { from: '50% 50%', to: '20% 30%' },
                  { from: '50% 50%', to: '80% 25%' },
                  { from: '50% 50%', to: '85% 70%' },
                  { from: '50% 50%', to: '15% 75%' },
                  { from: '50% 50%', to: '50% 15%' },
                  { from: '50% 50%', to: '50% 85%' }
                ].map((line, index) => (
                  <motion.line
                    key={index}
                    x1="50%"
                    y1="50%"
                    x2={line.to.split(' ')[0]}
                    y2={line.to.split(' ')[1]}
                    stroke="rgba(255, 255, 255, 0.3)"
                    strokeWidth="2"
                    strokeDasharray="5,5"
                    initial={{ pathLength: 0 }}
                    animate={{ pathLength: 1 }}
                    transition={{ delay: index * 0.3, duration: 1 }}
                  />
                ))}
              </svg>
            </div>

            <div className="mt-6 text-center text-gray-300">
              <p>🖱️ Click on the benefit areas to learn how space research impacts each field!</p>
            </div>
          </Card>
        </motion.div>
      )}

      {/* Completion Status */}
      {submittedReflections.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          className="max-w-4xl mx-auto mt-8"
        >
          <Card className="p-6 bg-gradient-to-r from-green-500/20 to-emerald-500/20 backdrop-blur-md border-green-400/30">
            <div className="text-center">
              <h3 className="text-xl font-bold text-white mb-2">
                🎉 Great Reflections! 
              </h3>
              <p className="text-gray-300 mb-4">
                You've completed {submittedReflections.length} of {reflectionPrompts.length} reflection topics.
              </p>
              {submittedReflections.length === reflectionPrompts.length && (
                <p className="text-green-400 font-semibold">
                  ✨ You've explored all the ways space research benefits humanity! ✨
                </p>
              )}
            </div>
          </Card>
        </motion.div>
      )}
    </div>
  );
}