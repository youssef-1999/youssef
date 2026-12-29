import React from "react";
import { Mail, Download } from "lucide-react";
import SplitText from "./SplitText";
import TextType from "./TextType";
import GradientText from "./GradientText";
import BgVideo from "./BgVideo";
import { EMAIL_URL, CV_URL, CV_FILENAME, externalProps } from "./contact";

// Kept outside the component so the typing animation gets a stable array
const ROLES = [
  "Angular, React & Next.js",
  "React Native Developer",
  "UI/UX-focused frontend",
  "Laravel & REST APIs",
  "Founder of Pattron.shop",
];

function Bio() {
  return (
    <div className="grid lg:grid-cols-[1.1fr_1fr] items-center gap-8 lg:gap-10 pt-32 pb-16 lg:py-28 text-white">
      <div className="flex flex-col items-center text-center lg:items-start lg:text-left">
        <p className="inline-flex items-center gap-2.5 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-1.5 text-sm font-medium text-emerald-300">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75 motion-safe:animate-ping" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-emerald-400" />
          </span>
          Open to new opportunities
        </p>

        <h1 className="mt-6">
          <span className="block text-lg md:text-xl font-medium text-gray-300">Hi, I'm</span>
          <GradientText
            colors={["#ffaa40", "#ff3d8b", "#9c40ff", "#ffaa40"]}
            animationSpeed={8}
            className="mt-1 text-[7.8vw] sm:text-6xl lg:text-5xl xl:text-6xl tracking-tight leading-[1.15] whitespace-nowrap lg:mx-0"
          >
            <span className="block pb-[0.12em] font-extrabold">Youssef Abd El Baky</span>
          </GradientText>
          <span className="mt-2 block text-xl md:text-2xl font-semibold text-gray-100">
            Senior Full Stack Engineer
          </span>
        </h1>

        <SplitText
          text="I turn ideas into fast, beautiful products people enjoy using."
          className="mt-5 max-w-xl text-2xl md:text-3xl font-semibold tracking-tight leading-snug"
          delay={60}
          duration={0.6}
          ease="power3.out"
          splitType="words"
          from={{ opacity: 0, y: 24 }}
          to={{ opacity: 1, y: 0 }}
          threshold={0}
          rootMargin="0px"
          textAlign="inherit"
        />

        <p className="mt-4 max-w-xl text-base md:text-lg leading-relaxed text-gray-400">
          5+ years building online stores, dashboards, and bilingual English/Arabic platforms, from the
          first screen to launch. Recent work includes PADI Gear, Otour, and Markat.co.
        </p>

        <div className="mt-5 min-h-7 text-lg md:text-xl font-medium text-pink-300">
          <TextType text={ROLES} typingSpeed={55} pauseDuration={1800} showCursor cursorCharacter="|" />
        </div>

        <div className="mt-8 flex flex-col sm:flex-row items-stretch sm:items-center w-52 sm:w-auto gap-3 sm:gap-4">
          <a
            href={EMAIL_URL}
            {...externalProps(EMAIL_URL)}
            className="inline-flex items-center justify-center gap-2 rounded-full bg-linear-to-r from-purple-600 to-pink-600 px-7 lg:px-5 xl:px-7 py-3.5 whitespace-nowrap
                       font-semibold shadow-lg shadow-pink-600/25 transition hover:-translate-y-0.5 hover:shadow-pink-600/50"
          >
            <Mail size={18} /> Hire Me
          </a>
          <a
            href="#projects"
            className="inline-flex items-center justify-center rounded-full border border-white/30 px-7 lg:px-5 xl:px-7 py-3.5 whitespace-nowrap font-semibold transition
                       hover:border-white/60 hover:bg-white/10"
          >
            View Projects
          </a>
          <a
            href={CV_URL}
            download={CV_FILENAME}
            className="inline-flex items-center justify-center gap-2 px-4 lg:px-2 xl:px-4 py-3.5 whitespace-nowrap font-semibold text-gray-300 transition hover:text-white"
          >
            <Download size={18} /> Download CV
          </a>
        </div>
      </div>

      <BgVideo />
    </div>
  );
}

export default Bio;
