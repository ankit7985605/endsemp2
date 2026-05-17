/**
 * Calculate match score based on weights:
 * Required Skills: 60%
 * Preferred Skills: 20%
 * Experience: 20%
 */

export const calculateMatchScore = (candidate, job) => {
  let score = 0;

  // 1. Required Skills (60 points)
  if (job.requiredSkills && job.requiredSkills.length > 0) {
    const candidateSkillsLower = candidate.skills.map(s => s.toLowerCase());
    const reqSkillsLower = job.requiredSkills.map(s => s.toLowerCase());
    
    let matchCount = 0;
    reqSkillsLower.forEach(skill => {
      if (candidateSkillsLower.includes(skill)) {
        matchCount++;
      }
    });
    
    const requiredSkillPercentage = matchCount / reqSkillsLower.length;
    score += requiredSkillPercentage * 60;
  } else {
    // If no required skills, give full 60 points to not penalize
    score += 60;
  }

  // 2. Preferred Skills (20 points)
  if (job.preferredSkills && job.preferredSkills.length > 0) {
    const candidateSkillsLower = candidate.skills.map(s => s.toLowerCase());
    const prefSkillsLower = job.preferredSkills.map(s => s.toLowerCase());
    
    let matchCount = 0;
    prefSkillsLower.forEach(skill => {
      if (candidateSkillsLower.includes(skill)) {
        matchCount++;
      }
    });
    
    const preferredSkillPercentage = matchCount / prefSkillsLower.length;
    score += preferredSkillPercentage * 20;
  } else {
     // If no preferred skills, give full 20 points
    score += 20;
  }

  // 3. Experience (20 points)
  // If candidate experience >= job minExperience, they get full 20 points.
  // Otherwise, they get a proportional score.
  if (job.minExperience > 0) {
    if (candidate.experience >= job.minExperience) {
      score += 20;
    } else {
      const expPercentage = candidate.experience / job.minExperience;
      score += expPercentage * 20;
    }
  } else {
    score += 20;
  }

  // Ensure score doesn't exceed 100
  score = Math.min(Math.round(score), 100);

  // Categorize
  let category = 'Low Match';
  if (score >= 80) category = 'Excellent Match';
  else if (score >= 60) category = 'Good Match';
  else if (score >= 40) category = 'Average Match';

  return { score, category };
};
