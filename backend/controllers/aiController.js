import Candidate from '../models/Candidate.js';
import JobRequirement from '../models/JobRequirement.js';
import { evaluateCandidate } from '../services/aiService.js';

// @desc    Generate AI shortlisting evaluation for a candidate
// @route   POST /api/ai/shortlist
// @access  Public
export const generateAiEvaluation = async (req, res) => {
  try {
    const { candidateId, jobId } = req.body;

    const candidate = await Candidate.findById(candidateId);
    const job = await JobRequirement.findById(jobId);

    if (!candidate || !job) {
      return res.status(404).json({ message: 'Candidate or Job not found' });
    }

    // Call OpenRouter API
    const evaluation = await evaluateCandidate(candidate, job);

    // Save evaluation to candidate
    candidate.aiShortlistReasoning = evaluation.reasoning;
    candidate.aiStrengths = evaluation.strengths;
    candidate.aiWeaknesses = evaluation.weaknesses;
    candidate.aiQuestions = evaluation.questions;

    await candidate.save();

    res.json(candidate);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: error.message });
  }
};
