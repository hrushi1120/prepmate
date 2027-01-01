# PrepMate

AI-powered mock interview coach. Pick a role, get an interview question, answer it, and receive a score with feedback.

**Live demo:** https://prepmate-yjhw.vercel.app

*First load may take about a minute because of free hosting.*

## Features
- Role-based interview questions (MERN, Frontend, Backend, Java, Python)
- AI feedback with a score out of 10, one strength, one improvement and a better answer
- Structured JSON output from Gemini, so the UI can show results reliably
- API key kept on the server in an environment variable

## Tech Stack
- **Frontend:** React, Vite
- **Backend:** Node.js, Express
- **AI:** Google Gemini API (`@google/genai`)

## Screenshots
![Question](screenshots/question.png)
![Feedback](screenshots/feedback.png)

## How It Works
1. The React app sends the selected role to the Express backend.
2. The backend asks Gemini for a question and returns it.
3. The user submits an answer, and the backend asks Gemini to score it and return JSON.
4. React displays the score and feedback.

## Run Locally
1. Clone the repo:
   ```
   git clone https://github.com/hrushi1120/prepmate.git
   cd prepmate
   ```
2. Start the backend:
   ```
   cd backend
   npm install
   ```
   Create a `.env` file (see `.env.example`) and add your Gemini API key, then run:
   ```
   node index.js
   ```
3. Start the frontend in a new terminal:
   ```
   cd frontend
   npm install
   npm run dev
   ```
4. Open `http://localhost:5173`.

## Future Improvements
- Save past sessions with MongoDB
- Add user login
- Add a timer for each question

## Author
Hrushikesh, [GitHub](https://github.com/hrushi1120)