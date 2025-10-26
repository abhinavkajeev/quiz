import express from 'express';
import {
  createQuiz,
  submitQuiz,
  getQuiz,
  getAllQuizzes,
  getQuizStats
} from '../controllers/quizController.js';

const router = express.Router();

// Create a new quiz
router.post('/create', createQuiz);

// Get all quizzes
router.get('/', getAllQuizzes);

// Get a specific quiz
router.get('/:quizId', getQuiz);

// Submit quiz answers
router.post('/:quizId/submit', submitQuiz);

// Get quiz statistics
router.get('/:quizId/stats', getQuizStats);

export default router;