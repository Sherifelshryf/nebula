import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Input } from './ui/input';
import { ArrowLeft, Download, QrCode, Copy, CheckCircle, Calendar } from 'lucide-react';
import { getAvailableYears, getQuestionsByYear, questions } from '../data/questions';

interface QRCodeGeneratorProps {
  onBack: () => void;
}

// Get available years and their questions
const availableYears = getAvailableYears();

export function QRCodeGenerator({ onBack }: QRCodeGeneratorProps) {
  const [baseUrl, setBaseUrl] = useState('');
  const [copiedId, setCopiedId] = useState<string | null>(null);

  useEffect(() => {
    // Get the current website URL
    setBaseUrl(window.location.origin);
  }, []);

  const generateQRCodeURL = (questionId: string) => {
    return `${baseUrl}?qr=${questionId}`;
  };

  const generateQRCodeDataURL = (questionId: string) => {
    const url = generateQRCodeURL(questionId);
    // Using QR Server API for generating QR codes
    return `https://api.qrserver.com/v1/create-qr-code/?size=300x300&data=${encodeURIComponent(url)}`;
  };

  const copyToClipboard = (questionId: string) => {
    const url = generateQRCodeURL(questionId);
    navigator.clipboard.writeText(url).then(() => {
      setCopiedId(questionId);
      setTimeout(() => setCopiedId(null), 2000);
    });
  };

  const downloadQRCode = (questionId: string) => {
    const qrUrl = generateQRCodeDataURL(questionId);
    const link = document.createElement('a');
    link.href = qrUrl;
    link.download = `QR_Code_${questionId}.png`;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-8">
          <Button
            onClick={onBack}
            className="bg-blue-500 hover:bg-blue-600 text-white"
          >
            <ArrowLeft className="w-4 h-4 mr-2" />
            Back to Management
          </Button>
          <div className="text-center">
            <h1 className="text-3xl font-bold text-white mb-2">QR Code Generator</h1>
            <p className="text-gray-300">Generate QR codes for physical game cards</p>
          </div>
          <div className="w-32"></div> {/* Spacer for centering */}
        </div>

        {/* Instructions */}
        <Card className="bg-white/10 backdrop-blur-lg mb-8 p-6">
          <div className="flex items-start gap-4">
            <QrCode className="w-8 h-8 text-purple-400 mt-1" />
            <div>
              <h2 className="text-xl font-bold text-white mb-2">How to Use QR Codes</h2>
              <div className="text-gray-300 space-y-2">
                <p>1. <strong>Generate QR codes</strong> for each individual question using the buttons below</p>
                <p>2. <strong>Print the QR codes</strong> on the back of your physical game cards</p>
                <p>3. <strong>Players scan</strong> QR codes to open dedicated question pages</p>
                <p>4. <strong>Each QR code</strong> opens a unique page with one question and NASA video</p>
                <p>5. <strong>Pages are ONLY accessible</strong> by scanning - not through normal navigation</p>
                <p>6. <strong>Each year has 4 different QR codes</strong> - one for each question</p>
              </div>
            </div>
          </div>
        </Card>

        {/* Current Base URL */}
        <Card className="bg-white/10 backdrop-blur-lg mb-8 p-4">
          <div className="flex items-center gap-4">
            <label className="text-white font-medium">Website URL:</label>
            <Input
              value={baseUrl}
              onChange={(e) => setBaseUrl(e.target.value)}
              className="bg-white/10 border-white/20 text-white"
              placeholder="https://your-website.com"
            />
          </div>
        </Card>

        {/* QR Code Grid - Organized by Year */}
        <div className="space-y-8">
          {availableYears.map((year, yearIndex) => {
            const yearQuestions = getQuestionsByYear(year);
            return (
              <motion.div
                key={year}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: yearIndex * 0.1 }}
                className="bg-white/10 backdrop-blur-lg rounded-lg p-6"
              >
                {/* Year Header */}
                <div className="text-center mb-6">
                  <div className="flex items-center justify-center gap-2 mb-2">
                    <Calendar className="w-6 h-6 text-purple-400" />
                    <Badge className="bg-blue-500 text-white text-lg">
                      Year {year}
                    </Badge>
                  </div>
                  <h2 className="text-2xl font-bold text-white mb-2">
                    Space History - {year}
                  </h2>
                  <p className="text-gray-300">
                    {yearQuestions.length} questions available for this year
                  </p>
                </div>

                {/* Questions Grid */}
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
                  {yearQuestions.map((question, questionIndex) => (
                    <motion.div
                      key={question.id}
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      transition={{ delay: (yearIndex * 0.1) + (questionIndex * 0.05) }}
                      className="bg-white/5 backdrop-blur rounded-lg p-4"
                    >
                      <div className="text-center mb-3">
                        <Badge className="bg-purple-500 text-white mb-2">
                          Question {questionIndex + 1}
                        </Badge>
                        <h4 className="text-sm font-medium text-white mb-2">
                          {question.question.substring(0, 60)}...
                        </h4>
                      </div>

                      {/* QR Code Image */}
                      <div className="bg-white p-2 rounded-lg mb-3">
                        <img
                          src={generateQRCodeDataURL(question.id)}
                          alt={`QR Code for ${question.id}`}
                          className="w-full h-auto"
                        />
                      </div>

                      {/* Action Buttons */}
                      <div className="space-y-2">
                        <Button
                          onClick={() => downloadQRCode(question.id)}
                          className="w-full bg-green-500 hover:bg-green-600 text-white text-xs py-2"
                        >
                          <Download className="w-3 h-3 mr-1" />
                          Download
                        </Button>
                        
                        <Button
                          onClick={() => copyToClipboard(question.id)}
                          className="w-full bg-purple-500 hover:bg-purple-600 text-white text-xs py-2"
                        >
                          {copiedId === question.id ? (
                            <>
                              <CheckCircle className="w-3 h-3 mr-1" />
                              Copied!
                            </>
                          ) : (
                            <>
                              <Copy className="w-3 h-3 mr-1" />
                              Copy URL
                            </>
                          )}
                        </Button>
                      </div>

                      {/* Preview URL */}
                      <div className="mt-2 p-1 bg-white/5 rounded text-xs text-gray-400 break-all">
                        <div className="mb-1 text-purple-300">QR Code URL:</div>
                        {generateQRCodeURL(question.id)}
                      </div>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            );
          })}
        </div>

        {/* Print Instructions */}
        <Card className="bg-white/10 backdrop-blur-lg mt-8 p-6">
          <h2 className="text-xl font-bold text-white mb-4">Printing Instructions</h2>
          <div className="grid md:grid-cols-2 gap-6 text-gray-300">
            <div>
              <h3 className="font-semibold text-white mb-2">Card Setup:</h3>
              <ul className="space-y-1 text-sm">
                <li>• Print each QR code on individual cards</li>
                <li>• Each card should have one QR code on the back</li>
                <li>• Ensure QR codes are clearly scannable</li>
                <li>• Test each QR code before the event</li>
                <li>• Consider laminating cards for durability</li>
              </ul>
            </div>
            <div>
              <h3 className="font-semibold text-white mb-2">Game Setup:</h3>
              <ul className="space-y-1 text-sm">
                <li>• Each QR code opens a dedicated question page directly</li>
                <li>• Pages are only accessible via QR scanning (no navigation)</li>
                <li>• Each question includes an educational NASA video</li>
                <li>• Players need to collect 4 cards to win the game</li>
                <li>• Distribute cards from different years/topics</li>
                <li>• Works on any smartphone with camera</li>
                <li>• Each scan = 1 dedicated page + question + video + explanation</li>
              </ul>
            </div>
          </div>
        </Card>
      </div>
    </div>
  );
}