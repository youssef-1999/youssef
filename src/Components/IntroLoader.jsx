import React from "react";

// Sunset gradient used to fill the letters
const GRADIENT =
  "linear-gradient(180deg, #ffb347 0%, #ff6a3d 25%, #ff3d8b 50%, #b43dff 75%, #3d7bff 100%)";

const letterBase =
  "block font-black italic leading-none tracking-tighter select-none px-[0.12em] " +
  "text-[34vw] sm:text-[26vw] md:text-[20rem]";

// Animated purely with CSS (see "Intro" in index.css) so it plays and clears itself
// even before JavaScript has loaded. public/intro.js skips it on repeat views.
function IntroLoader() {
  return (
    <div
      aria-hidden="true"
      className="intro pointer-events-none fixed inset-0 z-[100] grid place-items-center overflow-hidden bg-ink"
    >
      <div
        className="absolute h-[70vmin] w-[70vmin] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(255,61,139,0.35), rgba(180,61,255,0.15) 50%, transparent 70%)" }}
      />
      <div className="relative flex flex-col items-center">
        <div className="relative">
          <span className={letterBase} style={{ color: "transparent", WebkitTextStroke: "2px color-mix(in srgb, var(--overlay) 18%, transparent)" }}>
            YA
          </span>
          <span
            className={`intro-fill ${letterBase} absolute inset-0`}
            style={{ backgroundImage: GRADIENT, WebkitBackgroundClip: "text", backgroundClip: "text", color: "transparent" }}
          >
            YA
          </span>
        </div>
        <p className="mt-2 text-xs sm:text-sm uppercase tracking-[0.5em] text-subtle">Youssef Abd El Baky</p>
        <div className="mt-6 h-[2px] w-40 sm:w-56 overflow-hidden rounded-full bg-overlay/10">
          <div
            className="intro-bar h-full origin-left"
            style={{ backgroundImage: "linear-gradient(90deg, #ffb347, #ff3d8b, #b43dff)" }}
          />
        </div>
      </div>
    </div>
  );
}

export default IntroLoader;
