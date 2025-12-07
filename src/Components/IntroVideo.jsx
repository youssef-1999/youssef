import React from "react";

function IntroVideo() {
  return (
    <video
      src="/STG_flash.mp4"
      autoPlay
      muted
      playsInline
      className="w-screen min-h-screen"
    />
  );
}

export default IntroVideo;
