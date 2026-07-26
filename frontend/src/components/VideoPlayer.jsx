import React, { useState, useEffect } from 'react'
import axios from 'axios'

const VideoPlayer = ({ videoId }) => {
  const [video, setVideo] = useState(null)
  const [progress, setProgress] = useState(0)
  const videoRef = React.useRef(null)

  useEffect(() => {
    const fetchVideo = async () => {
      try {
        const token = localStorage.getItem('access_token')
        const response = await axios.get(`/api/videos/${videoId}`, {
          headers: { Authorization: `Bearer ${token}` }
        })
        setVideo(response.data)
      } catch (error) {
        console.error('Error fetching video:', error)
      }
    }

    fetchVideo()
  }, [videoId])

  const handleTimeUpdate = async () => {
    if (!videoRef.current) return

    const currentTime = Math.floor(videoRef.current.currentTime)
    const duration = Math.floor(videoRef.current.duration)

    if (currentTime > progress) {
      setProgress(currentTime)
    }

    // Update progress every 30 seconds
    if (currentTime % 30 === 0) {
      try {
        const token = localStorage.getItem('access_token')
        await axios.post(
          `/api/videos/${videoId}/progress`,
          {
            watched_seconds: currentTime,
            completed: currentTime === duration
          },
          { headers: { Authorization: `Bearer ${token}` } }
        )
      } catch (error) {
        console.error('Error updating progress:', error)
      }
    }
  }

  if (!video) {
    return <div className="bg-gray-200 h-96 rounded animate-pulse"></div>
  }

  return (
    <div className="bg-black rounded-lg overflow-hidden">
      <video
        ref={videoRef}
        controls
        onTimeUpdate={handleTimeUpdate}
        className="w-full h-full"
        poster={video.thumbnail_url}
      >
        <source src={video.video_url} type="video/mp4" />
        Your browser does not support the video tag.
      </video>
      
      {/* Video Info */}
      <div className="bg-white p-6">
        <h2 className="text-2xl font-bold text-gray-900 mb-2">{video.title}</h2>
        <p className="text-gray-600 mb-4">{video.description}</p>
        <div className="flex justify-between text-sm text-gray-500">
          <span>👁️ {video.view_count} views</span>
          <span>⏱️ {Math.floor(video.duration_seconds / 60)} minutes</span>
          <span>📊 {Math.round((progress / video.duration_seconds) * 100)}% watched</span>
        </div>
      </div>
    </div>
  )
}

export default VideoPlayer
