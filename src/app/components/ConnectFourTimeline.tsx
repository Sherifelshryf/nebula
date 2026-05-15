import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { 
  Calendar,
  Rocket,
  Users,
  Wrench,
  Satellite,
  Award,
  ChevronLeft,
  ChevronRight,
  Play,
  Pause,
  RotateCcw,
  Star,
  Globe,
  Clock,
  Info
} from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { GAME_LEVELS } from '../data/levels';

interface TimelineEvent {
  id: number;
  year: number;
  title: string;
  description: string;
  milestone: string;
  category: 'launch' | 'crew' | 'construction' | 'science' | 'achievement';
  imageUrl?: string;
  isCompleted: boolean;
}

interface ConnectFourTimelineProps {
  completedLevels?: number[];
  onYearSelect?: (year: number) => void;
  onComplete?: () => void;
}

export function ConnectFourTimeline({ 
  completedLevels = [], 
  onYearSelect, 
  onComplete 
}: ConnectFourTimelineProps) {
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [isAutoPlaying, setIsAutoPlaying] = useState(false);
  const [currentAutoYear, setCurrentAutoYear] = useState(0);
  const [viewMode, setViewMode] = useState<'timeline' | 'grid' | 'details'>('timeline');
  const [selectedEvent, setSelectedEvent] = useState<TimelineEvent | null>(null);

  // Convert levels to timeline events
  const timelineEvents: TimelineEvent[] = GAME_LEVELS.map(level => ({
    id: level.id,
    year: level.year,
    title: level.title,
    description: level.description,
    milestone: level.milestone,
    category: getCategoryFromYear(level.year),
    imageUrl: level.imageUrl,
    isCompleted: completedLevels.includes(level.id)
  }));

  function getCategoryFromYear(year: number): 'launch' | 'crew' | 'construction' | 'science' | 'achievement' {
    if (year === 1998) return 'launch';
    if (year === 2000 || year === 2015 || year === 2020) return 'crew';
    if (year === 2001 || year === 2008 || year === 2011) return 'construction';
    if (year === 2005 || year === 2019) return 'achievement';
    return 'science';
  }

  const getCategoryIcon = (category: string) => {
    switch (category) {
      case 'launch': return <Rocket className="w-4 h-4" />;
      case 'crew': return <Users className="w-4 h-4" />;
      case 'construction': return <Wrench className="w-4 h-4" />;
      case 'science': return <Star className="w-4 h-4" />;
      case 'achievement': return <Award className="w-4 h-4" />;
      default: return <Satellite className="w-4 h-4" />;
    }
  };

  const getCategoryColor = (category: string) => {
    switch (category) {
      case 'launch': return 'bg-red-500/20 text-red-300 border-red-500/30';
      case 'crew': return 'bg-blue-500/20 text-blue-300 border-blue-500/30';
      case 'construction': return 'bg-green-500/20 text-green-300 border-green-500/30';
      case 'science': return 'bg-purple-500/20 text-purple-300 border-purple-500/30';
      case 'achievement': return 'bg-yellow-500/20 text-yellow-300 border-yellow-500/30';
      default: return 'bg-gray-500/20 text-gray-300 border-gray-500/30';
    }
  };

  // Auto-play functionality
  useEffect(() => {
    let interval: NodeJS.Timeout;
    if (isAutoPlaying) {
      interval = setInterval(() => {
        setCurrentAutoYear(prev => {
          const nextIndex = (prev + 1) % timelineEvents.length;
          setSelectedYear(timelineEvents[nextIndex].year);
          return nextIndex;
        });
      }, 3000);
    }
    return () => clearInterval(interval);
  }, [isAutoPlaying, timelineEvents.length]);

  const handleYearClick = (year: number) => {
    setSelectedYear(year);
    setIsAutoPlaying(false);
    const event = timelineEvents.find(e => e.year === year);
    if (event) {
      setSelectedEvent(event);
      if (onYearSelect) onYearSelect(year);
    }
  };

  const handleAutoPlay = () => {
    setIsAutoPlaying(!isAutoPlaying);
    if (!isAutoPlaying) {
      setCurrentAutoYear(0);
      setSelectedYear(timelineEvents[0].year);
    }
  };

  if (viewMode === 'details' && selectedEvent) {
    return (
      <div className="space-y-4">
        <div className="flex items-center justify-between">
          <Button
            onClick={() => setViewMode('timeline')}
            variant="ghost"
            className="text-blue-400 hover:text-blue-300"
          >
            <ChevronLeft className="w-4 h-4 mr-1" />
            Back to Timeline
          </Button>
          <Badge className={getCategoryColor(selectedEvent.category)}>
            {getCategoryIcon(selectedEvent.category)}
            <span className="ml-1 capitalize">{selectedEvent.category}</span>
          </Badge>
        </div>

        <Card className="bg-gradient-to-br from-blue-900/20 to-purple-900/20 border-blue-500/30">
          <CardHeader>
            <div className="flex items-center justify-between">
              <div>
                <CardTitle className="text-2xl text-white flex items-center">
                  <Calendar className="w-6 h-6 mr-2 text-blue-400" />
                  {selectedEvent.year}
                </CardTitle>
                <h3 className="text-xl text-blue-300 mt-1">{selectedEvent.title}</h3>
              </div>
              {selectedEvent.isCompleted && (
                <Award className="w-8 h-8 text-yellow-400" />
              )}
            </div>
          </CardHeader>
          <CardContent className="space-y-4">
            {selectedEvent.imageUrl && (
              <div className="relative h-48 rounded-lg overflow-hidden">
                <ImageWithFallback
                  src={selectedEvent.imageUrl}
                  alt={selectedEvent.title}
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent" />
                <div className="absolute bottom-4 left-4 text-white">
                  <p className="text-sm font-medium">{selectedEvent.milestone}</p>
                </div>
              </div>
            )}

            <div className="grid md:grid-cols-2 gap-4">
              <div>
                <h4 className="text-white font-semibold mb-2 flex items-center">
                  <Info className="w-4 h-4 mr-2 text-green-400" />
                  Description
                </h4>
                <p className="text-gray-300 text-sm leading-relaxed">
                  {selectedEvent.description}
                </p>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-2 flex items-center">
                  <Star className="w-4 h-4 mr-2 text-purple-400" />
                  Historic Milestone
                </h4>
                <p className="text-purple-300 text-sm font-medium">
                  {selectedEvent.milestone}
                </p>
                
                <div className="mt-3 p-3 bg-white/5 rounded-lg">
                  <div className="text-xs text-gray-400 mb-1">Timeline Progress</div>
                  <div className="flex items-center justify-between">
                    <span className="text-white text-sm">
                      Year {selectedEvent.id} of 10
                    </span>
                    <span className="text-blue-300 text-sm">
                      {Math.round((selectedEvent.id / 10) * 100)}% Complete
                    </span>
                  </div>
                  <div className="w-full bg-gray-700 rounded-full h-2 mt-2">
                    <div 
                      className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full"
                      style={{ width: `${(selectedEvent.id / 10) * 100}%` }}
                    />
                  </div>
                </div>
              </div>
            </div>

            <div className="flex gap-2 pt-4">
              <Button
                onClick={() => {
                  const currentIndex = timelineEvents.findIndex(e => e.id === selectedEvent.id);
                  if (currentIndex > 0) {
                    const prevEvent = timelineEvents[currentIndex - 1];
                    setSelectedEvent(prevEvent);
                    setSelectedYear(prevEvent.year);
                  }
                }}
                disabled={selectedEvent.id === 1}
                variant="outline"
                size="sm"
              >
                <ChevronLeft className="w-4 h-4 mr-1" />
                Previous
              </Button>
              <Button
                onClick={() => {
                  const currentIndex = timelineEvents.findIndex(e => e.id === selectedEvent.id);
                  if (currentIndex < timelineEvents.length - 1) {
                    const nextEvent = timelineEvents[currentIndex + 1];
                    setSelectedEvent(nextEvent);
                    setSelectedYear(nextEvent.year);
                  }
                }}
                disabled={selectedEvent.id === timelineEvents.length}
                variant="outline"
                size="sm"
              >
                Next
                <ChevronRight className="w-4 h-4 ml-1" />
              </Button>
            </div>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h3 className="text-white font-semibold flex items-center">
          <Calendar className="w-5 h-5 mr-2 text-blue-400" />
          ISS Timeline: 25 Years of History
        </h3>
        <div className="flex gap-2">
          <Badge className="bg-blue-500/20 text-blue-300 border-blue-500/30">
            <Globe className="w-3 h-3 mr-1" />
            {completedLevels.length}/10 Explored
          </Badge>
          <Button
            onClick={handleAutoPlay}
            variant="ghost"
            size="sm"
            className="text-blue-400 hover:text-blue-300"
          >
            {isAutoPlaying ? (
              <>
                <Pause className="w-4 h-4 mr-1" />
                Pause Tour
              </>
            ) : (
              <>
                <Play className="w-4 h-4 mr-1" />
                Auto Tour
              </>
            )}
          </Button>
        </div>
      </div>

      {/* Timeline Controls */}
      <Card className="bg-white/5 border-white/10">
        <CardContent className="p-4">
          <div className="flex items-center justify-between mb-4">
            <div className="flex gap-2">
              <Button
                onClick={() => setViewMode('timeline')}
                variant={viewMode === 'timeline' ? 'default' : 'ghost'}
                size="sm"
              >
                Timeline
              </Button>
              <Button
                onClick={() => setViewMode('grid')}
                variant={viewMode === 'grid' ? 'default' : 'ghost'}
                size="sm"
              >
                Grid View
              </Button>
            </div>
            <Button
              onClick={() => {
                setSelectedYear(null);
                setSelectedEvent(null);
                setIsAutoPlaying(false);
              }}
              variant="ghost"
              size="sm"
              className="text-gray-400 hover:text-white"
            >
              <RotateCcw className="w-4 h-4 mr-1" />
              Reset
            </Button>
          </div>

          {viewMode === 'timeline' && (
            <div className="relative">
              {/* Timeline line */}
              <div className="absolute left-6 top-0 bottom-0 w-0.5 bg-gradient-to-b from-blue-500 to-purple-500" />
              
              {/* Timeline events */}
              <div className="space-y-4">
                {timelineEvents.map((event, index) => (
                  <motion.div
                    key={event.id}
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: index * 0.1 }}
                    className="relative flex items-start gap-4"
                  >
                    {/* Year marker */}
                    <div 
                      className={`relative z-10 w-12 h-12 rounded-full border-2 flex items-center justify-center cursor-pointer transition-all ${
                        selectedYear === event.year
                          ? 'bg-blue-500 border-blue-400 scale-110' 
                          : event.isCompleted
                          ? 'bg-green-600 border-green-500'
                          : 'bg-gray-700 border-gray-600 hover:bg-gray-600'
                      }`}
                      onClick={() => handleYearClick(event.year)}
                    >
                      {event.isCompleted ? (
                        <Award className="w-5 h-5 text-white" />
                      ) : (
                        <span className="text-white text-xs font-bold">
                          {event.year.toString().slice(-2)}
                        </span>
                      )}
                    </div>

                    {/* Event card */}
                    <motion.div
                      className={`flex-1 cursor-pointer transition-all ${
                        selectedYear === event.year ? 'scale-105' : ''
                      }`}
                      onClick={() => handleYearClick(event.year)}
                      whileHover={{ scale: 1.02 }}
                    >
                      <Card className={`bg-white/5 hover:bg-white/10 border-white/10 transition-colors ${
                        selectedYear === event.year ? 'border-blue-500/50 bg-blue-900/20' : ''
                      }`}>
                        <CardContent className="p-3">
                          <div className="flex items-start justify-between mb-2">
                            <div className="flex-1">
                              <div className="flex items-center gap-2 mb-1">
                                <h4 className="text-white font-medium">{event.year}</h4>
                                <Badge className={`text-xs ${getCategoryColor(event.category)}`}>
                                  {getCategoryIcon(event.category)}
                                  <span className="ml-1 capitalize">{event.category}</span>
                                </Badge>
                              </div>
                              <h5 className="text-blue-300 font-medium text-sm">{event.title}</h5>
                              <p className="text-gray-300 text-xs mt-1">{event.milestone}</p>
                            </div>
                            <Button
                              onClick={(e) => {
                                e.stopPropagation();
                                setSelectedEvent(event);
                                setViewMode('details');
                              }}
                              variant="ghost"
                              size="sm"
                              className="text-blue-400 hover:text-blue-300"
                            >
                              <Info className="w-4 h-4" />
                            </Button>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  </motion.div>
                ))}
              </div>
            </div>
          )}

          {viewMode === 'grid' && (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3">
              {timelineEvents.map((event) => (
                <motion.div
                  key={event.id}
                  whileHover={{ scale: 1.05 }}
                  className={`cursor-pointer ${
                    selectedYear === event.year ? 'ring-2 ring-blue-500' : ''
                  }`}
                  onClick={() => handleYearClick(event.year)}
                >
                  <Card className={`bg-white/5 hover:bg-white/10 border-white/10 transition-colors ${
                    selectedYear === event.year ? 'border-blue-500/50 bg-blue-900/20' : ''
                  }`}>
                    <CardContent className="p-3 text-center">
                      <div className={`w-8 h-8 mx-auto mb-2 rounded-full flex items-center justify-center ${
                        event.isCompleted ? 'bg-green-600' : 'bg-gray-700'
                      }`}>
                        {event.isCompleted ? (
                          <Award className="w-4 h-4 text-white" />
                        ) : (
                          getCategoryIcon(event.category)
                        )}
                      </div>
                      <div className="text-white font-medium text-sm">{event.year}</div>
                      <div className="text-gray-300 text-xs mt-1 truncate">{event.title}</div>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Selected year details */}
      <AnimatePresence>
        {selectedYear && !selectedEvent && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
          >
            <Card className="bg-gradient-to-r from-blue-900/20 to-purple-900/20 border-blue-500/30">
              <CardContent className="p-4">
                {(() => {
                  const event = timelineEvents.find(e => e.year === selectedYear);
                  return event ? (
                    <div className="grid md:grid-cols-2 gap-4">
                      <div>
                        <h4 className="text-white font-semibold text-lg mb-2">
                          {event.year}: {event.title}
                        </h4>
                        <p className="text-gray-300 text-sm mb-3">{event.description}</p>
                        <Badge className={getCategoryColor(event.category)}>
                          {getCategoryIcon(event.category)}
                          <span className="ml-1">{event.milestone}</span>
                        </Badge>
                      </div>
                      <div className="flex items-center justify-center">
                        <Button
                          onClick={() => {
                            setSelectedEvent(event);
                            setViewMode('details');
                          }}
                          className="bg-blue-600 hover:bg-blue-700"
                        >
                          <Info className="w-4 h-4 mr-2" />
                          View Full Details
                        </Button>
                      </div>
                    </div>
                  ) : null;
                })()}
              </CardContent>
            </Card>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Progress indicator */}
      <div className="text-center text-gray-400 text-sm">
        <Clock className="w-4 h-4 inline mr-1" />
        25 years of space exploration • {completedLevels.length} milestones unlocked
      </div>
    </div>
  );
}