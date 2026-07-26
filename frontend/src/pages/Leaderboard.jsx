import React, { useState, useEffect } from 'react'
import axios from 'axios'
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts'

const Leaderboard = () => {
  const [leaderboard, setLeaderboard] = useState([])
  const [userRank, setUserRank] = useState(null)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    const fetchLeaderboard = async () => {
      try {
        const token = localStorage.getItem('access_token')
        
        // Fetch leaderboard
        const response = await axios.get('/api/features/leaderboard?limit=20', {
          headers: { Authorization: `Bearer ${token}` }
        })
        setLeaderboard(response.data.leaderboard)

        // Fetch user's points to find their rank
        const userResponse = await axios.get('/api/features/user/points', {
          headers: { Authorization: `Bearer ${token}` }
        })
        setUserRank(userResponse.data)
      } catch (error) {
        console.error('Error fetching leaderboard:', error)
      } finally {
        setLoading(false)
      }
    }

    fetchLeaderboard()
  }, [])

  if (loading) {
    return <div className="flex justify-center items-center h-screen">Loading...</div>
  }

  // Prepare chart data
  const chartData = leaderboard.slice(0, 10).map(item => ({
    rank: `#${item.rank}`,
    points: item.points
  }))

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 p-6">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h1 className="text-4xl font-bold text-gray-900 mb-2">🏆 Global Leaderboard</h1>
          <p className="text-gray-600">Compete with learners worldwide and climb the ranks</p>
        </div>

        {/* User's Current Stats */}
        {userRank && (
          <div className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg shadow-lg p-8 mb-8">
            <h2 className="text-2xl font-bold mb-4">Your Position</h2>
            <div className="grid grid-cols-3 gap-4">
              <div>
                <p className="text-blue-200">Level</p>
                <p className="text-4xl font-bold">{userRank.current_level}</p>
              </div>
              <div>
                <p className="text-blue-200">Total Points</p>
                <p className="text-4xl font-bold">{userRank.total_points}</p>
              </div>
              <div>
                <p className="text-blue-200">Progress</p>
                <div className="w-full bg-blue-900 rounded-full h-4 mt-2">
                  <div
                    className="bg-yellow-400 h-4 rounded-full"
                    style={{ width: `${userRank.progress_to_next_level}%` }}
                  ></div>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Chart */}
        <div className="bg-white rounded-lg shadow-lg p-8 mb-8">
          <h2 className="text-2xl font-bold text-gray-900 mb-6">Points Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <BarChart data={chartData}>
              <CartesianGrid strokeDasharray="3 3" />
              <XAxis dataKey="rank" />
              <YAxis />
              <Tooltip />
              <Legend />
              <Bar dataKey="points" fill="#6366f1" />
            </BarChart>
          </ResponsiveContainer>
        </div>

        {/* Leaderboard Table */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="px-8 py-6 bg-gradient-to-r from-purple-600 to-indigo-600">
            <h2 className="text-2xl font-bold text-white">Top Performers</h2>
          </div>
          
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-50 border-b-2 border-gray-200">
                <tr>
                  <th className="px-6 py-3 text-left text-gray-900 font-semibold">Rank</th>
                  <th className="px-6 py-3 text-left text-gray-900 font-semibold">Level</th>
                  <th className="px-6 py-3 text-left text-gray-900 font-semibold">Points</th>
                  <th className="px-6 py-3 text-left text-gray-900 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody>
                {leaderboard.map((item, idx) => (
                  <tr key={idx} className={idx % 2 === 0 ? 'bg-white' : 'bg-gray-50'}>
                    <td className="px-6 py-4 text-gray-900 font-bold">
                      {item.rank === 1 && '🥇'}
                      {item.rank === 2 && '🥈'}
                      {item.rank === 3 && '🥉'}
                      {item.rank > 3 && '#'}
                      {item.rank}
                    </td>
                    <td className="px-6 py-4 text-gray-700">Level {item.level}</td>
                    <td className="px-6 py-4 text-gray-900 font-semibold">{item.points}</td>
                    <td className="px-6 py-4">
                      <span className="bg-green-100 text-green-800 px-3 py-1 rounded-full text-sm font-medium">
                        Active
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  )
}

export default Leaderboard
