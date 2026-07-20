import React, { useState, useEffect } from 'react';
import axios from 'axios';

const Learning: React.FC = () => {
  const [modules, setModules] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Mock data for demo
    const mockModules = [
      { id: 'digital_electronics', title: 'Digital Electronics', difficulty: 'Intermediate', duration: '12 weeks' },
      { id: 'analog_electronics', title: 'Analog Electronics', difficulty: 'Advanced', duration: '14 weeks' },
      { id: 'electromagnetics', title: 'Electromagnetics', difficulty: 'Advanced', duration: '16 weeks' },
      { id: 'signal_processing', title: 'Signal Processing', difficulty: 'Intermediate', duration: '10 weeks' }
    ];
    setModules(mockModules);
    setLoading(false);
  }, []);

  if (loading) return <div className="text-center py-12">Loading modules...</div>;

  return (
    <div>
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Learning Modules</h1>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {modules.map((module) => (
          <div key={module.id} className="bg-white rounded-lg shadow hover:shadow-lg transition p-6">
            <h3 className="text-xl font-semibold text-gray-800 mb-2">{module.title}</h3>
            <p className="text-sm text-gray-600 mb-4">Duration: {module.duration}</p>
            <div className="flex justify-between items-center">
              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                module.difficulty === 'Easy' ? 'bg-green-100 text-green-800' :
                module.difficulty === 'Intermediate' ? 'bg-yellow-100 text-yellow-800' :
                'bg-red-100 text-red-800'
              }`}>
                {module.difficulty}
              </span>
              <button className="px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Enroll</button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Learning;
