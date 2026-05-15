import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ArrowLeft, Play, HelpCircle, Calendar } from 'lucide-react';

interface Question {
  id: string;
  year: number;
  question: string;
  options: string[];
  correctAnswer: number;
  explanation: string;
  nasaSource: string;
  videoUrl: string;
}

interface YearQuestionSelectorProps {
  year: number;
  questions: Question[];
  onBack: () => void;
  onSelectQuestion: (questionId: string) => void;
}

export function YearQuestionSelector({ year, questions, onBack, onSelectQuestion }: YearQuestionSelectorProps) {
  const [selectedQuestion, setSelectedQuestion] = useState<string | null>(null);

  const yearQuestions = questions.filter(q => q.year === year);

  if (yearQuestions.length === 0) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4 flex items-center justify-center">
        <Card className="bg-white/10 backdrop-blur-lg p-8 text-center max-w-md">
          <h2 className="text-2xl font-bold text-white mb-4">No Questions Found</h2>
          <p className="text-gray-300 mb-6">
            No questions are available for the year {year}. Please check with your game administrator.
          </p>
          <Button onClick={onBack} className="bg-blue-500 hover:bg-blue-600 text-white">
            <ArrowLeft className="w-4 h-4 mr-2" />
            Go Back
          </Button>
        </Card>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button
            onClick={onBack}
            className="bg-blue-500 hover:bg-blue-600 text-white"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back
          </Button>
          <div className="text-center">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Calendar className="w-6 h-6 text-purple-400" />
              <h1 className="text-3xl font-bold text-white">{year}</h1>
            </div>
            <Badge className="bg-purple-500 text-white">
              Choose Your Question
            </Badge>
          </div>
          <div className="w-20"></div> {/* Spacer for centering */}
        </div>

        {/* Instructions */}
        <Card className="bg-white/10 backdrop-blur-lg mb-8 p-6">
          <div className="text-center">
            <HelpCircle className="w-8 h-8 text-purple-400 mx-auto mb-4" />
            <h2 className="text-xl font-bold text-white mb-2">Select a Question</h2>
            <p className="text-gray-300">
              Choose one of the {yearQuestions.length} questions below about space history in {year}. 
              Each question includes an educational NASA video to watch before answering.
              If you don't like a question, you can come back and try a different one!
            </p>
          </div>
        </Card>

        {/* Question Selection Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {yearQuestions.map((question, index) => (
            <motion.div
              key={question.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              className={`bg-white/10 backdrop-blur-lg rounded-lg p-6 cursor-pointer transition-all hover:bg-white/20 ${
                selectedQuestion === question.id ? 'ring-2 ring-purple-400 bg-white/20' : ''
              }`}
              onClick={() => setSelectedQuestion(question.id)}
            >
              <div className="flex items-start justify-between mb-4">
                <Badge className="bg-blue-500 text-white">
                  Question {index + 1}
                </Badge>
                <div className="flex items-center gap-2 text-purple-400">
                  <Play className="w-4 h-4" />
                  <span className="text-sm">Video Included</span>
                </div>
              </div>

              <h3 className="text-lg font-semibold text-white mb-3 leading-tight">
                {question.question}
              </h3>

              <div className="text-sm text-gray-300 mb-4">
                <strong>Topics covered:</strong>
                <div className="flex flex-wrap gap-1 mt-1">
                  {question.options.slice(0, 2).map((option, i) => (
                    <span key={i} className="bg-white/10 px-2 py-1 rounded text-xs">
                      {option.length > 20 ? option.substring(0, 20) + '...' : option}
                    </span>
                  ))}
                  {question.options.length > 2 && (
                    <span className="bg-white/10 px-2 py-1 rounded text-xs">
                      +{question.options.length - 2} more
                    </span>
                  )}
                </div>
              </div>

              <Button
                onClick={(e) => {
                  e.stopPropagation();
                  onSelectQuestion(question.id);
                }}
                className={`w-full ${
                  selectedQuestion === question.id 
                    ? 'bg-purple-500 hover:bg-purple-600' 
                    : 'bg-blue-500 hover:bg-blue-600'
                } text-white`}
              >
                <Play className="w-4 h-4 mr-2" />
                {selectedQuestion === question.id ? 'Start This Question' : 'Select Question'}
              </Button>
            </motion.div>
          ))}
        </div>

        {/* Bottom Info */}
        <Card className="bg-white/10 backdrop-blur-lg mt-8 p-6">
          <div className="text-center text-gray-300">
            <p>
              <strong>Game Rules:</strong> Answer questions correctly to collect cards. 
              You need to collect 4 cards from different years to win the game!
            </p>
          </div>
        </Card>
      </div>
    </div>
  );
}