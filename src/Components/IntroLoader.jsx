import React from "react";
import { motion } from "framer-motion";

// Sunset gradient used to fill the letters
const GRADIENT =
  "linear-gradient(180deg, #ffb347 0%, #ff6a3d 25%, #ff3d8b 50%, #b43dff 75%, #3d7bff 100%)";

const FILL_DURATION = 0.95; // seconds for the colors to fill the letters

const letterBase =
  "block font-black italic leading-none tracking-tighter select-none px-[0.12em] " +
  "text-[34vw] sm:text-[26vw] md:text-[20rem]";

function IntroLoader() {
  return (
    <motion.div
      className="fixed inset-0 z-[100] grid place-items-center bg-ink overflow-hidden"
      initial={{ opacity: 1 }}
      animate={{ opacity: [1, 1, 0] }}
      transition={{ duration: 1.5, times: [0, 0.8, 1], ease: "easeInOut" }}
      aria-label="Loading"
      role="status"
    >
      {/* Soft background glow */}
      <motion.div
        aria-hidden="true"
        className="absolute w-[70vmin] h-[70vmin] rounded-full blur-3xl"
        style={{ background: "radial-gradient(circle, rgba(255,61,139,0.35), rgba(180,61,255,0.15) 50%, transparent 70%)" }}
        initial={{ opacity: 0, scale: 0.6 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: FILL_DURATION, ease: "easeOut" }}
      />

      <div className="relative flex flex-col items-center">
        <motion.div
          className="relative"
          initial={{ scale: 0.92 }}
          animate={{ scale: [0.92, 1, 1.04] }}
          transition={{ duration: 1.4, times: [0, 0.75, 1], ease: "easeOut" }}
        >
          {/* Outline (empty letters) */}
          <span
            className={letterBase}
            style={{ color: "transparent", WebkitTextStroke: "2px rgba(255,255,255,0.18)" }}
          >
            YA
          </span>

          {/* Gradient fill rising from the bottom */}
          <motion.span
            aria-hidden="true"
            className={`${letterBase} absolute inset-0`}
            style={{
              backgroundImage: GRADIENT,
              WebkitBackgroundClip: "text",
              backgroundClip: "text",
              color: "transparent",
              filter: "drop-shadow(0 0 30px rgba(255,61,139,0.35))",
            }}
            initial={{ clipPath: "inset(100% 0 0 0)" }}
            animate={{ clipPath: "inset(0% 0 0 0)" }}
            transition={{ duration: FILL_DURATION, ease: [0.65, 0, 0.35, 1], delay: 0.1 }}
          >
            YA
          </motion.span>
        </motion.div>

        {/* Name + progress bar */}
        <motion.p
          className="mt-2 text-xs sm:text-sm uppercase tracking-[0.5em] text-gray-400"
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.15, duration: 0.35 }}
        >
          Youssef Abd El Baky
        </motion.p>

        <div className="mt-6 h-[2px] w-40 sm:w-56 overflow-hidden rounded-full bg-white/10">
          <motion.div
            className="h-full origin-left"
            style={{ backgroundImage: "linear-gradient(90deg, #ffb347, #ff3d8b, #b43dff)" }}
            initial={{ scaleX: 0 }}
            animate={{ scaleX: 1 }}
            transition={{ duration: FILL_DURATION, ease: [0.65, 0, 0.35, 1], delay: 0.1 }}
          />
        </div>
      </div>
    </motion.div>
  );
}

export default IntroLoader;
