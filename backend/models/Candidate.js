import mongoose from 'mongoose';

const candidateSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
  },
  email: {
    type: String,
    required: true,
    unique: true,
  },
  skills: {
    type: [String],
    required: true,
  },
  experience: {
    type: Number,
    required: true,
  },
  bio: {
    type: String,
  },
  resumeLink: {
    type: String,
  },
  // Fields for matching results
  matchScore: {
    type: Number,
    default: 0,
  },
  matchCategory: {
    type: String,
    enum: ['Excellent Match', 'Good Match', 'Average Match', 'Low Match', 'Unrated'],
    default: 'Unrated',
  },
  aiShortlistReasoning: {
    type: String,
  },
  aiStrengths: {
    type: [String],
  },
  aiWeaknesses: {
    type: [String],
  },
  aiQuestions: {
    type: [String],
  },
  isSaved: {
    type: Boolean,
    default: false,
  },
}, { timestamps: true });

const Candidate = mongoose.model('Candidate', candidateSchema);

export default Candidate;
