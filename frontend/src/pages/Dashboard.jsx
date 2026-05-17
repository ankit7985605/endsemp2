import { useState, useEffect } from 'react';
import axios from 'axios';
import { Users, FileText, CheckCircle, BarChart3 } from 'lucide-react';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';

const StatCard = ({ title, value, icon, color }) => (
  <div className="bg-white p-6 rounded-xl border shadow-sm flex items-center gap-4">
    <div className={`p-4 rounded-lg ${color}`}>
      {icon}
    </div>
    <div>
      <p className="text-sm text-gray-500 font-medium">{title}</p>
      <h3 className="text-2xl font-bold text-gray-800">{value}</h3>
    </div>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState({ total: 0, excellent: 0, good: 0 });
  const [candidates, setCandidates] = useState([]);

  useEffect(() => {
    const fetchCandidates = async () => {
      try {
        const { data } = await axios.get((import.meta.env.VITE_API_URL || 'http://localhost:5000/api') + '/candidates');
        setCandidates(data);
        
        const excellent = data.filter(c => c.matchCategory === 'Excellent Match').length;
        const good = data.filter(c => c.matchCategory === 'Good Match').length;
        
        setStats({ total: data.length, excellent, good });
      } catch (error) {
        console.error('Error fetching candidates:', error);
      }
    };
    fetchCandidates();
  }, []);

  const chartData = [
    { name: 'Excellent', count: stats.excellent },
    { name: 'Good', count: stats.good },
    { name: 'Average', count: candidates.filter(c => c.matchCategory === 'Average Match').length },
    { name: 'Low/Unrated', count: candidates.filter(c => c.matchCategory === 'Low Match' || c.matchCategory === 'Unrated').length }
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Dashboard Overview</h1>
        <p className="text-gray-500">Welcome to SmartHire AI candidate shortlisting system.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard 
          title="Total Candidates" 
          value={stats.total} 
          icon={<Users size={24} className="text-blue-600" />} 
          color="bg-blue-50"
        />
        <StatCard 
          title="Excellent Matches" 
          value={stats.excellent} 
          icon={<CheckCircle size={24} className="text-emerald-600" />} 
          color="bg-emerald-50"
        />
        <StatCard 
          title="Good Matches" 
          value={stats.good} 
          icon={<CheckCircle size={24} className="text-indigo-600" />} 
          color="bg-indigo-50"
        />
        <StatCard 
          title="Avg. Experience" 
          value={`${candidates.length ? (candidates.reduce((a, b) => a + b.experience, 0) / candidates.length).toFixed(1) : 0} yrs`} 
          icon={<BarChart3 size={24} className="text-orange-600" />} 
          color="bg-orange-50"
        />
      </div>

      <div className="bg-white p-6 rounded-xl border shadow-sm">
        <h3 className="text-lg font-semibold text-gray-800 mb-6">Candidate Match Distribution</h3>
        <div className="h-80 w-full">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} />
              <XAxis dataKey="name" axisLine={false} tickLine={false} />
              <YAxis axisLine={false} tickLine={false} />
              <Tooltip cursor={{ fill: '#f3f4f6' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Bar dataKey="count" fill="#3b82f6" radius={[4, 4, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
