import axios from 'axios';

const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';

export const generateQuizQuestions = async (topic, difficulty, numQuestions = 10) => {
  try {
    const prompt = `Generate ${numQuestions} multiple-choice quiz questions about "${topic}" at ${difficulty} difficulty level.

Requirements:
1. Each question should have 4 options (A, B, C, D)
2. Mark the correct answer
3. Provide a brief explanation for the correct answer
4. Questions should be appropriate for ${difficulty} level

Format your response as a valid JSON array with this structure:
[
  {
    "question": "Question text here?",
    "options": ["Option A", "Option B", "Option C", "Option D"],
    "correctAnswer": 0,
    "explanation": "Explanation here"
  }
]

Important: Return ONLY the JSON array, no additional text.`;

    const response = await axios.post(
      OPENROUTER_API_URL,
      {
        model: 'mistralai/mistral-7b-instruct:free',
        messages: [
          {
            role: 'user',
            content: prompt
          }
        ],
        temperature: 0.7,
        max_tokens: 2000
      },
      {
        headers: {
          'Authorization': `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': process.env.FRONTEND_URL || 'http://localhost:5176',
          'X-Title': 'Quiz Generation System'
        }
      }
    );

    const content = response.data.choices[0].message.content;
    
    // Extract JSON from the response
    let jsonStart = content.indexOf('[');
    let jsonEnd = content.lastIndexOf(']') + 1;
    
    if (jsonStart === -1 || jsonEnd === 0) {
      throw new Error('Invalid response format from AI');
    }
    
    const jsonString = content.substring(jsonStart, jsonEnd);
    const questions = JSON.parse(jsonString);

    // Validate the structure
    if (!Array.isArray(questions) || questions.length === 0) {
      throw new Error('No questions generated');
    }

    return questions;
  } catch (error) {
    console.error('AI Service Error:', error.response?.data || error.message);
    throw new Error('Failed to generate quiz questions: ' + (error.response?.data?.error?.message || error.message));
  }
};

export const evaluateAnswer = (question, userAnswer) => {
  return userAnswer === question.correctAnswer;
};