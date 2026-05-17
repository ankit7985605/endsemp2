# SmartHire AI – Candidate Shortlisting System

A complete full-stack web application for candidate management, AI-based evaluation, and intelligent shortlisting. This application helps recruiters manage candidates, specify job requirements, match candidates to jobs via an intelligent algorithm, and generate AI-driven candidate evaluations using OpenRouter.

## Tech Stack

- **Frontend**: React.js with Vite, Tailwind CSS, React Router, Recharts, Lucide-React.
- **Backend**: Node.js, Express.js, MongoDB with Mongoose, dotenv, cors.
- **AI Integration**: OpenRouter API.

## Project Features

- **Candidate Management**: Full CRUD operations for candidates.
- **Job Requirements Module**: Define required skills, preferred skills, and minimum experience.
- **Intelligent Matching**: Weighted scoring system based on required skills, preferred skills, and experience to rank candidates (Excellent Match, Good Match, Average Match, Low Match).
- **AI-Based Shortlisting**: Generates AI evaluations including reasoning, strengths, weaknesses, and interview questions.
- **Professional Dashboard**: Clean, responsive UI with Recharts for visualizations.

## Setup Instructions

### 1. Clone the repository
```bash
git clone <repository_url>
cd "ESE EXAM"
```

### 2. Backend Setup
```bash
cd backend
npm install
```

Create a `.env` file in the `backend` directory based on the `.env.example`:
```env
PORT=5000
NODE_ENV=development
MONGO_URI=your_mongodb_atlas_connection_string
OPENROUTER_API_KEY=your_openrouter_api_key
```

Start the backend development server:
```bash
npm run dev
```

### 3. Frontend Setup
```bash
cd frontend
npm install
```

Create a `.env` file in the `frontend` directory:
```env
VITE_API_URL=http://localhost:5000/api
```

Start the frontend development server:
```bash
npm run dev
```

### 4. Running the App
- Open your browser and navigate to `http://localhost:5173`.
- Use any email/password combination on the Login screen (simple local authentication).
- Make sure both the backend and frontend servers are running concurrently.

## Environment Variables Needed

**Backend:**
- `MONGO_URI`: The MongoDB Atlas connection string. Make sure to specify the database name in the URI.
- `OPENROUTER_API_KEY`: API key from OpenRouter.
- `PORT`: Server port (default 5000).

**Frontend:**
- `VITE_API_URL`: Backend API URL (default `http://localhost:5000/api`).

## Note
- This application relies on MongoDB Atlas and OpenRouter API. Ensure you have proper credentials set up before testing full functionality.
- The default authentication is a simple local storage state mechanism designed for demo purposes.
