import express from 'express';
import {
  createCandidate,
  getCandidates,
  getCandidateById,
  updateCandidate,
  deleteCandidate,
  matchCandidates
} from '../controllers/candidateController.js';

const router = express.Router();

// Candidate CRUD
router.route('/candidates')
  .get(getCandidates)
  .post(createCandidate);

router.route('/candidates/:id')
  .get(getCandidateById)
  .put(updateCandidate)
  .delete(deleteCandidate);

// Matching
router.post('/match', matchCandidates);

export default router;
