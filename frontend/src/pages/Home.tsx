import React from 'react';
import { Link } from 'react-router-dom';

const Home: React.FC = () => {
  const features = [
    { icon: '📚', title: 'Learning Modules', desc: 'Subject-wise ECE courses' },
    { icon: '🤖', title: 'AI Tutor', desc: 'Get instant help on concepts' },
    { icon: '⚡', title: 'Circuit Simulator', desc: 'Design and test circuits' },
    { icon: '📊', title: 'Quiz & Progress', desc: 'Track your learning journey' },
    { icon: '📖', title: 'PYQ Bank', desc: 'Previous year questions' },
    { icon: '💼', title: 'Placement Prep', desc: 'Interview & aptitude training' },
    { icon: '🧪', title: 'Virtual Labs', desc: 'Safe experiments' },
    { icon: '💬', title: 'Viva Prep', desc: 'Oral examination practice' }
  ];

  return (
    <div className="space-y-12">
      {/* Hero Section */}
      <section className="text-center py-16 bg-white rounded-lg shadow-lg">
        <h1 className="text-5xl font-bold text-gray-800 mb-4">ECE Mentor AI</h1>
        <p className="text-xl text-gray-600 mb-8">Making Electronics Easy to Learn</p>
        <div className="flex justify-center space-x-4">
          <Link to="/learning" className="px-8 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
            Start Learning
          </Link>
          <Link to="/ai-tutor" className="px-8 py-3 bg-indigo-600 text-white rounded-lg hover:bg-indigo-700">
            Ask AI Tutor
          </Link>
        </div>
      </section>

      {/* Features Grid */}
      <section>
        <h2 className="text-3xl font-bold text-gray-800 mb-8 text-center">Our Features</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <div key={index} className="bg-white p-6 rounded-lg shadow hover:shadow-lg transition">
              <div className="text-4xl mb-4">{feature.icon}</div>
              <h3 className="text-lg font-semibold text-gray-800 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.desc}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Stats Section */}
      <section className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-12 rounded-lg shadow-lg">
        <div className="grid grid-cols-3 gap-8 text-center">
          <div>
            <div className="text-4xl font-bold">500+</div>
            <p>Learning Topics</p>
          </div>
          <div>
            <div className="text-4xl font-bold">1000+</div>
            <p>Practice Questions</p>
          </div>
          <div>
            <div className="text-4xl font-bold">50K+</div>
            <p>Active Learners</p>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;
