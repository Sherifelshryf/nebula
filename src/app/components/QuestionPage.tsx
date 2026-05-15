import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Alert, AlertDescription } from './ui/alert';
import { CheckCircle, XCircle, Play, ArrowLeft, Calendar, Video, BookOpen, ExternalLink } from 'lucide-react';
import { Question } from '../data/questions';

interface QuestionPageProps {
  question: Question;
  onBack?: () => void;
}

export function QuestionPage({ question, onBack }: QuestionPageProps) {
  console.log('QuestionPage rendered with question:', question);
  
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [showVideo, setShowVideo] = useState(false);

  const handleAnswerSelect = (index: number) => {
    setSelectedAnswer(index);
    setShowResult(true);
  };

  const isCorrect = selectedAnswer === question.correctAnswer;

  // Extract YouTube video ID for embedding
  const getYouTubeEmbedUrl = (url: string) => {
    const videoId = url.split('v=')[1]?.split('&')[0] || url.split('youtu.be/')[1];
    return videoId ? `https://www.youtube.com/embed/${videoId}` : url;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="text-center mb-8"
        >
          <div className="flex items-center justify-center gap-2 mb-4">
            <Calendar className="w-6 h-6 text-purple-400" />
            <Badge className="bg-blue-500 text-white text-lg">
              Year {question.year}
            </Badge>
          </div>
          <h1 className="text-3xl font-bold text-white mb-2">
            Space History Challenge
          </h1>
          <p className="text-gray-300">
            Question ID: {question.id}
          </p>
        </motion.div>

        {/* Question Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ delay: 0.1 }}
        >
          <Card className="bg-white/10 backdrop-blur-lg p-8 mb-6">
            <div className="text-center mb-8">
              <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <BookOpen className="w-8 h-8 text-white" />
              </div>
              <h2 className="text-2xl font-bold text-white mb-4">
                {question.question}
              </h2>
            </div>

            {/* Answer Options */}
            <div className="space-y-4 mb-8">
              {question.options.map((option, index) => (
                <motion.button
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.2 + index * 0.1 }}
                  onClick={() => !showResult && handleAnswerSelect(index)}
                  disabled={showResult}
                  className={`w-full p-4 text-left rounded-lg border-2 transition-all duration-300 ${
                    showResult
                      ? index === question.correctAnswer
                        ? 'bg-green-500/20 border-green-400 text-green-100'
                        : index === selectedAnswer && index !== question.correctAnswer
                        ? 'bg-red-500/20 border-red-400 text-red-100'
                        : 'bg-white/5 border-white/20 text-gray-300'
                      : selectedAnswer === index
                      ? 'bg-blue-500/30 border-blue-400 text-white'
                      : 'bg-white/5 border-white/20 text-white hover:bg-white/10 hover:border-white/30'
                  }`}
                >
                  <div className="flex items-center justify-between">
                    <span className="font-medium">
                      {String.fromCharCode(65 + index)}. {option}
                    </span>
                    {showResult && index === question.correctAnswer && (
                      <CheckCircle className="w-5 h-5 text-green-400" />
                    )}
                    {showResult && index === selectedAnswer && index !== question.correctAnswer && (
                      <XCircle className="w-5 h-5 text-red-400" />
                    )}
                  </div>
                </motion.button>
              ))}
            </div>

            {/* Result Display */}
            {showResult && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                className="mb-6"
              >
                <Alert className={`${isCorrect ? 'bg-green-500/20 border-green-400' : 'bg-red-500/20 border-red-400'}`}>
                  <div className="flex items-center gap-2">
                    {isCorrect ? (
                      <CheckCircle className="w-5 h-5 text-green-400" />
                    ) : (
                      <XCircle className="w-5 h-5 text-red-400" />
                    )}
                    <span className={`font-bold ${isCorrect ? 'text-green-100' : 'text-red-100'}`}>
                      {isCorrect ? 'Correct!' : 'Incorrect'}
                    </span>
                  </div>
                  <AlertDescription className={`mt-2 ${isCorrect ? 'text-green-200' : 'text-red-200'}`}>
                    {question.explanation}
                  </AlertDescription>
                </Alert>
              </motion.div>
            )}

            {/* NASA Video Section */}
            {showResult && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.3 }}
                className="mb-6"
              >
                <Card className="bg-white/5 backdrop-blur p-6">
                  <div className="flex items-center gap-2 mb-4">
                    <Video className="w-5 h-5 text-purple-400" />
                    <h3 className="text-xl font-bold text-white">Educational Video</h3>
                  </div>
                  
                  {!showVideo ? (
                    <div className="text-center">
                      <div className="bg-gradient-to-r from-purple-500 to-blue-600 rounded-lg p-8 mb-4">
                        <Play className="w-16 h-16 text-white mx-auto mb-4" />
                        <p className="text-white font-medium mb-4">
                          Watch the NASA educational video to learn more about this historic event!
                        </p>
                        <Button
                          onClick={() => setShowVideo(true)}
                          className="bg-white text-purple-600 hover:bg-gray-100"
                        >
                          <Play className="w-4 h-4 mr-2" />
                          Play Video
                        </Button>
                      </div>
                    </div>
                  ) : (
                    <div className="aspect-video bg-black rounded-lg overflow-hidden">
                      <iframe
                        src={getYouTubeEmbedUrl(question.videoUrl)}
                        title="NASA Educational Video"
                        className="w-full h-full"
                        frameBorder="0"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                      />
                    </div>
                  )}
                </Card>
              </motion.div>
            )}

            {/* NASA Source Link */}
            {showResult && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.4 }}
                className="text-center"
              >
                <a
                  href={question.nasaSource}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 text-blue-400 hover:text-blue-300 underline"
                >
                  <ExternalLink className="w-4 h-4" />
                  Learn more from NASA's official source
                </a>
              </motion.div>
            )}
          </Card>
        </motion.div>

        {/* Back Button (if provided) */}
        {onBack && (
          <div className="text-center">
            <Button
              onClick={onBack}
              className="bg-purple-500 hover:bg-purple-600 text-white"
            >
              <ArrowLeft className="w-4 h-4 mr-2" />
              Back to Game
            </Button>
          </div>
        )}

        {/* Instructions for QR Code Users */}
        {!onBack && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
          >
            <Card className="bg-white/10 backdrop-blur-lg p-6 text-center">
              <h3 className="text-lg font-bold text-white mb-2">
                🎮 Collect 4 Cards to Win!
              </h3>
              <p className="text-gray-300">
                Scan more QR codes on your game cards to answer more questions and learn about space history. 
                You need to collect 4 different cards to complete the ISS History Challenge!
              </p>
            </Card>
          </motion.div>
        )}
      </div>
    </div>
  );
}