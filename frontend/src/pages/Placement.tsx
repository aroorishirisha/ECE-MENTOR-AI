import React, { useState } from 'react';

const Placement: React.FC = () => {
  const [activeTab, setActiveTab] = useState('resources');

  const resources = [
    { title: 'Technical Interview Prep', modules: 4 },
    { title: 'Aptitude & Reasoning', modules: 4 },
    { title: 'Viva Preparation', modules: 4 }
  ];

  const companies = [
    { name: 'Tech Corp', positions: 3, package: '12-15 LPA' },
    { name: 'Electronics Inc', positions: 2, package: '10-12 LPA' },
    { name: 'Signal Pro', positions: 2, package: '11-14 LPA' }
  ];

  return (
    <div>
      <h1 className="text-4xl font-bold text-gray-800 mb-8">Placement Preparation</h1>
      
      <div className="flex space-x-4 mb-8">
        <button
          onClick={() => setActiveTab('resources')}
          className={`px-6 py-2 rounded-lg font-semibold ${
            activeTab === 'resources'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Resources
        </button>
        <button
          onClick={() => setActiveTab('companies')}
          className={`px-6 py-2 rounded-lg font-semibold ${
            activeTab === 'companies'
              ? 'bg-blue-600 text-white'
              : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
          }`}
        >
          Companies
        </button>
      </div>

      {activeTab === 'resources' && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {resources.map((resource, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow hover:shadow-lg transition p-6">
              <h3 className="text-xl font-semibold text-gray-800 mb-2">{resource.title}</h3>
              <p className="text-gray-600 mb-4">{resource.modules} Modules</p>
              <button className="w-full px-4 py-2 bg-blue-600 text-white rounded hover:bg-blue-700">Start</button>
            </div>
          ))}
        </div>
      )}

      {activeTab === 'companies' && (
        <div className="space-y-4">
          {companies.map((company, idx) => (
            <div key={idx} className="bg-white rounded-lg shadow p-6">
              <div className="flex justify-between items-center">
                <div>
                  <h3 className="text-lg font-semibold text-gray-800">{company.name}</h3>
                  <p className="text-gray-600">{company.positions} Open Positions</p>
                </div>
                <div className="text-right">
                  <p className="text-sm text-gray-600">Package</p>
                  <p className="text-2xl font-bold text-green-600">{company.package}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default Placement;
