import React, { useEffect, useState } from 'react'
import video from './1208.mp4'

// Soft fade on every edge so the video's black frame melts into the page background
const edgeFade =
  'radial-gradient(ellipse 50% 50% at center, #000 25%, transparent 95%)'

function BgVideo() {
  // The video is large, so start it only after the page itself has finished loading
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const start = () => setReady(true)
    if (document.readyState === 'complete') {
      const timer = setTimeout(start, 0)
      return () => clearTimeout(timer)
    }
    window.addEventListener('load', start)
    return () => window.removeEventListener('load', start)
  }, [])

  return (
    <div
      aria-hidden="true"
      className="w-full max-w-xl mx-auto aspect-video lg:max-w-none lg:scale-110 pointer-events-none"
      style={{ maskImage: edgeFade, WebkitMaskImage: edgeFade }}
    >
      {ready && (
        <video src={video} autoPlay muted playsInline className="hero-video w-full h-full object-contain" />
      )}
    </div>
  )
}

export default BgVideo
