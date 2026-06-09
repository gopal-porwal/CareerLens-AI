import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import { AuthProvider } from './context/AuthContext';

// Components
import Navbar from './components/Navbar';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Home from './pages/Home';
import Login from './pages/Login';
import Register from './pages/Register';
import ResumeAnalyzer from './pages/ResumeAnalyzer';
import AnalysisResult from './pages/AnalysisResult';
import Profile from './pages/Profile';

function App() {
  return (
    <AuthProvider>
      <Router>
        <div className="min-h-screen flex flex-col font-sans bg-slate-50 text-slate-900">
          <Navbar />
          <main className="flex-grow">
            <Routes>
              {/* Public Routes */}
              <Route path="/" element={<Home />} />
              <Route path="/login" element={<Login />} />
              <Route path="/register" element={<Register />} />
              
              {/* Protected Routes (Optional based on requirements, but good practice) */}
              {/* We won't strictly enforce ProtectedRoute here to allow testing the analyzer without auth,
                  since auth backend doesn't exist. If strict auth is required, wrap in <ProtectedRoute>.
                  For this demo, we let users access the analyzer.
               */}
              <Route path="/analyze" element={<ResumeAnalyzer />} />
              <Route path="/results" element={<AnalysisResult />} />
              
              {/* This one we can protect to show the logic */}
              <Route element={<ProtectedRoute />}>
                <Route path="/profile" element={<Profile />} />
              </Route>
            </Routes>
          </main>
        </div>
      </Router>
    </AuthProvider>
  );
}

export default App;
