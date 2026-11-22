import React from 'react'
import video from './1208.mp4'

// Soft fade on every edge so the video's black frame melts into the page background
const edgeFade =
  'radial-gradient(ellipse 50% 50% at center, #000 25%, transparent 95%)'

function BgVideo() {
  return (
    <div
      className="absolute inset-0 w-full h-full -z-10 pointer-events-none"
      style={{ maskImage: edgeFade, WebkitMaskImage: edgeFade }}
    >
      <video
        src={video}
        autoPlay
        muted
        playsInline
        className="w-full h-full object-contain opacity-80"
      />
    </div>
  )
}

export default BgVideo
