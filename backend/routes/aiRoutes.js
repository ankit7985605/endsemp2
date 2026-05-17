import express from 'express';
import { generateAiEvaluation } from '../controllers/aiController.js';

const router = express.Router();

router.post('/shortlist', generateAiEvaluation);

export default router;
