import React from 'react'
import video from './1208.mp4'
function BgVideo() {
  return (
   <div
      className="absolute inset-0 w-full h-full -z-10 "
    >
      <video
        src={video}
        autoPlay
        muted
        playsInline
        className="w-screen h-screen"
      />
    </div>
  )
}

export default BgVideo