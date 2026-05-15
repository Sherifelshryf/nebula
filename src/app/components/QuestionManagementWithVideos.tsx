import { useState } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { Textarea } from './ui/textarea';
import { ArrowLeft, Plus, Edit, Trash2, Save, X, Calendar, HelpCircle, Video } from 'lucide-react';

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

interface QuestionManagementProps {
  onBack: () => void;
  userType: 'admin' | 'user';
}

// Historical ISS and space exploration questions with video URLs
const initialQuestions: Question[] = [
  // 1958 - NASA Formation
  {
    id: '1958-1',
    year: 1958,
    question: 'What significant space agency was established in 1958?',
    options: ['NASA', 'ESA', 'Roscosmos', 'JAXA'],
    correctAnswer: 0,
    explanation: 'NASA (National Aeronautics and Space Administration) was established on July 29, 1958, replacing NACA.',
    nasaSource: 'https://www.nasa.gov/about/whats_nasa.html',
    videoUrl: 'https://www.youtube.com/watch?v=WeA7edXsU40'
  },
  {
    id: '1958-2',
    year: 1958,
    question: 'Which U.S. satellite was launched in January 1958 following Sputnik?',
    options: ['Explorer 1', 'Vanguard 1', 'Pioneer 1', 'Atlas 1'],
    correctAnswer: 0,
    explanation: 'Explorer 1 was launched on January 31, 1958, and discovered the Van Allen radiation belts.',
    nasaSource: 'https://www.nasa.gov/mission_pages/explorer/explorer-overview.html',
    videoUrl: 'https://www.youtube.com/watch?v=U4PIBzai4L0'
  },
  {
    id: '1958-3',
    year: 1958,
    question: 'What did Explorer 1 discover around Earth?',
    options: ['Van Allen radiation belts', 'Ozone layer', 'Moon\'s gravity', 'Solar wind'],
    correctAnswer: 0,
    explanation: 'Explorer 1 discovered the Van Allen radiation belts, zones of charged particles trapped by Earth\'s magnetic field.',
    nasaSource: 'https://www.nasa.gov/mission_pages/explorer/explorer-overview.html',
    videoUrl: 'https://www.youtube.com/watch?v=U4PIBzai4L0'
  },
  {
    id: '1958-4',
    year: 1958,
    question: 'Who was NASA\'s first administrator?',
    options: ['T. Keith Glennan', 'James Webb', 'Wernher von Braun', 'Hugh Dryden'],
    correctAnswer: 0,
    explanation: 'T. Keith Glennan served as NASA\'s first administrator from 1958 to 1961.',
    nasaSource: 'https://www.nasa.gov/about/whats_nasa.html',
    videoUrl: 'https://www.youtube.com/watch?v=WeA7edXsU40'
  },

  // 1962 - John Glenn's orbital flight
  {
    id: '1962-1',
    year: 1962,
    question: 'Who was the first American to orbit Earth?',
    options: ['John Glenn', 'Alan Shepard', 'Gus Grissom', 'Scott Carpenter'],
    correctAnswer: 0,
    explanation: 'John Glenn became the first American to orbit Earth on February 20, 1962, aboard Friendship 7.',
    nasaSource: 'https://www.nasa.gov/mission_pages/mercury/missions/friendship7.html',
    videoUrl: 'https://www.youtube.com/watch?v=U4PIBzai4L0'
  },
  {
    id: '1962-2',
    year: 1962,
    question: 'What was the name of John Glenn\'s spacecraft?',
    options: ['Friendship 7', 'Liberty Bell 7', 'Aurora 7', 'Sigma 7'],
    correctAnswer: 0,
    explanation: 'John Glenn\'s Mercury spacecraft was named Friendship 7.',
    nasaSource: 'https://www.nasa.gov/mission_pages/mercury/missions/friendship7.html',
    videoUrl: 'https://www.youtube.com/watch?v=U4PIBzai4L0'
  },
  {
    id: '1962-3',
    year: 1962,
    question: 'How many times did John Glenn orbit Earth?',
    options: ['3 times', '1 time', '5 times', '7 times'],
    correctAnswer: 0,
    explanation: 'John Glenn completed 3 orbits around Earth during his historic flight.',
    nasaSource: 'https://www.nasa.gov/mission_pages/mercury/missions/friendship7.html',
    videoUrl: 'https://www.youtube.com/watch?v=U4PIBzai4L0'
  },
  {
    id: '1962-4',
    year: 1962,
    question: 'What unusual phenomenon did Glenn observe during his flight?',
    options: ['Fireflies around the spacecraft', 'Northern lights', 'Meteor shower', 'Solar eclipse'],
    correctAnswer: 0,
    explanation: 'Glenn observed what he called "fireflies" - actually ice crystals illuminated by sunlight.',
    nasaSource: 'https://www.nasa.gov/mission_pages/mercury/missions/friendship7.html',
    videoUrl: 'https://www.youtube.com/watch?v=U4PIBzai4L0'
  },

  // 1969 - Apollo 11 Moon Landing
  {
    id: '1969-1',
    year: 1969,
    question: 'Who were the three astronauts on Apollo 11?',
    options: ['Armstrong, Aldrin, Collins', 'Shepard, Mitchell, Roosa', 'Young, Duke, Mattingly', 'Conrad, Bean, Gordon'],
    correctAnswer: 0,
    explanation: 'Neil Armstrong, Buzz Aldrin, and Michael Collins were the crew of Apollo 11.',
    nasaSource: 'https://www.nasa.gov/mission_pages/apollo/apollo11.html',
    videoUrl: 'https://www.youtube.com/watch?v=S9HdPiDnPZg'
  },
  {
    id: '1969-2',
    year: 1969,
    question: 'What were Neil Armstrong\'s first words on the Moon?',
    options: ['That\'s one small step for man, one giant leap for mankind', 'Houston, we have landed', 'The Eagle has landed', 'Beautiful view'],
    correctAnswer: 0,
    explanation: 'Armstrong\'s famous words marked humanity\'s first steps on another celestial body.',
    nasaSource: 'https://www.nasa.gov/mission_pages/apollo/apollo11.html',
    videoUrl: 'https://www.youtube.com/watch?v=S9HdPiDnPZg'
  },
  {
    id: '1969-3',
    year: 1969,
    question: 'What was the name of the lunar module?',
    options: ['Eagle', 'Columbia', 'Challenger', 'Discovery'],
    correctAnswer: 0,
    explanation: 'The lunar module was called Eagle, which landed Armstrong and Aldrin on the Moon.',
    nasaSource: 'https://www.nasa.gov/mission_pages/apollo/apollo11.html',
    videoUrl: 'https://www.youtube.com/watch?v=S9HdPiDnPZg'
  },
  {
    id: '1969-4',
    year: 1969,
    question: 'How long did Armstrong and Aldrin spend on the lunar surface?',
    options: ['21.5 hours', '12 hours', '36 hours', '48 hours'],
    correctAnswer: 0,
    explanation: 'Armstrong and Aldrin spent about 21.5 hours on the lunar surface.',
    nasaSource: 'https://www.nasa.gov/mission_pages/apollo/apollo11.html',
    videoUrl: 'https://www.youtube.com/watch?v=S9HdPiDnPZg'
  },

  // 1970 - Apollo 13
  {
    id: '1970-1',
    year: 1970,
    question: 'What famous phrase is associated with Apollo 13?',
    options: ['Houston, we have a problem', 'The Eagle has landed', 'Go for launch', 'Mission accomplished'],
    correctAnswer: 0,
    explanation: 'Commander Jim Lovell reported "Houston, we\'ve had a problem" after an oxygen tank explosion.',
    nasaSource: 'https://www.nasa.gov/mission_pages/apollo/missions/apollo13.html',
    videoUrl: 'https://www.youtube.com/watch?v=ry55--J4_VQ'
  },
  {
    id: '1970-2',
    year: 1970,
    question: 'What caused Apollo 13\'s mission to be aborted?',
    options: ['Oxygen tank explosion', 'Engine failure', 'Computer malfunction', 'Crew illness'],
    correctAnswer: 0,
    explanation: 'An oxygen tank explosion in the service module forced the mission to be aborted.',
    nasaSource: 'https://www.nasa.gov/mission_pages/apollo/missions/apollo13.html',
    videoUrl: 'https://www.youtube.com/watch?v=ry55--J4_VQ'
  },
  {
    id: '1970-3',
    year: 1970,
    question: 'Which spacecraft section served as a lifeboat for the crew?',
    options: ['Lunar Module', 'Command Module', 'Service Module', 'Launch Module'],
    correctAnswer: 0,
    explanation: 'The Lunar Module Aquarius served as a lifeboat to bring the crew home safely.',
    nasaSource: 'https://www.nasa.gov/mission_pages/apollo/missions/apollo13.html',
    videoUrl: 'https://www.youtube.com/watch?v=ry55--J4_VQ'
  },
  {
    id: '1970-4',
    year: 1970,
    question: 'How did the crew solve the CO2 buildup problem?',
    options: ['Built air filter with available materials', 'Used backup oxygen', 'Reduced breathing rate', 'Opened windows'],
    correctAnswer: 0,
    explanation: 'The crew built makeshift CO2 filters using materials available on the spacecraft.',
    nasaSource: 'https://www.nasa.gov/mission_pages/apollo/missions/apollo13.html',
    videoUrl: 'https://www.youtube.com/watch?v=ry55--J4_VQ'
  },

  // 2020 - Commercial Crew Program Success
  {
    id: '2020-1',
    year: 2020,
    question: 'What historic achievement occurred in 2020?',
    options: ['First commercial crew mission to ISS', 'Mars rover landing', 'Moon base establishment', 'Space tourism beginning'],
    correctAnswer: 0,
    explanation: 'SpaceX Crew Dragon successfully carried astronauts to the ISS, ending U.S. reliance on Russian spacecraft.',
    nasaSource: 'https://www.nasa.gov/launchblog/2020/05/30/nasa-astronauts-launch-from-america-in-historic-test-flight-of-spacex-crew-dragon/',
    videoUrl: 'https://www.youtube.com/watch?v=xY96v0OIcK4'
  },
  {
    id: '2020-2',
    year: 2020,
    question: 'Which company achieved the first commercial crew flight?',
    options: ['SpaceX', 'Boeing', 'Blue Origin', 'Virgin Galactic'],
    correctAnswer: 0,
    explanation: 'SpaceX\'s Crew Dragon carried Doug Hurley and Bob Behnken to the ISS.',
    nasaSource: 'https://www.nasa.gov/launchblog/2020/05/30/nasa-astronauts-launch-from-america-in-historic-test-flight-of-spacex-crew-dragon/',
    videoUrl: 'https://www.youtube.com/watch?v=xY96v0OIcK4'
  },
  {
    id: '2020-3',
    year: 2020,
    question: 'Who were the astronauts on the first commercial crew mission?',
    options: ['Doug Hurley and Bob Behnken', 'Chris Cassidy and Ivan Vagner', 'Jessica Meir and Christina Koch', 'Shannon Walker and Victor Glover'],
    correctAnswer: 0,
    explanation: 'Doug Hurley and Bob Behnken flew on the Demo-2 mission.',
    nasaSource: 'https://www.nasa.gov/launchblog/2020/05/30/nasa-astronauts-launch-from-america-in-historic-test-flight-of-spacex-crew-dragon/',
    videoUrl: 'https://www.youtube.com/watch?v=xY96v0OIcK4'
  },
  {
    id: '2020-4',
    year: 2020,
    question: 'What was significant about launching from U.S. soil again?',
    options: ['First since 2011 shuttle retirement', 'Cheaper than Russian flights', 'Faster travel time', 'Better safety record'],
    correctAnswer: 0,
    explanation: 'It was the first time astronauts launched from U.S. soil since the final shuttle mission in 2011.',
    nasaSource: 'https://www.nasa.gov/launchblog/2020/05/30/nasa-astronauts-launch-from-america-in-historic-test-flight-of-spacex-crew-dragon/',
    videoUrl: 'https://www.youtube.com/watch?v=xY96v0OIcK4'
  }
];

export function QuestionManagement({ onBack, userType }: QuestionManagementProps) {
  const [questions, setQuestions] = useState<Question[]>(initialQuestions);
  const [selectedYear, setSelectedYear] = useState<number | null>(null);
  const [editingQuestion, setEditingQuestion] = useState<Question | null>(null);
  const [showForm, setShowForm] = useState(false);

  const years = [1958, 1962, 1969, 1970, 1975, 1981, 1986, 1990, 1996, 2003, 2011, 2015, 2020, 2021, 2022];
  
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
        <Button
          onClick={onBack}
          className="mb-6 bg-blue-500 hover:bg-blue-600 text-white"
        >
          <ArrowLeft className="w-4 h-4 mr-2" />
          Back to Home
        </Button>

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