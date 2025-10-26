import { useLocation, useNavigate, useParams } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Trophy, Home, Clock, CheckCircle, XCircle, Lightbulb } from 'lucide-react';
import { useState } from 'react';

export default function ResultPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { quizId } = useParams();
  const { results, timeElapsed } = location.state || {};
  const [showExplanations, setShowExplanations] = useState(true);

  if (!results) {
    navigate('/');
    return null;
  }

  const { score, totalQuestions, percentage, results: questionResults } = results;

  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  const getScoreColor = () => {
    if (percentage >= 80) return 'text-green-600';
    if (percentage >= 60) return 'text-yellow-600';
    return 'text-red-600';
  };

  const getScoreMessage = () => {
    if (percentage >= 90) return 'Outstanding! 🌟';
    if (percentage >= 80) return 'Excellent Work! 🎉';
    if (percentage >= 70) return 'Great Job! 👏';
    if (percentage >= 60) return 'Good Effort! 👍';
    return 'Keep Practicing! 💪';
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-600 via-blue-600 to-cyan-500 py-8 px-4">
      <div className="max-w-5xl mx-auto">
        {/* Score Card */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          animate={{ opacity: 1, scale: 1 }}
          className="bg-white rounded-2xl shadow-2xl p-8 mb-8 text-center"
        >
          <motion.div
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ delay: 0.2, type: 'spring' }}
            className="inline-block mb-4"
          >
            <Trophy className="w-24 h-24 text-yellow-500" />
          </motion.div>

          <h1 className="text-4xl font-bold text-gray-800 mb-2">
            {getScoreMessage()}
          </h1>

          <div className={`text-7xl font-bold ${getScoreColor()} mb-4`}>
            {percentage}%
          </div>

          <p className="text-2xl text-gray-600 mb-6">
            You scored {score} out of {totalQuestions}
          </p>

          <div className="flex justify-center gap-8 mb-6">
            <div className="text-center">
              <div className="text-3xl font-bold text-green-600">{score}</div>
              <div className="text-gray-600">Correct</div>
            </div>
            <div className="text-center">
              <div className="text-3xl font-bold text-red-600">{totalQuestions - score}</div>
              <div className="text-gray-600">Incorrect</div>
            </div>
            <div className="text-center">
              <div className="flex items-center gap-2 text-2xl font-bold text-blue-600">
                <Clock className="w-6 h-6" />
                {formatTime(timeElapsed)}
              </div>
              <div className="text-gray-600">Time Taken</div>
            </div>
          </div>

          <div className="flex gap-4 justify-center">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => navigate('/')}
              className="flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-purple-600 to-blue-600 text-white rounded-xl font-semibold shadow-lg"
            >
              <Home className="w-5 h-5" />
              New Quiz
            </motion.button>
          </div>
        </motion.div>

        {/* Toggle Explanations */}
        <div className="mb-4">
          <button
            onClick={() => setShowExplanations(!showExplanations)}
            className="w-full bg-white/20 backdrop-blur-sm text-white px-6 py-3 rounded-xl font-semibold hover:bg-white/30 transition"
          >
            {showExplanations ? 'Hide' : 'Show'} Explanations
          </button>
        </div>

        {/* Question Review */}
        {showExplanations && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="space-y-6"
          >
            {questionResults.map((result, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: index * 0.1 }}
                className="bg-white rounded-2xl shadow-xl p-6"
              >
                <div className="flex items-start gap-3 mb-4">
                  {result.isCorrect ? (
                    <CheckCircle className="w-6 h-6 text-green-600 flex-shrink-0 mt-1" />
                  ) : (
                    <XCircle className="w-6 h-6 text-red-600 flex-shrink-0 mt-1" />
                  )}
                  <div className="flex-1">
                    <h3 className="text-xl font-bold text-gray-800 mb-3">
                      Question {index + 1}: {result.question}
                    </h3>

                    <div className="space-y-2 mb-4">
                      {result.options.map((option, optIndex) => {
                        const isCorrect = optIndex === result.correctAnswer;
                        const isUserAnswer = optIndex === result.userAnswer;

                        return (
                          <div
                            key={optIndex}
                            className={`p-3 rounded-lg border-2 ${
                              isCorrect
                                ? 'border-green-500 bg-green-50'
                                : isUserAnswer
                                ? 'border-red-500 bg-red-50'
                                : 'border-gray-200'
                            }`}
                          >
                            <div className="flex items-center gap-3">
                              <span className="font-semibold text-gray-600">
                                {String.fromCharCode(65 + optIndex)}.
                              </span>
                              <span className={isCorrect || isUserAnswer ? 'font-semibold' : ''}>
                                {option}
                              </span>
                              {isCorrect && (
                                <CheckCircle className="w-5 h-5 text-green-600 ml-auto" />
                              )}
                              {isUserAnswer && !isCorrect && (
                                <XCircle className="w-5 h-5 text-red-600 ml-auto" />
                              )}
                            </div>
                          </div>
                        );
                      })}
                    </div>

                    <div className="flex items-start gap-2 bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <Lightbulb className="w-5 h-5 text-blue-600 flex-shrink-0 mt-0.5" />
                      <div>
                        <p className="font-semibold text-blue-900 mb-1">Explanation:</p>
                        <p className="text-blue-800">{result.explanation}</p>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </motion.div>
        )}
      </div>
    </div>
  );
}