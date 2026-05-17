import { BrowserRouter, Routes, Route } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import CandidateList from './pages/CandidateList';
import AddCandidate from './pages/AddCandidate';
import JobRequirement from './pages/JobRequirement';
import CandidateDetails from './pages/CandidateDetails';

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<MainLayout />}>
          <Route index element={<Dashboard />} />
          <Route path="candidates" element={<CandidateList />} />
          <Route path="add-candidate" element={<AddCandidate />} />
          <Route path="job-requirements" element={<JobRequirement />} />
          <Route path="candidates/:id" element={<CandidateDetails />} />
        </Route>
      </Routes>
    </BrowserRouter>
  );
}

export default App;
