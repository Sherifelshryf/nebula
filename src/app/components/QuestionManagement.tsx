import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { ArrowLeft, Plus, Edit, Trash2, Save, X, Calendar, HelpCircle, Video, QrCode } from 'lucide-react';
import { questions as initialQuestions, Question, getAvailableYears } from '../data/questions';

interface QuestionManagementProps {
  onBack: () => void;
  onNavigateToQRGenerator: () => void;
  userType: 'admin' | 'user';
}


export function QuestionManagement({ onBack, onNavigateToQRGenerator, userType }: QuestionManagementProps) {
  const [questions, setQuestions] = useState<Question[]>(initialQuestions);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [showForm, setShowForm] = useState(false);

  const years = getAvailableYears();
  
  const filteredQuestions = selectedYear 
    ? questions.filter(q => q.year === selectedYear)
    : questions;

  const handleSaveQuestion = (questionData: Question) => {
    if (questionData.id) {
      // Update existing question
      setQuestions(prev => prev.map(q => q.id === questionData.id ? questionData : q));
    } else {
      // Create new question
      const newQuestion = { ...questionData, id: `${questionData.year}-${Date.now()}` };
      setQuestions(prev => [...prev, newQuestion]);
    }
    setShowForm(false);
    setEditingQuestion(null);
  };

  const handleDeleteQuestion = (id: string) => {
    setQuestions(prev => prev.filter(q => q.id !== id));
  };

  const getYearQuestionCount = (year: number) => {
    return questions.filter(q => q.year === year).length;
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-6xl mx-auto">
        <div className="flex justify-between items-center mb-6">
          <Button
            onClick={onBack}
            className="bg-blue-500 hover:bg-blue-600 text-white"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Home
          </Button>
          
          {userType === 'admin' && (
            <Button
              onClick={onNavigateToQRGenerator}
              className="bg-purple-500 hover:bg-purple-600 text-white"
            >
              <QrCode className="w-4 h-4 mr-2" />
              Generate QR Codes
            </Button>
          )}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/10 backdrop-blur-lg rounded-lg p-6 mb-6"
        >
          <h1 className="text-4xl font-bold text-white mb-4">Question Management</h1>
          <p className="text-gray-300">
            {userType === 'admin' 
              ? 'Manage questions for each year. Each year should have exactly 4 questions with educational videos.'
              : 'View questions for each year. Videos will be shown when QR codes are scanned.'
            }
          </p>
        </motion.div>

        {!showForm ? (
          <>
            {/* Year Selector */}
            <div className="mb-6">
              <h2 className="text-2xl font-bold text-white mb-4">Select Year</h2>
              <div className="grid grid-cols-3 md:grid-cols-5 gap-3">
                <Button
                  onClick={() => setSelectedYear(null)}
                  className={`p-4 ${!selectedYear ? 'bg-blue-500' : 'bg-white/10'} hover:bg-blue-600 text-white`}
                >
                  All Years
                </Button>
                {years.map(year => (
                  <Button
                    key={year}
                    onClick={() => setSelectedYear(year)}
                    className={`p-4 ${selectedYear === year ? 'bg-blue-500' : 'bg-white/10'} hover:bg-blue-600 text-white relative`}
                  >
                    {year}
                    <Badge 
                      className={`absolute -top-2 -right-2 ${getYearQuestionCount(year) === 4 ? 'bg-green-500' : 'bg-orange-500'}`}
                    >
                      {getYearQuestionCount(year)}
                    </Badge>
                  </Button>
                ))}
              </div>
            </div>

            {/* Add New Question Button */}
            {userType === 'admin' && (
              <div className="mb-6">
                <Button
                  onClick={() => {
                    setEditingQuestion(null);
                    setShowForm(true);
                  }}
                  className="bg-green-500 hover:bg-green-600 text-white"
                >
                  <Plus className="w-4 h-4 mr-2" />
                  Add New Question
                </Button>
              </div>
            )}

            {/* Questions List */}
            <div className="grid gap-4">
              {filteredQuestions.map((question) => (
                <motion.div
                  key={question.id}
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="bg-white/10 backdrop-blur-lg rounded-lg p-6"
                >
                  <div className="flex justify-between items-start mb-4">
                    <div className="flex items-center gap-3">
                      <Badge className="bg-blue-500 text-white">
                        <Calendar className="w-3 h-3 mr-1" />
                        {question.year}
                      </Badge>
                      {question.videoUrl && (
                        <Badge className="bg-purple-500 text-white">
                          <Video className="w-3 h-3 mr-1" />
                          Video
                        </Badge>
                      )}
                    </div>
                    {userType === 'admin' && (
                      <div className="flex gap-2">
                        <Button
                          onClick={() => {
                            setEditingQuestion(question);
                            setShowForm(true);
                          }}
                          className="bg-blue-500 hover:bg-blue-600 text-white p-2"
                        >
                          <Edit className="w-4 h-4" />
                        </Button>
                        <Button
                          onClick={() => handleDeleteQuestion(question.id)}
                          className="bg-red-500 hover:bg-red-600 text-white p-2"
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    )}
                  </div>
                  
                  <h3 className="text-xl font-semibold text-white mb-3">{question.question}</h3>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-2 mb-4">
                    {question.options.map((option, index) => (
                      <div 
                        key={index}
                        className={`p-3 rounded-lg ${index === question.correctAnswer ? 'bg-green-500/20 border border-green-400' : 'bg-white/5'}`}
                      >
                        <span className="text-white font-medium">{String.fromCharCode(65 + index)}. {option}</span>
                      </div>
                    ))}
                  </div>
                  
                  <div className="text-gray-300 mb-3">
                    <strong>Explanation:</strong> {question.explanation}
                  </div>
                  
                  {question.videoUrl && (
                    <div className="text-gray-300 mb-2">
                      <strong>Video URL:</strong> 
                      <a 
                        href={question.videoUrl} 
                        target="_blank" 
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:underline ml-2"
                      >
                        {question.videoUrl}
                      </a>
                    </div>
                  )}
                  
                  <div className="text-gray-400 text-sm">
                    <strong>NASA Source:</strong> 
                    <a 
                      href={question.nasaSource} 
                      target="_blank" 
                      rel="noopener noreferrer"
                      className="text-blue-400 hover:underline ml-2"
                    >
                      {question.nasaSource}
                    </a>
                  </div>
                </motion.div>
              ))}
            </div>
          </>
        ) : (
          <QuestionForm
            question={editingQuestion}
            selectedYear={selectedYear}
            onSave={handleSaveQuestion}
            onCancel={() => {
              setShowForm(false);
              setEditingQuestion(null);
            }}
          />
        )}
      </div>
    </div>
  );
}

interface QuestionFormProps {
  question: Question | null;
  selectedYear: number | null;
  onSave: (question: Question) => void;
  onCancel: () => void;
}

function QuestionForm({ question, selectedYear, onSave, onCancel }: QuestionFormProps) {
  const [formData, setFormData] = useState<Partial<Question>>({
    year: question?.year || selectedYear || 2024,
    question: question?.question || '',
    options: question?.options || ['', '', '', ''],
    correctAnswer: question?.correctAnswer || 0,
    explanation: question?.explanation || '',
    nasaSource: question?.nasaSource || '',
    videoUrl: question?.videoUrl || ''
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (formData.question && formData.options?.every(opt => opt.trim()) && formData.explanation) {
      onSave({
        id: question?.id || '',
        year: formData.year!,
        question: formData.question,
        options: formData.options,
        correctAnswer: formData.correctAnswer!,
        explanation: formData.explanation,
        nasaSource: formData.nasaSource!,
        videoUrl: formData.videoUrl!
      });
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-white/10 backdrop-blur-lg rounded-lg p-6"
    >
      <h2 className="text-2xl font-bold text-white mb-6">
        {question ? 'Edit Question' : 'Add New Question'}
      </h2>
      
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-white font-medium mb-2">Year</label>
          <Input
            type="number"
            value={formData.year}
            onChange={(e) => setFormData(prev => ({ ...prev, year: parseInt(e.target.value) }))}
            className="bg-white/10 border-white/20 text-white"
            required
          />
        </div>

        <div>
          <label className="block text-white font-medium mb-2">Question</label>
          <Textarea
            value={formData.question}
            onChange={(e) => setFormData(prev => ({ ...prev, question: e.target.value }))}
            className="bg-white/10 border-white/20 text-white"
            rows={3}
            required
          />
        </div>

        <div>
          <label className="block text-white font-medium mb-2">Answer Options</label>
          {formData.options?.map((option, index) => (
            <div key={index} className="flex gap-2 mb-2">
              <div className="flex items-center">
                <input
                  type="radio"
                  name="correctAnswer"
                  checked={formData.correctAnswer === index}
                  onChange={() => setFormData(prev => ({ ...prev, correctAnswer: index }))}
                  className="mr-2"
                />
                <span className="text-white text-sm">{String.fromCharCode(65 + index)}.</span>
              </div>
              <Input
                value={option}
                onChange={(e) => {
                  const newOptions = [...(formData.options || [])];
                  newOptions[index] = e.target.value;
                  setFormData(prev => ({ ...prev, options: newOptions }));
                }}
                className="bg-white/10 border-white/20 text-white flex-1"
                placeholder={`Option ${String.fromCharCode(65 + index)}`}
                required
              />
            </div>
          ))}
        </div>

        <div>
          <label className="block text-white font-medium mb-2">Explanation</label>
          <Textarea
            value={formData.explanation}
            onChange={(e) => setFormData(prev => ({ ...prev, explanation: e.target.value }))}
            className="bg-white/10 border-white/20 text-white"
            rows={3}
            required
          />
        </div>

        <div>
          <label className="block text-white font-medium mb-2">NASA Source URL</label>
          <Input
            type="url"
            value={formData.nasaSource}
            onChange={(e) => setFormData(prev => ({ ...prev, nasaSource: e.target.value }))}
            className="bg-white/10 border-white/20 text-white"
            placeholder="https://www.nasa.gov/..."
          />
        </div>

        <div>
          <label className="block text-white font-medium mb-2">Video URL</label>
          <Input
            type="url"
            value={formData.videoUrl}
            onChange={(e) => setFormData(prev => ({ ...prev, videoUrl: e.target.value }))}
            className="bg-white/10 border-white/20 text-white"
            placeholder="https://www.youtube.com/watch?v=... or NASA video URL"
          />
          <p className="text-gray-400 text-sm mt-1">
            NASA educational video that players will watch before answering the question
          </p>
        </div>

        <div className="flex gap-4">
          <Button
            type="submit"
            className="bg-green-500 hover:bg-green-600 text-white flex-1"
          >
            <Save className="w-4 h-4 mr-2" />
            Save Question
          </Button>
          <Button
            type="button"
            onClick={onCancel}
            className="bg-gray-500 hover:bg-gray-600 text-white flex-1"
          >
            Cancel
          </Button>
        </div>
      </form>
    </motion.div>
  );
}