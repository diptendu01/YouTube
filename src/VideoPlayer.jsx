import React from 'react'

const VideoPlayer = ({vid}) => {
  return (
    <div>
        <video controls autoPlay muted src={vid}></video>
        <h2 className="video-title">Now Playing</h2>
    </div>
  )
}

export default VideoPlayer