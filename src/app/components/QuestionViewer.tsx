import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card } from './ui/card';
import { Play, Pause, Volume2, VolumeX, CheckCircle, XCircle, Video, ArrowLeft } from 'lucide-react';
import { getQuestionById, Question } from '../data/questions';

interface QuestionViewerProps {
  questionId: string;
  onBack: () => void;
  onComplete: (correct: boolean) => void;
}



export function QuestionViewer({ questionId, onBack, onComplete }: QuestionViewerProps) {
  const [currentStep, setCurrentStep] = useState<'video' | 'question' | 'result'>('video');
  const [selectedAnswer, setSelectedAnswer] = useState<number | null>(null);
  const [showResult, setShowResult] = useState(false);
  const [videoWatched, setVideoWatched] = useState(false);

  // Find the question by ID
  const question = getQuestionById(questionId);

  if (!question) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 flex items-center justify-center">
        <Card className="bg-white/10 backdrop-blur-lg p-8 text-center">
          <h2 className="text-2xl font-bold text-white mb-4">Question Not Found</h2>
          <p className="text-gray-300 mb-6">The QR code you scanned contains an invalid question ID.</p>
          <Button onClick={onBack} className="bg-blue-500 hover:bg-blue-600 text-white">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>
        </Card>
      </div>
    );
  }

  const handleVideoComplete = () => {
    setVideoWatched(true);
    setCurrentStep('question');
  };

  const handleAnswerSubmit = () => {
    if (selectedAnswer === null) return;
    
    const isCorrect = selectedAnswer === question.correctAnswer;
    setShowResult(true);
    setCurrentStep('result');
    
    // Call completion callback after a delay
    setTimeout(() => {
      onComplete(isCorrect);
    }, 3000);
  };

  const getYouTubeEmbedUrl = (url: string) => {
    const videoId = url.split('v=')[1]?.split('&')[0];
    return `https://www.youtube.com/embed/${videoId}?autoplay=1&rel=0`;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <Button
            onClick={onBack}
            className="bg-blue-500 hover:bg-blue-600 text-white"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <Badge className="bg-blue-500 text-white">
            Year {question.year}
          </Badge>
        </div>

        {/* Video Step */}
        {currentStep === 'video' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/10 backdrop-blur-lg rounded-lg p-6"
          >
            <div className="text-center mb-6">
              <div className="flex items-center justify-center gap-2 mb-4">
                <Video className="w-6 h-6 text-purple-400" />
                <h2 className="text-2xl font-bold text-white">Educational Video</h2>
              </div>
              <p className="text-gray-300">
                Watch this NASA video to learn about the topic before answering the question
              </p>
            </div>

            <div className="aspect-video bg-black rounded-lg mb-6 overflow-hidden">
              <iframe
                src={getYouTubeEmbedUrl(question.videoUrl)}
                title="NASA Educational Video"
                className="w-full h-full"
                allowFullScreen
                onLoad={() => {
                  // Auto-advance after video would typically finish (simulate)
                  setTimeout(() => {
                    setVideoWatched(true);
                  }, 3000);
                }}
              />
            </div>

            <div className="text-center">
              <Button
                onClick={handleVideoComplete}
                disabled={!videoWatched}
                className={`${videoWatched ? 'bg-green-500 hover:bg-green-600' : 'bg-gray-500'} text-white px-8 py-3`}
              >
                {videoWatched ? 'Continue to Question' : 'Watch Video to Continue'}
              </Button>
            </div>
          </motion.div>
        )}

        {/* Question Step */}
        {currentStep === 'question' && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="bg-white/10 backdrop-blur-lg rounded-lg p-6"
          >
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white mb-4">{question.question}</h2>
              <p className="text-gray-300">
                Select the correct answer based on what you learned from the video
              </p>
            </div>

            <div className="space-y-3 mb-6">
              {question.options.map((option, index) => (
                <motion.button
                  key={index}
                  whileHover={{ scale: 1.02 }}
                  whileTap={{ scale: 0.98 }}
                  onClick={() => setSelectedAnswer(index)}
                  className={`w-full p-4 rounded-lg text-left transition-all ${
                    selectedAnswer === index
                      ? 'bg-blue-500 text-white border-2 border-blue-400'
                      : 'bg-white/5 text-white border-2 border-transparent hover:bg-white/10'
                  }`}
                >
                  <span className="font-medium mr-3">{String.fromCharCode(65 + index)}.</span>
                  {option}
                </motion.button>
              ))}
            </div>

            <div className="text-center">
              <Button
                onClick={handleAnswerSubmit}
                disabled={selectedAnswer === null}
                className={`${selectedAnswer !== null ? 'bg-green-500 hover:bg-green-600' : 'bg-gray-500'} text-white px-8 py-3`}
              >
                Submit Answer
              </Button>
            </div>
          </motion.div>
        )}

        {/* Result Step */}
        {currentStep === 'result' && (
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="bg-white/10 backdrop-blur-lg rounded-lg p-6"
          >
            <div className="text-center mb-6">
              {selectedAnswer === question.correctAnswer ? (
                <div className="text-green-400">
                  <CheckCircle className="w-16 h-16 mx-auto mb-4" />
                  <h2 className="text-3xl font-bold text-white mb-2">Correct!</h2>
                  <p className="text-green-300">Great job! You answered correctly.</p>
                </div>
              ) : (
                <div className="text-red-400">
                  <XCircle className="w-16 h-16 mx-auto mb-4" />
                  <h2 className="text-3xl font-bold text-white mb-2">Incorrect</h2>
                  <p className="text-red-300">The correct answer was: {String.fromCharCode(65 + question.correctAnswer)}. {question.options[question.correctAnswer]}</p>
                </div>
              )}
            </div>

            <div className="bg-white/5 rounded-lg p-4 mb-6">
              <h3 className="text-xl font-semibold text-white mb-2">Explanation</h3>
              <p className="text-gray-300 mb-4">{question.explanation}</p>
              <div className="text-sm text-gray-400">
                <strong>Learn more:</strong>{' '}
                <a
                  href={question.nasaSource}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:underline"
                >
                  NASA Official Source
                </a>
              </div>
            </div>

            <div className="text-center">
              <p className="text-gray-300 mb-4">
                Returning to game in a few seconds...
              </p>
              <Button
                onClick={() => onComplete(selectedAnswer === question.correctAnswer)}
                className="bg-blue-500 hover:bg-blue-600 text-white"
              >
                Continue
              </Button>
            </div>
          </motion.div>
        )}
      </div>
    </div>
  );
}