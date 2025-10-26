# Quick Start Guide

## Running the Application

### Terminal 1 - Backend Server
```bash
cd backend
npm start
```
Server runs on: http://localhost:3030

### Terminal 2 - Frontend Server
```bash
cd frontend
npm run dev
```
App runs on: http://localhost:5173

## Environment Variables
The `.env` file is already configured in the backend directory with your credentials:
- MongoDB URI
- JWT Secret
- OpenRouter API Key

## Test the Application

1. Open http://localhost:5173 in your browser
2. Enter a topic (e.g., "JavaScript" or "Python")
3. Select a difficulty level
4. Click "Generate Quiz"
5. Answer the questions
6. Submit to see your results

## Troubleshooting

If the backend fails to connect to MongoDB:
- Check your internet connection
- Verify the MongoDB URI in `.env`

If the AI generation fails:
- Check your OpenRouter API key in `.env`
- Ensure you have API credits available
