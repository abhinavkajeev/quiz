import Quiz from '../models/Quiz.js';
import { generateQuizQuestions, evaluateAnswer } from '../services/aiService.js';

export const createQuiz = async (req, res) => {
  try {
    const { topic, difficulty, numQuestions = 10 } = req.body;

    if (!topic || !difficulty) {
      return res.status(400).json({ 
        error: 'Topic and difficulty are required' 
      });
    }

    if (!['easy', 'medium', 'hard'].includes(difficulty.toLowerCase())) {
      return res.status(400).json({ 
        error: 'Difficulty must be easy, medium, or hard' 
      });
    }

    // Generate questions using AI
    const questions = await generateQuizQuestions(topic, difficulty, numQuestions);

    // Create and save quiz
    const quiz = new Quiz({
      topic,
      difficulty: difficulty.toLowerCase(),
      questions
    });

    await quiz.save();

    // Return quiz without correct answers
    const quizResponse = {
      _id: quiz._id,
      topic: quiz.topic,
      difficulty: quiz.difficulty,
      questions: quiz.questions.map(q => ({
        question: q.question,
        options: q.options
      })),
      createdAt: quiz.createdAt
    };

    res.status(201).json(quizResponse);
  } catch (error) {
    console.error('Create Quiz Error:', error);
    res.status(500).json({ 
      error: error.message || 'Failed to create quiz' 
    });
  }
};

export const submitQuiz = async (req, res) => {
  try {
    const { quizId } = req.params;
    const { answers } = req.body;

    if (!answers || !Array.isArray(answers)) {
      return res.status(400).json({ 
        error: 'Answers array is required' 
      });
    }

    const quiz = await Quiz.findById(quizId);
    
    if (!quiz) {
      return res.status(404).json({ error: 'Quiz not found' });
    }

    // Evaluate answers
    let score = 0;
    const userAnswers = [];
    const results = [];

    quiz.questions.forEach((question, index) => {
      const userAnswer = answers[index];
      const isCorrect = evaluateAnswer(question, userAnswer);
      
      if (isCorrect) score++;

      userAnswers.push({
        questionIndex: index,
        selectedAnswer: userAnswer,
        isCorrect
      });

      results.push({
        question: question.question,
        options: question.options,
        userAnswer,
        correctAnswer: question.correctAnswer,
        isCorrect,
        explanation: question.explanation
      });
    });

    const totalQuestions = quiz.questions.length;
    const percentage = Math.round((score / totalQuestions) * 100);

    // Save attempt
    quiz.attempts.push({
      score,
      totalQuestions,
      percentage,
      userAnswers
    });

    await quiz.save();

    res.json({
      score,
      totalQuestions,
      percentage,
      results,
      attemptId: quiz.attempts[quiz.attempts.length - 1]._id
    });
  } catch (error) {
    console.error('Submit Quiz Error:', error);
    res.status(500).json({ 
      error: 'Failed to submit quiz' 
    });
  }
};

export const getQuiz = async (req, res) => {
  try {
    const { quizId } = req.params;
    const quiz = await Quiz.findById(quizId);

    if (!quiz) {
      return res.status(404).json({ error: 'Quiz not found' });
    }

    // Return quiz without correct answers
    const quizResponse = {
      _id: quiz._id,
      topic: quiz.topic,
      difficulty: quiz.difficulty,
      questions: quiz.questions.map(q => ({
        question: q.question,
        options: q.options
      })),
      createdAt: quiz.createdAt
    };

    res.json(quizResponse);
  } catch (error) {
    console.error('Get Quiz Error:', error);
    res.status(500).json({ error: 'Failed to fetch quiz' });
  }
};

export const getAllQuizzes = async (req, res) => {
  try {
    const quizzes = await Quiz.find()
      .select('topic difficulty createdAt attempts')
      .sort({ createdAt: -1 })
      .limit(50);

    const quizzesWithStats = quizzes.map(quiz => ({
      _id: quiz._id,
      topic: quiz.topic,
      difficulty: quiz.difficulty,
      createdAt: quiz.createdAt,
      totalAttempts: quiz.attempts.length,
      averageScore: quiz.attempts.length > 0 
        ? Math.round(quiz.attempts.reduce((sum, a) => sum + a.percentage, 0) / quiz.attempts.length)
        : 0
    }));

    res.json(quizzesWithStats);
  } catch (error) {
    console.error('Get All Quizzes Error:', error);
    res.status(500).json({ error: 'Failed to fetch quizzes' });
  }
};

export const getQuizStats = async (req, res) => {
  try {
    const { quizId } = req.params;
    const quiz = await Quiz.findById(quizId);

    if (!quiz) {
      return res.status(404).json({ error: 'Quiz not found' });
    }

    const stats = {
      topic: quiz.topic,
      difficulty: quiz.difficulty,
      totalAttempts: quiz.attempts.length,
      attempts: quiz.attempts.map(a => ({
        score: a.score,
        totalQuestions: a.totalQuestions,
        percentage: a.percentage,
        completedAt: a.completedAt
      }))
    };

    res.json(stats);
  } catch (error) {
    console.error('Get Quiz Stats Error:', error);
    res.status(500).json({ error: 'Failed to fetch quiz stats' });
  }
};