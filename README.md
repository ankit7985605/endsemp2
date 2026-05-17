# SmartHire AI – Candidate Shortlisting System

A complete full-stack MERN application that allows recruiters to manage candidates, set job requirements, automatically rank candidates using a custom scoring algorithm, and use AI (OpenRouter) to generate detailed candidate evaluations.

## Features

1. **Candidate Management**: Full CRUD operations for candidates (Name, Email, Skills, Experience, Bio).
2. **Job Requirement Engine**: Recruiters can define required skills, preferred skills, and minimum experience.
3. **Advanced Matching Algorithm**:
   - Required Skills (60% weight)
   - Preferred Skills (20% weight)
   - Experience (20% weight)
4. **AI-Based Shortlisting**: Uses OpenRouter (Llama 3) to analyze candidate profiles against job requirements and generate:
   - Reasoning for fit
   - Strengths and Weaknesses
   - Custom Interview Questions
5. **Dashboard Analytics**: Visualize candidate match distributions using Recharts.

## Tech Stack

- **Frontend**: React (Vite), Tailwind CSS, React Router, Recharts, Axios, Lucide React
- **Backend**: Node.js, Express.js, MongoDB (Mongoose), OpenRouter API

## Setup Instructions

### 1. Backend Setup
1. Navigate to the `backend` directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Setup Environment Variables:
   - Copy `.env.example` to `.env`
   - Fill in your `MONGO_URI` (MongoDB Atlas connection string).
   - Fill in your `OPENROUTER_API_KEY`.
4. Start the backend server:
   ```bash
   npm start
   # or `node server.js`
   ```
   The backend will run on `http://localhost:5000`.

### 2. Frontend Setup
1. Navigate to the `frontend` directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the development server:
   ```bash
   npm run dev
   ```
4. Open the app in your browser at `http://localhost:5173`.

## Usage Guide

1. Go to **Add Candidate** and insert a few sample candidates.
2. Go to **Job Requirements** and run an evaluation. This will trigger the matching logic to score all existing candidates.
3. Check the **Dashboard** to see the distribution chart update.
4. Go to **Candidates**, click "View Details" on a candidate.
5. In the details page, paste the Job ID (you can get this from MongoDB for now) and click **Run AI Evaluation** to generate the AI report.

## Project Structure

- `backend/`: Express server, controllers, models, routes, and services.
- `frontend/`: React + Vite frontend application with Tailwind for styling.
