import React from 'react';

const Profile: React.FC = () => {
  return (
    <div>
      <h1 className="text-4xl font-bold text-gray-800 mb-8">My Profile</h1>
      
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Profile Card */}
        <div className="lg:col-span-1 bg-white rounded-lg shadow p-6">
          <div className="text-center">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-400 to-indigo-600 rounded-full mx-auto mb-4 flex items-center justify-center text-4xl text-white">👤</div>
            <h2 className="text-2xl font-bold text-gray-800">John Doe</h2>
            <p className="text-gray-600">john@example.com</p>
          </div>
        </div>

        {/* Stats */}
        <div className="lg:col-span-2 bg-white rounded-lg shadow p-6">
          <h3 className="text-xl font-semibold text-gray-800 mb-6">Learning Statistics</h3>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center p-4 bg-blue-50 rounded-lg">
              <p className="text-2xl font-bold text-blue-600">45</p>
              <p className="text-gray-600 text-sm">Topics Covered</p>
            </div>
            <div className="text-center p-4 bg-green-50 rounded-lg">
              <p className="text-2xl font-bold text-green-600">32</p>
              <p className="text-gray-600 text-sm">Quizzes Done</p>
            </div>
            <div className="text-center p-4 bg-purple-50 rounded-lg">
              <p className="text-2xl font-bold text-purple-600">78.5</p>
              <p className="text-gray-600 text-sm">Avg Score</p>
            </div>
            <div className="text-center p-4 bg-orange-50 rounded-lg">
              <p className="text-2xl font-bold text-orange-600">156</p>
              <p className="text-gray-600 text-sm">Hours Learned</p>
            </div>
          </div>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="mt-8 bg-white rounded-lg shadow p-6">
        <h3 className="text-xl font-semibold text-gray-800 mb-4">Recent Activity</h3>
        <div className="space-y-3">
          {[
            'Completed Digital Electronics Quiz - 85%',
            'Watched: Introduction to Op-Amps',
            'Started: Electromagnetics Module',
            'Attempted Mock Interview - Technical Round'
          ].map((activity, idx) => (
            <div key={idx} className="flex items-center space-x-3 p-3 bg-gray-50 rounded">
              <span className="text-2xl">✓</span>
              <p className="text-gray-700">{activity}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Profile;
