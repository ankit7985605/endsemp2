import axios from 'axios';

const OPENROUTER_API_KEY = process.env.OPENROUTER_API_KEY;

export const evaluateCandidate = async (candidate, job) => {
  if (!OPENROUTER_API_KEY) {
    throw new Error('OpenRouter API Key is missing');
  }

  const prompt = `
    You are an expert technical recruiter and HR specialist.
    Evaluate the following candidate for the given job requirement.
    
    Job Requirement:
    - Title: ${job.title}
    - Required Skills: ${job.requiredSkills.join(', ')}
    - Preferred Skills: ${job.preferredSkills.join(', ')}
    - Minimum Experience: ${job.minExperience} years
    
    Candidate:
    - Name: ${candidate.name}
    - Skills: ${candidate.skills.join(', ')}
    - Experience: ${candidate.experience} years
    - Bio: ${candidate.bio || 'N/A'}
    
    Provide your response strictly in the following JSON format without any markdown blocks or extra text:
    {
      "reasoning": "A brief 2-3 sentence explanation of why this candidate is or isn't a good fit.",
      "strengths": ["strength 1", "strength 2", "strength 3"],
      "weaknesses": ["weakness 1", "weakness 2"],
      "questions": ["interview question 1", "interview question 2", "interview question 3"]
    }
  `;

  try {
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'meta-llama/llama-3-8b-instruct:free',
        messages: [{ role: 'user', content: prompt }],
        response_format: { type: 'json_object' }
      },
      {
        headers: {
          'Authorization': `Bearer ${OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json'
        }
      }
    );

    const result = response.data.choices[0].message.content;
    
    // Parse the JSON string
    return JSON.parse(result);
  } catch (error) {
    console.error('AI Evaluation Error:', error.response?.data || error.message);
    throw new Error('Failed to generate AI evaluation');
  }
};
