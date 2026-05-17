import { useState } from 'react';
import axios from 'axios';
import { Loader2, CheckCircle2 } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const JobRequirement = () => {
  const navigate = useNavigate();
  const [loading, setLoading] = useState(false);
  const [success, setSuccess] = useState(false);
  const [formData, setFormData] = useState({
    title: '',
    requiredSkills: '',
    preferredSkills: '',
    minExperience: ''
  });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setSuccess(false);

    try {
      const payload = {
        title: formData.title,
        requiredSkills: formData.requiredSkills.split(',').map(s => s.trim()).filter(Boolean),
        preferredSkills: formData.preferredSkills.split(',').map(s => s.trim()).filter(Boolean),
        minExperience: Number(formData.minExperience)
      };

      await axios.post((import.meta.env.VITE_API_URL || 'http://localhost:5000/api') + '/match', payload);
      setSuccess(true);
      
      // Redirect to candidates list to view matched results after 2 seconds
      setTimeout(() => {
        navigate('/candidates');
      }, 2000);
      
    } catch (error) {
      console.error('Error running match logic:', error);
      alert('Failed to evaluate candidates against job requirements.');
    } finally {
      setLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  return (
    <div className="max-w-2xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Run Job Match Evaluation</h1>
        <p className="text-gray-500">Define your requirements to automatically rank all candidates.</p>
      </div>

      {success && (
        <div className="bg-emerald-50 border border-emerald-200 p-4 rounded-xl flex items-center gap-3 text-emerald-800">
          <CheckCircle2 className="text-emerald-600" />
          <div>
            <p className="font-semibold">Match evaluation complete!</p>
            <p className="text-sm">Candidate scores have been updated. Redirecting to candidates list...</p>
          </div>
        </div>
      )}

      <div className="bg-white p-8 border rounded-xl shadow-sm">
        <form onSubmit={handleSubmit} className="space-y-6">
          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Job Title *</label>
            <input
              type="text"
              name="title"
              required
              value={formData.title}
              onChange={handleChange}
              className="w-full p-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="e.g. Senior Frontend Developer"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Required Skills (comma-separated, 60% Weight) *</label>
            <input
              type="text"
              name="requiredSkills"
              required
              value={formData.requiredSkills}
              onChange={handleChange}
              className="w-full p-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="React, JavaScript, Tailwind CSS"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Preferred Skills (comma-separated, 20% Weight)</label>
            <input
              type="text"
              name="preferredSkills"
              value={formData.preferredSkills}
              onChange={handleChange}
              className="w-full p-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="TypeScript, Node.js, GraphQL"
            />
          </div>

          <div className="space-y-2">
            <label className="text-sm font-medium text-gray-700">Minimum Experience Required (Years, 20% Weight) *</label>
            <input
              type="number"
              name="minExperience"
              min="0"
              step="0.5"
              required
              value={formData.minExperience}
              onChange={handleChange}
              className="w-full p-2.5 border rounded-lg focus:ring-2 focus:ring-blue-500 outline-none"
              placeholder="e.g. 3"
            />
          </div>

          <div className="pt-4 border-t">
            <button
              type="submit"
              disabled={loading}
              className="w-full bg-blue-600 hover:bg-blue-700 text-white py-3 rounded-lg font-medium transition-colors flex items-center justify-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed shadow-sm"
            >
              {loading ? (
                <>
                  <Loader2 size={18} className="animate-spin" />
                  Running Match Algorithm...
                </>
              ) : (
                'Evaluate & Rank Candidates'
              )}
            </button>
            <p className="text-xs text-center text-gray-500 mt-3">
              This will update the match scores for all existing candidates in the database.
            </p>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JobRequirement;
