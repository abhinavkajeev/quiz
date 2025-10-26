# AI-Powered Quiz Generator 🎓

A full-stack web application that uses AI to generate personalized quizzes on any topic. Built with React, Express.js, MongoDB, and OpenRouter API.

## Features

- 🤖 **AI-Powered Question Generation**: Automatically generates quiz questions using OpenRouter API
- 🎯 **Customizable Difficulty**: Choose from Easy, Medium, or Hard difficulty levels
- 📊 **Real-time Scoring**: Instant feedback and detailed results
- 🎨 **Beautiful UI**: Modern design with Framer Motion animations and Lucide icons
- 💾 **Score Tracking**: Results are saved to MongoDB for analytics

## Tech Stack

### Frontend
- React 19
- React Router DOM
- Tailwind CSS
- Framer Motion
- Lucide React
- Axios

### Backend
- Node.js
- Express.js
- MongoDB with Mongoose
- OpenRouter API (Gemini Pro)
- Axios

## Prerequisites

- Node.js (v18 or higher)
- MongoDB Atlas account (or local MongoDB)
- OpenRouter API key

## Installation

### 1. Clone the repository

```bash
git clone <your-repo-url>
cd quizz2.0
```

### 2. Backend Setup

```bash
cd backend
npm install
```

Create a `.env` file in the backend directory:

```env
MONGODB_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
OPENROUTER_API_KEY=your_openrouter_api_key
PORT=5000
```

### 3. Frontend Setup

```bash
cd ../frontend
npm install
```

## Running the Application

### Start the Backend Server

```bash
cd backend
npm run dev
```

The backend will run on `http://localhost:3030`

### Start the Frontend Server

```bash
cd frontend
npm run dev
```

The frontend will run on `http://localhost:5173`

## Usage

1. **Generate a Quiz**: 
   - Enter a topic (e.g., "JavaScript", "World History", "Machine Learning")
   - Select a difficulty level (Easy, Medium, or Hard)
   - Click "Generate Quiz"

2. **Take the Quiz**:
   - Answer questions one by one
   - Navigate between questions using Previous/Next buttons
   - Submit when you've answered all questions

3. **View Results**:
   - See your score and percentage
   - Get feedback based on your performance
   - Option to retake the quiz

## API Endpoints

- `POST /api/quizzes/generate` - Generate a new quiz using AI
- `GET /api/quizzes` - Get all quizzes
- `GET /api/quizzes/:id` - Get a specific quiz
- `POST /api/quizzes/:id/submit` - Submit quiz answers and get results

## Project Structure

```
quizz2.0/
├── backend/
│   ├── src/
│   │   ├── config/
│   │   │   └── db.js
│   │   ├── controllers/
│   │   │   └── quizController.js
│   │   ├── models/
│   │   │   └── Quiz.js
│   │   ├── routes/
│   │   │   └── quizRoutes.js
│   │   ├── services/
│   │   │   └── aiService.js
│   │   └── server.js
│   ├── .env
│   └── package.json
├── frontend/
│   ├── src/
│   │   ├── pages/
│   │   │   ├── Home.jsx
│   │   │   ├── QuizPage.jsx
│   │   │   └── ResultPage.jsx
│   │   ├── components/
│   │   │   └── Question.jsx
│   │   ├── App.jsx
│   │   └── main.jsx
│   └── package.json
└── README.md
```

## Environment Variables

Make sure to set up the following environment variables in `backend/.env`:

- `MONGODB_URI`: Your MongoDB connection string
- `JWT_SECRET`: Secret key for JWT tokens
- `OPENROUTER_API_KEY`: Your OpenRouter API key
- `PORT`: Server port (default: 3030)

## License

MIT

## Author

Built with ❤️ for learning and assessment
