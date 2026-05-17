import Candidate from '../models/Candidate.js';
import JobRequirement from '../models/JobRequirement.js';
import { calculateMatchScore } from '../utils/matchLogic.js';

// @desc    Create a new candidate
// @route   POST /api/candidates
// @access  Public
export const createCandidate = async (req, res) => {
  try {
    const { name, email, skills, experience, bio, resumeLink } = req.body;

    const candidateExists = await Candidate.findOne({ email });
    if (candidateExists) {
      return res.status(400).json({ message: 'Candidate already exists' });
    }

    const candidate = await Candidate.create({
      name,
      email,
      skills,
      experience,
      bio,
      resumeLink
    });

    res.status(201).json(candidate);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all candidates
// @route   GET /api/candidates
// @access  Public
export const getCandidates = async (req, res) => {
  try {
    const candidates = await Candidate.find({}).sort({ createdAt: -1 });
    res.json(candidates);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get single candidate
// @route   GET /api/candidates/:id
// @access  Public
export const getCandidateById = async (req, res) => {
  try {
    const candidate = await Candidate.findById(req.params.id);
    if (!candidate) {
      return res.status(404).json({ message: 'Candidate not found' });
    }
    res.json(candidate);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Update candidate
// @route   PUT /api/candidates/:id
// @access  Public
export const updateCandidate = async (req, res) => {
  try {
    const candidate = await Candidate.findById(req.params.id);

    if (candidate) {
      candidate.name = req.body.name || candidate.name;
      candidate.email = req.body.email || candidate.email;
      candidate.skills = req.body.skills || candidate.skills;
      candidate.experience = req.body.experience !== undefined ? req.body.experience : candidate.experience;
      candidate.bio = req.body.bio || candidate.bio;
      candidate.resumeLink = req.body.resumeLink || candidate.resumeLink;
      
      if (req.body.isSaved !== undefined) {
        candidate.isSaved = req.body.isSaved;
      }

      const updatedCandidate = await candidate.save();
      res.json(updatedCandidate);
    } else {
      res.status(404).json({ message: 'Candidate not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete candidate
// @route   DELETE /api/candidates/:id
// @access  Public
export const deleteCandidate = async (req, res) => {
  try {
    const candidate = await Candidate.findById(req.params.id);

    if (candidate) {
      await candidate.deleteOne();
      res.json({ message: 'Candidate removed' });
    } else {
      res.status(404).json({ message: 'Candidate not found' });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Match candidates against job requirement
// @route   POST /api/match
// @access  Public
export const matchCandidates = async (req, res) => {
  try {
    const { title, requiredSkills, preferredSkills, minExperience } = req.body;

    // Save job requirement
    const job = await JobRequirement.create({
      title,
      requiredSkills,
      preferredSkills,
      minExperience
    });

    const candidates = await Candidate.find({});

    // Update match scores
    const updatePromises = candidates.map(async (candidate) => {
      const { score, category } = calculateMatchScore(candidate, job);
      candidate.matchScore = score;
      candidate.matchCategory = category;
      return candidate.save();
    });

    await Promise.all(updatePromises);
    
    // Fetch newly updated candidates, sorted by score
    const updatedCandidates = await Candidate.find({}).sort({ matchScore: -1 });

    res.json({ job, candidates: updatedCandidates });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
