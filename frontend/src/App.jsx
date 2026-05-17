import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from './layouts/MainLayout';
import Dashboard from './pages/Dashboard';
import CandidateList from './pages/CandidateList';
import AddCandidate from './pages/AddCandidate';
import JobRequirement from './pages/JobRequirement';
import CandidateDetails from './pages/CandidateDetails';
import Login from './pages/Login';

// Simple auth guard
const PrivateRoute = ({ children }) => {
  const isAuthenticated = localStorage.getItem('isAuthenticated') === 'true';
  return isAuthenticated ? children : <Navigate to="/login" />;
};

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/" element={
          <PrivateRoute>
            <MainLayout />
          </PrivateRoute>
        }>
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
