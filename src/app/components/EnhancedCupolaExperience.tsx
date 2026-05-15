import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Globe3D } from './Globe3D';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { ArrowLeft, Eye, Telescope, Globe, Satellite, CheckCircle, ChevronLeft, ChevronRight } from 'lucide-react';

interface EnhancedCupolaExperienceProps {
  onBack: () => void;
  onComplete: (score: number) => void;
}

interface NASALocation {
  id: string;
  name: string;
  coordinates: { lat: number; lng: number };
  type: 'hurricane' | 'wildfire' | 'drought' | 'flood' | 'earthquake' | 'climate';
  title: string;
  description: string;
  nasaResponse: string;
  impact: string;
  technology: string;
  year: string;
  image: string;
  sourceLink: string;
  x: number;
  y: number;
}

const cupolaFacts = [
  "The Cupola has seven windows - the largest ever flown in space",
  "Each window has shutters to protect from debris and temperature extremes", 
  "The center window is 31 inches in diameter - perfect for Earth photography",
  "Cupola means 'dome' in Italian, reflecting its architectural heritage",
  "It provides 360-degree views and controls the station's robotic arm",
  "The Cupola was built by the European Space Agency as part of international cooperation"
];

const cupolaImages = [
  {
    url: "https://images-assets.nasa.gov/image/iss038e000246/iss038e000246~medium.jpg",
    description: "ISS Earth observation through Cupola - Mission ISS038E",
    mission: "ISS Expedition 38"
  },
  {
    url: "https://images-assets.nasa.gov/image/iss038e013587/iss038e013587~medium.jpg",
    description: "Astronaut Earth monitoring from Cupola observatory",
    mission: "ISS Expedition 38"
  },
  {
    url: "https://images-assets.nasa.gov/image/iss039e017154/iss039e017154~medium.jpg",
    description: "Advanced Earth imaging from ISS Cupola windows",
    mission: "ISS Expedition 39"
  },
  {
    url: "https://images-assets.nasa.gov/image/iss036e007470/iss036e007470~medium.jpg",
    description: "Cupola scientific observation and photography",
    mission: "ISS Expedition 36"
  },
  {
    url: "https://images-assets.nasa.gov/image/iss036e029572/iss036e029572~medium.jpg",
    description: "Earth science research from Cupola observatory",
    mission: "ISS Expedition 36"
  },
  {
    url: "https://images-assets.nasa.gov/image/iss026e020960/iss026e020960~medium.jpg",
    description: "Climate and weather monitoring from space",
    mission: "ISS Expedition 26"
  },
  {
    url: "https://images-assets.nasa.gov/image/iss036e029215/iss036e029215~medium.jpg",
    description: "Global environmental observation mission",
    mission: "ISS Expedition 36"
  },
  {
    url: "https://images-assets.nasa.gov/image/iss030e033294/iss030e033294~medium.jpg",
    description: "Astronaut conducting Earth observation research",
    mission: "ISS Expedition 30"
  },
  {
    url: "https://images-assets.nasa.gov/image/iss028e016227/iss028e016227~medium.jpg",
    description: "ISS Cupola Earth monitoring and documentation",
    mission: "ISS Expedition 28"
  },
  {
    url: "https://images-assets.nasa.gov/image/iss042e099123/iss042e099123~medium.jpg",
    description: "Advanced Earth photography from Cupola",
    mission: "ISS Expedition 42"
  },
  {
    url: "https://images-assets.nasa.gov/image/iss065e154254/iss065e154254~medium.jpg",
    description: "Modern Earth observation technology in action",
    mission: "ISS Expedition 65"
  }
];

export function EnhancedCupolaExperience({ onBack, onComplete }: EnhancedCupolaExperienceProps) {
  const [selectedLocation, setSelectedLocation] = useState<NASALocation | null>(null);
  const [locationsExplored, setLocationsExplored] = useState<string[]>([]);
  const [score, setScore] = useState(0);
  const [currentView, setCurrentView] = useState<'cupola' | 'earth-3d' | 'satellite-data'>('cupola');
  const [factIndex, setFactIndex] = useState(0);
  const [currentImageIndex, setCurrentImageIndex] = useState(0);

  const handleLocationSelect = (location: NASALocation) => {
    setSelectedLocation(location);
    
    // Add to explored locations if not already explored
    if (!locationsExplored.includes(location.id)) {
      setLocationsExplored(prev => [...prev, location.id]);
      const points = 120; // Points per location explored
      setScore(prev => prev + points);
      
      // Check if all locations explored (6 total)
      if (locationsExplored.length + 1 >= 6) {
        setTimeout(() => onComplete(score + points), 2000);
      }
    }
    
    setCurrentView('satellite-data');
  };

  const nextFact = () => {
    setFactIndex((prev) => (prev + 1) % cupolaFacts.length);
  };

  const nextImage = () => {
    setCurrentImageIndex((prev) => (prev + 1) % cupolaImages.length);
  };

  const prevImage = () => {
    setCurrentImageIndex((prev) => (prev - 1 + cupolaImages.length) % cupolaImages.length);
  };

  const currentImage = cupolaImages[currentImageIndex];

  return (
    <div className="min-h-screen p-4">
      {/* Header */}
      <motion.div 
        className="flex justify-between items-center mb-6"
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
      >
        <Button
          id="cupola-back-button"
          onClick={onBack}
          variant="outline"
          className="border-white/30 text-black hover:bg-white/10"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>
        
        <div className="text-center">
          <h1 className="text-3xl font-bold text-white">🌍 ISS Cupola Observatory</h1>
          <p className="text-gray-300">Earth Monitoring & Disaster Response</p>
        </div>
        
        <div className="text-right">
          <Badge className="bg-green-500 text-white mb-2 px-4 py-2">
            Score: {score}
          </Badge>
          <div className="text-gray-300 text-sm">
            Locations: {locationsExplored.length}/6
          </div>
        </div>
      </motion.div>

      <div className="max-w-7xl mx-auto">
        {/* View Navigation */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="flex justify-center gap-4 mb-6"
        >
          <Button
            onClick={() => setCurrentView('cupola')}
            className={`px-6 py-3 ${
              currentView === 'cupola'
                ? 'bg-blue-500 text-white'
                : 'bg-white/10 text-gray-300 hover:bg-white/20'
            }`}
          >
            <Eye className="w-4 h-4 mr-2" />
            Cupola View
          </Button>
          
          <Button
            onClick={() => setCurrentView('earth-3d')}
            className={`px-6 py-3 ${
              currentView === 'earth-3d'
                ? 'bg-green-500 text-white'
                : 'bg-white/10 text-gray-300 hover:bg-white/20'
            }`}
          >
            <Globe className="w-4 h-4 mr-2" />
            3D Earth Monitor
          </Button>
          
          {selectedLocation && (
            <Button
              onClick={() => setCurrentView('satellite-data')}
              className={`px-6 py-3 ${
                currentView === 'satellite-data'
                  ? 'bg-purple-500 text-white'
                  : 'bg-white/10 text-gray-300 hover:bg-white/20'
              }`}
            >
              <Satellite className="w-4 h-4 mr-2" />
              Satellite Data
            </Button>
          )}
        </motion.div>

        <div className="grid lg:grid-cols-3 gap-8">
          {/* Main View Area */}
          <div className="lg:col-span-2">
            {/* Cupola Interior View */}
            {currentView === 'cupola' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
              >
                <Card className="p-6 bg-white/10 backdrop-blur-md border-white/20">
                  <h3 className="text-xl font-bold text-white mb-4">🔭 Inside the Cupola</h3>
                  
                  {/* NASA ISS Cupola Image Gallery */}
                  <div className="relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl overflow-hidden border-4 border-gray-600">
                    <motion.div
                      key={currentImageIndex}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ duration: 0.3 }}
                    >
                      <ImageWithFallback
                        src={currentImage.url}
                        alt={currentImage.description}
                        className="w-full h-96 object-cover"
                      />
                    </motion.div>
                    
                    {/* Navigation Arrows */}
                    <Button
                      onClick={prevImage}
                      className="absolute left-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full"
                      size="sm"
                    >
                      <ChevronLeft className="w-5 h-5" />
                    </Button>
                    
                    <Button
                      onClick={nextImage}
                      className="absolute right-2 top-1/2 transform -translate-y-1/2 bg-black/50 hover:bg-black/70 text-white p-2 rounded-full"
                      size="sm"
                    >
                      <ChevronRight className="w-5 h-5" />
                    </Button>
                    
                    {/* Image Info Overlay */}
                    <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/80 to-transparent p-4">
                      <div className="text-white">
                        <h4 className="font-medium text-sm">{currentImage.mission}</h4>
                        <p className="text-gray-300 text-xs">{currentImage.description}</p>
                      </div>
                    </div>
                    
                    {/* Image Counter */}
                    <div className="absolute top-2 left-2 bg-black/70 rounded px-2 py-1 text-xs text-white">
                      {currentImageIndex + 1} / {cupolaImages.length}
                    </div>
                    
                    {/* Window shutters indicator */}
                    
                  </div>
                  
                  {/* Image Navigation Dots */}
                  <div className="flex justify-center gap-2 mt-4">
                    {cupolaImages.map((_, index) => (
                      <button
                        key={index}
                        onClick={() => setCurrentImageIndex(index)}
                        className={`w-2 h-2 rounded-full transition-all ${
                          index === currentImageIndex
                            ? 'bg-blue-400 w-4'
                            : 'bg-gray-500 hover:bg-gray-400'
                        }`}
                      />
                    ))}
                  </div>
                    
                  {/* Window Controls */}
                  <div className="flex justify-center gap-4 mt-4">
                    <Button
                      size="sm"
                      className="bg-green-500 hover:bg-green-600 text-white"
                      onClick={() => setCurrentView('earth-3d')}
                    >
                      <Telescope className="w-4 h-4 mr-1" />
                      Monitor Earth
                    </Button>
                  </div>
                  
                  {/* Cupola Facts */}
                  <Card className="p-4 bg-blue-500/20 border-blue-400/30 mt-6">
                    <h4 className="text-white font-bold mb-2">💡 Cupola Fact</h4>
                    <p className="text-gray-300 text-sm">{cupolaFacts[factIndex]}</p>
                    <Button
                      onClick={nextFact}
                      size="sm"
                      className="mt-3 bg-blue-600 hover:bg-blue-700 text-white"
                    >
                      Next Fact
                    </Button>
                  </Card>
                </Card>
              </motion.div>
            )}

            {/* 3D Earth View */}
            {currentView === 'earth-3d' && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
                className="h-[700px]"
              >
                <Globe3D onLocationSelect={handleLocationSelect} />
              </motion.div>
            )}

            {/* Satellite Data View */}
            {currentView === 'satellite-data' && selectedLocation && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: 0.1 }}
              >
                <Card className="p-6 bg-white/10 backdrop-blur-md border-white/20">
                  <div className="flex items-center gap-3 mb-4">
                    <Satellite className="w-6 h-6 text-blue-400" />
                    <h3 className="text-xl font-bold text-white">NASA Satellite Analysis</h3>
                  </div>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {/* Satellite Image */}
                    <div>
                      <h4 className="text-white font-medium mb-3">Satellite Imagery</h4>
                      <div className="relative">
                        <ImageWithFallback
                          src={selectedLocation.image}
                          alt={selectedLocation.title}
                          className="w-full h-48 object-cover rounded-lg"
                        />
                      </div>
                    </div>
                    
                    {/* Data Analysis */}
                    <div className="space-y-4">
                      <div>
                        <h5 className="text-blue-400 font-medium mb-1">Event Details</h5>
                        <p className="text-gray-300 text-sm">{selectedLocation.description}</p>
                      </div>
                      
                      <div>
                        <h5 className="text-green-400 font-medium mb-1">NASA Response</h5>
                        <p className="text-gray-300 text-sm">{selectedLocation.nasaResponse}</p>
                      </div>
                      
                      <div>
                        <h5 className="text-purple-400 font-medium mb-1">Technology Used</h5>
                        <p className="text-gray-300 text-sm">{selectedLocation.technology}</p>
                      </div>
                      
                      <div>
                        <h5 className="text-yellow-400 font-medium mb-1">Impact</h5>
                        <p className="text-gray-300 text-sm">{selectedLocation.impact}</p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Real NASA Data Sources */}
                  <div className="mt-6 p-4 bg-gradient-to-r from-blue-500/20 to-purple-500/20 rounded-lg border border-blue-400/30">
                    <h5 className="text-white font-bold mb-3 flex items-center gap-2">
                      🔗 Real NASA Data Source
                    </h5>
                    <a 
                      href={selectedLocation.sourceLink} 
                      target="_blank" 
                      rel="noopener noreferrer" 
                      className="inline-flex items-center gap-2 px-4 py-3 bg-blue-500/30 hover:bg-blue-500/50 text-blue-300 hover:text-blue-200 rounded-lg border border-blue-400/30 transition-all"
                    >
                      <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                      </svg>
                      <span>View Source: {selectedLocation.title}</span>
                    </a>
                    <p className="text-gray-400 text-xs mt-2">
                      Click to view the official NASA Earth Observatory page for this event
                    </p>
                  </div>
                </Card>
              </motion.div>
            )}
          </div>

          {/* Side Panel */}
          <div className="space-y-6">
            {/* Mission Progress */}
            <motion.div
              initial={{ opacity: 0, x: 20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.2 }}
            >
              <Card className="p-6 bg-white/10 backdrop-blur-md border-white/20">
                <h3 className="text-lg font-bold text-white mb-4">🎯 Mission Progress</h3>
                
                <div className="space-y-3">
                  <div className="flex justify-between items-center">
                    <span className="text-gray-300">Locations Explored</span>
                    <Badge className="bg-blue-500 text-white">
                      {locationsExplored.length}/6
                    </Badge>
                  </div>
                  
                  <div className="w-full bg-gray-700 rounded-full h-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-green-500 h-2 rounded-full transition-all duration-500"
                      style={{ width: `${(locationsExplored.length / 6) * 100}%` }}
                    />
                  </div>
                  
                  <p className="text-gray-400 text-sm">
                    Explore all NASA disaster response locations to complete your mission
                  </p>
                </div>
              </Card>
            </motion.div>

            {/* Explored Locations */}
            {locationsExplored.length > 0 && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
              >
                <Card className="p-6 bg-white/10 backdrop-blur-md border-white/20">
                  <h3 className="text-lg font-bold text-white mb-4">✅ Locations Explored</h3>
                  
                  <div className="space-y-2">
                    {locationsExplored.map((locationId, index) => (
                      <div
                        key={locationId}
                        className="flex items-center gap-2 p-2 bg-green-500/20 rounded border border-green-400/30"
                      >
                        <CheckCircle className="w-4 h-4 text-green-400" />
                        <span className="text-white text-sm">Location {index + 1}</span>
                        <Badge className="bg-green-600 text-white text-xs ml-auto">
                          +120 pts
                        </Badge>
                      </div>
                    ))}
                  </div>
                </Card>
              </motion.div>
            )}
          </div>
        </div>

        {/* Mission Complete */}
        {locationsExplored.length >= 6 && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
          >
            <Card className="p-8 bg-gradient-to-r from-green-500/20 to-blue-500/20 backdrop-blur-md border-green-400/30 text-center max-w-md">
              <motion.div
                animate={{ rotate: 360 }}
                transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
                className="w-16 h-16 mx-auto mb-4 bg-gradient-to-r from-green-400 to-blue-500 rounded-full flex items-center justify-center"
              >
                <CheckCircle className="w-8 h-8 text-white" />
              </motion.div>
              
              <h3 className="text-3xl font-bold text-white mb-4">
                🎉 Mission Complete!
              </h3>
              <p className="text-gray-300 text-lg mb-2">
                Final Score: {score} points
              </p>
              <p className="text-gray-400 mb-6">
                You've successfully explored all NASA disaster response locations from the ISS Cupola!
              </p>
              
              <Button
                onClick={onBack}
                className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white px-8 py-3"
              >
                Return to Home
              </Button>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}