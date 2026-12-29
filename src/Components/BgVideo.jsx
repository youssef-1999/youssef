import React, { useEffect, useState } from 'react'
import video from './1208.mp4'

// Soft fade on every edge so the video's black frame melts into the page background
const edgeFade =
  'radial-gradient(ellipse 50% 50% at center, #000 25%, transparent 95%)'

function BgVideo() {
  // The video is large, so start it only after the page itself has finished loading
  const [ready, setReady] = useState(() => document.readyState === 'complete')

  useEffect(() => {
    if (ready) return
    const onLoad = () => setReady(true)
    window.addEventListener('load', onLoad)
    return () => window.removeEventListener('load', onLoad)
  }, [ready])

  return (
    <div
      aria-hidden="true"
      className="w-full max-w-xl mx-auto aspect-video lg:max-w-none lg:scale-110 pointer-events-none"
      style={{ maskImage: edgeFade, WebkitMaskImage: edgeFade }}
    >
      {ready && (
        <video src={video} autoPlay muted playsInline className="w-full h-full object-contain" />
      )}
    </div>
  )
}

export default BgVideo
