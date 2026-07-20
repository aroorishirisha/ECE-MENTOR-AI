import React from 'react';
import { Link } from 'react-router-dom';
import { FaBook, FaRobot, FaFlask, FaBriefcase, FaUser, FaHome } from 'react-icons/fa';

const Navbar: React.FC = () => {
  return (
    <nav className="bg-gradient-to-r from-blue-600 to-indigo-600 shadow-lg">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-between h-16">
          <Link to="/" className="flex items-center space-x-2">
            <span className="text-2xl font-bold text-white">🎓 ECE Mentor AI</span>
          </Link>
          
          <div className="flex items-center space-x-6">
            <Link to="/" className="flex items-center space-x-1 text-white hover:text-blue-200 transition">
              <FaHome size={18} />
              <span>Home</span>
            </Link>
            <Link to="/learning" className="flex items-center space-x-1 text-white hover:text-blue-200 transition">
              <FaBook size={18} />
              <span>Learning</span>
            </Link>
            <Link to="/ai-tutor" className="flex items-center space-x-1 text-white hover:text-blue-200 transition">
              <FaRobot size={18} />
              <span>AI Tutor</span>
            </Link>
            <Link to="/quiz" className="flex items-center space-x-1 text-white hover:text-blue-200 transition">
              <span className="text-sm">📊 Quiz</span>
            </Link>
            <Link to="/simulator" className="flex items-center space-x-1 text-white hover:text-blue-200 transition">
              <FaFlask size={18} />
              <span>Simulator</span>
            </Link>
            <Link to="/placement" className="flex items-center space-x-1 text-white hover:text-blue-200 transition">
              <FaBriefcase size={18} />
              <span>Placement</span>
            </Link>
            <Link to="/profile" className="flex items-center space-x-1 text-white hover:text-blue-200 transition">
              <FaUser size={18} />
              <span>Profile</span>
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
