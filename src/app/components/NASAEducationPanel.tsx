import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Card, CardContent } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { 
  BookOpen, 
  Rocket, 
  Globe, 
  Users, 
  Microscope, 
  Target,
  ExternalLink,
  ChevronDown,
  ChevronUp,
  Star
} from 'lucide-react';
import { NASA_EDUCATIONAL_RESOURCES, ISS_ORBITAL_DATA } from '../data/nasa-resources';

interface NASAEducationPanelProps {
  levelId: number;
  levelYear: number;
}

const NASA_EDUCATION_DATA = {
  cupola: {
    title: NASA_EDUCATIONAL_RESOURCES.cupolaInfo.title,
    description: NASA_EDUCATIONAL_RESOURCES.cupolaInfo.description,
    keyFacts: [
      `Diameter: ${NASA_EDUCATIONAL_RESOURCES.cupolaInfo.technicalSpecs.diameter}`,
      `Height: ${NASA_EDUCATIONAL_RESOURCES.cupolaInfo.technicalSpecs.height}`,
      `Windows: ${NASA_EDUCATIONAL_RESOURCES.cupolaInfo.technicalSpecs.windows}`,
      `Launched: ${NASA_EDUCATIONAL_RESOURCES.cupolaInfo.technicalSpecs.launched}`
    ],
    realWorldImpact: "Cupola observations enable real-time Earth monitoring for disaster response, climate research, and space operations. Critical for ISS robotic arm control and spacecraft docking operations.",
    nasaResources: [
      { name: "NASA Image and Video Library - Cupola", url: "https://images.nasa.gov/search?q=cupola" },
      { name: "ISS Earth Observation Gallery", url: "https://eol.jsc.nasa.gov/" }
    ]
  },
  nbl: {
    title: NASA_EDUCATIONAL_RESOURCES.nblInfo.title,
    description: NASA_EDUCATIONAL_RESOURCES.nblInfo.description,
    keyFacts: [
      `Pool Dimensions: ${NASA_EDUCATIONAL_RESOURCES.nblInfo.technicalSpecs.poolDimensions}`,
      `Capacity: ${NASA_EDUCATIONAL_RESOURCES.nblInfo.technicalSpecs.capacity}`,
      `Temperature: ${NASA_EDUCATIONAL_RESOURCES.nblInfo.technicalSpecs.temperature}`,
      `Location: ${NASA_EDUCATIONAL_RESOURCES.nblInfo.technicalSpecs.location}`
    ],
    realWorldImpact: "NBL training has directly enabled over 270 successful spacewalks, maintaining the ISS and enabling scientific breakthroughs. Critical for astronaut safety and mission success.",
    nasaResources: [
      { name: "NASA Johnson Space Center Flickr - NBL", url: "https://www.flickr.com/photos/nasajohnson/collections/" },
      { name: "Neutral Buoyancy Lab Overview", url: "https://www.nasa.gov/centers/johnson/pdf/584724main_Wings-ch4c-pgs182-199.pdf" }
    ]
  },
  research: {
    title: "ISS Scientific Research",
    description: "The ISS is humanity's premier microgravity laboratory, conducting thousands of experiments.",
    keyFacts: [
      "Over 3,000 research investigations completed",
      "Scientists from 100+ countries have participated",
      `Current altitude: ${ISS_ORBITAL_DATA.altitude} km`,
      `Orbital period: ${ISS_ORBITAL_DATA.orbitalPeriod} minutes`
    ],
    realWorldImpact: "ISS research has led to medical breakthroughs, new materials, and a deeper understanding of Earth's climate systems. Results directly benefit life on Earth.",
    nasaResources: [
      { name: "Station Research and Technology", url: "https://www.nasa.gov/mission_pages/station/research/" },
      { name: "NASA Open Data Portal", url: "https://data.nasa.gov/" }
    ]
  }
};

const LEVEL_HIGHLIGHTS = {
  1: { focus: 'research', highlight: 'International cooperation begins' },
  2: { focus: 'research', highlight: 'Continuous human presence established' },
  3: { focus: 'research', highlight: 'Primary research facility added' },
  4: { focus: 'nbl', highlight: 'Safety improvements through training' },
  5: { focus: 'research', highlight: 'Advanced international research capabilities' },
  6: { focus: 'nbl', highlight: 'Transition to new transportation methods' },
  7: { focus: 'research', highlight: 'Long-duration mission research' },
  8: { focus: 'nbl', highlight: 'Historic spacewalk achievements' },
  9: { focus: 'cupola', highlight: 'Commercial space transportation era' },
  10: { focus: 'cupola', highlight: 'Global scientific collaboration legacy' }
};

export function NASAEducationPanel({ levelId, levelYear }: NASAEducationPanelProps) {
  const [expandedSection, setExpandedSection] = useState<string | null>(null);
  const [selectedTopic, setSelectedTopic] = useState<'cupola' | 'nbl' | 'research'>('research');

  const levelHighlight = LEVEL_HIGHLIGHTS[levelId as keyof typeof LEVEL_HIGHLIGHTS] || LEVEL_HIGHLIGHTS[1];
  const educationData = NASA_EDUCATION_DATA[selectedTopic];

  const toggleSection = (section: string) => {
    setExpandedSection(expandedSection === section ? null : section);
  };

  return (
    <Card className="bg-white/5 backdrop-blur-md border-white/10">
      <CardContent className="p-6">
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center">
            <BookOpen className="w-6 h-6 text-blue-400 mr-3" />
            <h2 className="text-xl font-bold text-white">NASA Education Hub</h2>
          </div>
          <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">
            Level {levelId} • {levelYear}
          </Badge>
        </div>

        {/* Topic Selection */}
        <div className="grid grid-cols-3 gap-2 mb-6">
          {[
            { key: 'cupola', icon: Globe, label: 'Cupola', color: 'blue' },
            { key: 'nbl', icon: Users, label: 'NBL Training', color: 'cyan' },
            { key: 'research', icon: Microscope, label: 'Research', color: 'purple' }
          ].map(({ key, icon: Icon, label, color }) => (
            <Button
              key={key}
              onClick={() => setSelectedTopic(key as any)}
              variant="outline"
              className={`p-3 h-auto ${
                selectedTopic === key
                  ? `bg-${color}-500/20 border-${color}-500/50 text-${color}-300`
                  : 'bg-white/5 border-white/20 text-gray-300 hover:bg-white/10'
              }`}
            >
              <Icon className="w-4 h-4 mb-1" />
              <span className="text-xs">{label}</span>
            </Button>
          ))}
        </div>

        {/* Level-specific highlight */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/30 rounded-lg p-4 mb-6"
        >
          <div className="flex items-center mb-2">
            <Star className="w-5 h-5 text-yellow-400 mr-2" />
            <h4 className="text-yellow-300 font-semibold">{levelYear} Mission Focus</h4>
          </div>
          <p className="text-yellow-200 text-sm">{levelHighlight.highlight}</p>
        </motion.div>

        {/* Main education content */}
        <div className="space-y-4">
          <motion.div
            key={selectedTopic}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.3 }}
          >
            <h3 className="text-white font-semibold mb-2">{educationData.title}</h3>
            <p className="text-gray-300 text-sm mb-4 leading-relaxed">
              {educationData.description}
            </p>

            {/* Key Facts */}
            <div className="mb-4">
              <Button
                onClick={() => toggleSection('facts')}
                variant="ghost"
                className="w-full justify-between p-0 h-auto text-white hover:bg-white/5"
              >
                <span className="font-medium">Key Facts</span>
                {expandedSection === 'facts' ? 
                  <ChevronUp className="w-4 h-4" /> : 
                  <ChevronDown className="w-4 h-4" />
                }
              </Button>
              
              <AnimatePresence>
                {expandedSection === 'facts' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 space-y-2"
                  >
                    {educationData.keyFacts.map((fact, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                        className="flex items-start"
                      >
                        <Target className="w-3 h-3 text-blue-400 mr-2 mt-1 flex-shrink-0" />
                        <span className="text-gray-300 text-sm">{fact}</span>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* Real World Impact */}
            <div className="mb-4">
              <Button
                onClick={() => toggleSection('impact')}
                variant="ghost"
                className="w-full justify-between p-0 h-auto text-white hover:bg-white/5"
              >
                <span className="font-medium">Real World Impact</span>
                {expandedSection === 'impact' ? 
                  <ChevronUp className="w-4 h-4" /> : 
                  <ChevronDown className="w-4 h-4" />
                }
              </Button>
              
              <AnimatePresence>
                {expandedSection === 'impact' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 p-3 bg-green-500/10 border border-green-500/30 rounded-lg"
                  >
                    <p className="text-green-300 text-sm leading-relaxed">
                      {educationData.realWorldImpact}
                    </p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>

            {/* NASA Resources */}
            <div>
              <Button
                onClick={() => toggleSection('resources')}
                variant="ghost"
                className="w-full justify-between p-0 h-auto text-white hover:bg-white/5"
              >
                <span className="font-medium">Learn More</span>
                {expandedSection === 'resources' ? 
                  <ChevronUp className="w-4 h-4" /> : 
                  <ChevronDown className="w-4 h-4" />
                }
              </Button>
              
              <AnimatePresence>
                {expandedSection === 'resources' && (
                  <motion.div
                    initial={{ opacity: 0, height: 0 }}
                    animate={{ opacity: 1, height: 'auto' }}
                    exit={{ opacity: 0, height: 0 }}
                    className="mt-3 space-y-2"
                  >
                    {educationData.nasaResources.map((resource, index) => (
                      <motion.div
                        key={index}
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.1 }}
                      >
                        <Button
                          variant="outline"
                          size="sm"
                          className="w-full justify-between bg-white/5 border-white/20 text-gray-300 hover:bg-white/10"
                          onClick={() => window.open(resource.url, '_blank')}
                        >
                          <span className="text-sm">{resource.name}</span>
                          <ExternalLink className="w-3 h-3" />
                        </Button>
                      </motion.div>
                    ))}
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          </motion.div>
        </div>

        {/* Mission Connection */}
        <div className="mt-6 pt-4 border-t border-white/10">
          <div className="flex items-center justify-center">
            <Rocket className="w-4 h-4 text-purple-400 mr-2" />
            <span className="text-purple-300 text-sm font-medium">
              Contributing to 25 years of scientific discovery
            </span>
          </div>
        </div>
      </CardContent>
    </Card>
  );
}