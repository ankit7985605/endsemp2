import { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import axios from 'axios';
import { ArrowLeft, BrainCircuit, Loader2, Sparkles, AlertCircle, FileQuestion, Briefcase, Mail, Code, CheckCircle2, Bookmark, BookmarkCheck } from 'lucide-react';

const CandidateDetails = () => {
  const { id } = useParams();
  const [candidate, setCandidate] = useState(null);
  const [loading, setLoading] = useState(true);
  const [aiLoading, setAiLoading] = useState(false);
  const [saving, setSaving] = useState(false);
  const [selectedJob, setSelectedJob] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [candRes] = await Promise.all([
          axios.get((import.meta.env.VITE_API_URL || 'http://localhost:5000/api') + `/candidates/${id}`)
        ]);
        setCandidate(candRes.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, [id]);

  const handleAIEvaluation = async () => {
    if (!selectedJob) {
      alert("Please select a job requirement to evaluate against.");
      return;
    }
    
    setAiLoading(true);
    try {
      const { data } = await axios.post((import.meta.env.VITE_API_URL || 'http://localhost:5000/api') + '/ai/shortlist', {
        candidateId: id,
        jobId: selectedJob
      });
      setCandidate(data);
    } catch (error) {
      console.error('AI Evaluation Error:', error);
      alert('Failed to generate AI evaluation.');
    } finally {
      setAiLoading(false);
    }
  };

  const toggleSaveCandidate = async () => {
    setSaving(true);
    try {
      const { data } = await axios.put((import.meta.env.VITE_API_URL || 'http://localhost:5000/api') + `/candidates/${id}`, {
        isSaved: !candidate.isSaved
      });
      setCandidate(data);
    } catch (error) {
      console.error('Error saving candidate:', error);
      alert('Failed to update candidate status.');
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="flex justify-center items-center h-64"><Loader2 className="animate-spin text-blue-600" size={32} /></div>;
  }

  if (!candidate) return <div>Candidate not found.</div>;

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <Link to="/candidates" className="inline-flex items-center gap-2 text-gray-500 hover:text-gray-900 transition-colors">
          <ArrowLeft size={16} /> Back to Candidates
        </Link>
        <button 
          onClick={toggleSaveCandidate}
          disabled={saving}
          className={`flex items-center gap-2 px-4 py-2 rounded-lg border font-medium transition-colors ${
            candidate.isSaved 
              ? 'bg-blue-50 text-blue-700 border-blue-200 hover:bg-blue-100' 
              : 'bg-white text-gray-700 border-gray-200 hover:bg-gray-50'
          }`}
        >
          {saving ? <Loader2 size={18} className="animate-spin" /> : (
            candidate.isSaved ? <BookmarkCheck size={18} className="text-blue-600" /> : <Bookmark size={18} />
          )}
          {candidate.isSaved ? 'Shortlisted' : 'Save Candidate'}
        </button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Candidate Info Card */}
        <div className="lg:col-span-1 space-y-6">
          <div className="bg-white p-6 border rounded-xl shadow-sm">
            <div className="w-16 h-16 bg-blue-100 text-blue-700 rounded-full flex items-center justify-center text-2xl font-bold mb-4">
              {candidate.name.charAt(0)}
            </div>
            <h2 className="text-xl font-bold text-gray-900">{candidate.name}</h2>
            <div className="flex items-center gap-2 text-gray-500 mt-2 text-sm">
              <Mail size={16} /> {candidate.email}
            </div>
            <div className="flex items-center gap-2 text-gray-500 mt-2 text-sm">
              <Briefcase size={16} /> {candidate.experience} Years Experience
            </div>
            
            <hr className="my-6" />
            
            <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
              <Code size={16} /> Top Skills
            </h3>
            <div className="flex flex-wrap gap-2">
              {candidate.skills.map((skill, idx) => (
                <span key={idx} className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-lg border">
                  {skill}
                </span>
              ))}
            </div>

            {candidate.matchScore > 0 && (
              <div className="mt-6 p-4 bg-gray-50 rounded-lg border">
                <p className="text-sm text-gray-500 mb-1">Algorithm Match Score</p>
                <div className="text-2xl font-bold text-gray-900">
                  {candidate.matchScore}% <span className="text-sm font-medium text-gray-500 ml-1">({candidate.matchCategory})</span>
                </div>
              </div>
            )}
          </div>

          <div className="bg-white p-6 border rounded-xl shadow-sm">
            <h3 className="font-semibold text-gray-800 mb-2">Bio / Notes</h3>
            <p className="text-gray-600 text-sm leading-relaxed">
              {candidate.bio || 'No bio provided for this candidate.'}
            </p>
          </div>
        </div>

        {/* AI Evaluation Section */}
        <div className="lg:col-span-2 space-y-6">
          {!candidate.aiShortlistReasoning ? (
            <div className="bg-gradient-to-br from-indigo-50 to-blue-50 p-8 border border-blue-100 rounded-xl shadow-sm flex flex-col items-center justify-center text-center h-full min-h-[400px]">
              <div className="w-16 h-16 bg-white rounded-full flex items-center justify-center shadow-sm mb-4">
                <BrainCircuit className="text-blue-600" size={32} />
              </div>
              <h2 className="text-2xl font-bold text-gray-900 mb-2">AI Candidate Evaluation</h2>
              <p className="text-gray-600 max-w-md mb-8">
                Use OpenRouter AI to generate a detailed analysis of this candidate, including strengths, weaknesses, and tailored interview questions based on job requirements.
              </p>
              
              {/* Note: We need a job ID to evaluate against. For demo, we assume the user has to input one or select one. */}
              <div className="w-full max-w-xs mb-4">
                <input 
                  type="text" 
                  placeholder="Paste Job ID here to evaluate" 
                  value={selectedJob}
                  onChange={(e) => setSelectedJob(e.target.value)}
                  className="w-full p-2 border rounded-lg focus:ring-2 focus:ring-blue-500 text-sm text-center"
                />
                <p className="text-xs text-gray-500 mt-2">Get Job ID from MongoDB for now.</p>
              </div>

              <button 
                onClick={handleAIEvaluation}
                disabled={aiLoading}
                className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-xl font-medium shadow-md hover:shadow-lg transition-all flex items-center gap-2 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {aiLoading ? (
                  <><Loader2 className="animate-spin" size={20} /> Generating Insights...</>
                ) : (
                  <><Sparkles size={20} /> Run AI Evaluation</>
                )}
              </button>
            </div>
          ) : (
            <div className="bg-white border rounded-xl shadow-sm overflow-hidden">
              <div className="bg-indigo-600 p-6 text-white flex justify-between items-center">
                <div className="flex items-center gap-3">
                  <BrainCircuit size={28} />
                  <h2 className="text-xl font-bold">AI Analysis Report</h2>
                </div>
                <button 
                  onClick={handleAIEvaluation}
                  disabled={aiLoading}
                  className="bg-white/20 hover:bg-white/30 px-4 py-2 rounded-lg text-sm font-medium transition-colors flex items-center gap-2"
                >
                  {aiLoading ? <Loader2 size={16} className="animate-spin" /> : <Sparkles size={16} />} 
                  Re-evaluate
                </button>
              </div>
              
              <div className="p-6 space-y-8">
                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 border-b pb-2 flex items-center gap-2">
                    <AlertCircle size={20} className="text-indigo-600" /> Executive Summary
                  </h3>
                  <p className="text-gray-700 leading-relaxed bg-indigo-50 p-4 rounded-lg border border-indigo-100">
                    {candidate.aiShortlistReasoning}
                  </p>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <h3 className="text-lg font-semibold text-emerald-700 mb-3 border-b pb-2">Key Strengths</h3>
                    <ul className="space-y-2">
                      {candidate.aiStrengths?.map((strength, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-gray-700">
                          <CheckCircle2 size={18} className="text-emerald-500 mt-0.5 flex-shrink-0" />
                          <span>{strength}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-orange-700 mb-3 border-b pb-2">Potential Weaknesses</h3>
                    <ul className="space-y-2">
                      {candidate.aiWeaknesses?.map((weakness, idx) => (
                        <li key={idx} className="flex items-start gap-2 text-gray-700">
                          <AlertCircle size={18} className="text-orange-500 mt-0.5 flex-shrink-0" />
                          <span>{weakness}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </div>

                <div>
                  <h3 className="text-lg font-semibold text-gray-900 mb-3 border-b pb-2 flex items-center gap-2">
                    <FileQuestion size={20} className="text-blue-600" /> Recommended Interview Questions
                  </h3>
                  <div className="space-y-3">
                    {candidate.aiQuestions?.map((question, idx) => (
                      <div key={idx} className="p-4 bg-gray-50 border rounded-lg text-gray-800">
                        <span className="font-bold text-blue-600 mr-2">Q{idx + 1}.</span> {question}
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CandidateDetails;
