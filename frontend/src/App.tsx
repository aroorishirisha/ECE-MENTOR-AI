import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Home from './pages/Home';
import Learning from './pages/Learning';
import Quiz from './pages/Quiz';
import AiTutor from './pages/AiTutor';
import CircuitSimulator from './pages/CircuitSimulator';
import Placement from './pages/Placement';
import Profile from './pages/Profile';

const App: React.FC = () => {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
        <Navbar />
        <main className="container mx-auto px-4 py-8">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/learning" element={<Learning />} />
            <Route path="/quiz" element={<Quiz />} />
            <Route path="/ai-tutor" element={<AiTutor />} />
            <Route path="/simulator" element={<CircuitSimulator />} />
            <Route path="/placement" element={<Placement />} />
            <Route path="/profile" element={<Profile />} />
          </Routes>
        </main>
      </div>
    </Router>
  );
};

export default App;
