import React from "react";
import { Link } from "react-router-dom";
import SplitText from "./SplitText";
import TextType from "./TextType";
import GradientText from "./GradientText";
import BgVideo from "./BgVideo";

function Bio() {
  const handleAnimationComplete = () => {
    console.log("All letters have animated!");
  };

  return (
    <div className="relative min-h-screen flex flex-col items-center justify-center px-4 md:px-0 text-white">
      
      {/* 3D Background */}
      <BgVideo />

      {/* Overlay content */}
      <GradientText
        colors={["#ffaa40", "#9c40ff", "#ffaa40"]}
        animationSpeed={8}
        className="text-3xl md:text-5xl font-extrabold tracking-tight z-10 relative"
      >
        Hello! I'm Youssef Abd El Baki
      </GradientText>

      <SplitText
        text="Transforming Ideas Into Stunning Digital Experiences That Drive Results"
        className="text-2xl md:text-4xl font-semibold tracking-tight mt-4 z-10 relative"
        delay={100}
        duration={0.6}
        ease="power3.out"
        splitType="chars"
        from={{ opacity: 0, y: 40 }}
        to={{ opacity: 1, y: 0 }}
        threshold={0.1}
        rootMargin="-100px"
        textAlign="center"
        onLetterAnimationComplete={handleAnimationComplete}
      />

      <p className="text-lg md:text-xl mt-6 text-gray-300 z-10 relative">
        <TextType
          text={[
            "FullStack React | Angular | Laravel  | PHP Developer",
            "Computer Engineer",
            "Software Engineer",
            "Network Engineer",
          ]}
          typingSpeed={75}
          pauseDuration={1500}
          showCursor={true}
          cursorCharacter="|"
        />
      </p>

      {/* Buttons */}
      <div className="mt-12 flex flex-col sm:flex-row justify-center gap-8 z-10 relative">
        
        {/* Let's Work Together */}
        <a
          href="tel:+201123683549"
          className="group relative px-12 py-5 text-white font-medium text-lg tracking-wide
                     before:absolute before:inset-0 before:rounded-full 
                     before:bg-gradient-to-r before:from-purple-600 before:to-pink-600 
                     before:scale-0 before:origin-center before:transition-transform before:duration-500
                     before:group-hover:scale-100
                     after:absolute after:inset-0 after:rounded-full rounded-full
                     after:transition-colors after:duration-500
                     hover:text-white
                     overflow-hidden"
        >
          <span className="relative z-10">Call me Now</span>
          <div className="absolute top-0 left-0 w-full h-full bg-gradient-to-r from-purple-600 to-pink-600 
                          -translate-x-full group-hover:translate-x-0 transition-transform duration-700 ease-out" />
        </a>

        {/* View Projects */}
        <a
          href="#projects"
          className="px-12 py-5 text-white font-medium text-lg tracking-wide border border-white/30 
                     rounded-full hover:bg-white/10 backdrop-blur-sm transition-all duration-400
                     hover:border-white/60 hover:shadow-xl hover:shadow-white/5"
        >
          View Projects
        </a>
      </div>
    </div>
  );
}

export default Bio;
