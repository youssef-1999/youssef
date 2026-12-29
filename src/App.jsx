import React, { lazy, Suspense, useEffect, useState } from "react";
import Navbar from "./Components/Navbar";
import IntroLoader from "./Components/IntroLoader";
import SimpleSwiper from "./Components/SimpleSwiper";
import SocialSidebar from "./Components/SocialSidebar";
// Loaded up front (not lazy) so the hero is ready the moment the intro ends
import Home from "./Pages/Home";

// Lazy imports
const About = lazy(() => import("./Pages/About"));
const Projects = lazy(() => import("./Pages/Projects"));
const Testimonials = lazy(() => import("./Pages/Testimonials"));
const Contact = lazy(() => import("./Pages/Contact"));
const ProfessionalCertificates = lazy(() =>
  import("./Pages/ProfessionalCertificates")
);

// Stable loader component
const SectionLoader = () => (
  <div className="flex justify-center items-center min-h-[120px]">
    <span className="animate-pulse text-gray-400 text-sm">Loading...</span>
  </div>
);
const INTRO_KEY = "introSeen";
const INTRO_MS = 1500;

// Play the intro once per visit, and never for people who prefer reduced motion
const shouldPlayIntro = () => {
  try {
    return (
      !sessionStorage.getItem(INTRO_KEY) &&
      !window.matchMedia("(prefers-reduced-motion: reduce)").matches
    );
  } catch {
    return false;
  }
};

const App = () => {
  const [showIntro, setShowIntro] = useState(shouldPlayIntro);

  useEffect(() => {
    if (!showIntro) return;
    const timer = setTimeout(() => {
      setShowIntro(false);
      try {
        sessionStorage.setItem(INTRO_KEY, "1");
      } catch {
        /* storage unavailable: the intro simply plays again next time */
      }
    }, INTRO_MS);
    return () => clearTimeout(timer);
  }, [showIntro]);

  // The page renders underneath the intro, so it is ready when the intro fades out
  return (
    <>
      {showIntro && <IntroLoader />}
     <div className="overflow-x-hidden">
      <Navbar />
      <SocialSidebar />

      <main className="relative z-10">

        <section id="home">
          <Home />
        </section>

        <SimpleSwiper/>
       

        <section id="about">
          <Suspense fallback={<SectionLoader />}>
            <About />
          </Suspense>
        </section>
        <section id="projects">
          <Suspense fallback={<SectionLoader />}>
            <Projects />
          </Suspense>
        </section>

        <section id="testimonials">
          <Suspense fallback={<SectionLoader />}>
            <Testimonials />
          </Suspense>
        </section>

       


        <section id="professionalcertificates">
          <Suspense fallback={<SectionLoader />}>
            <ProfessionalCertificates />
          </Suspense>
        </section>

        <section id="contact">
          <Suspense fallback={<SectionLoader />}>
            <Contact />
          </Suspense>
        </section>

      </main>
    </div>
    </>
  );
};

export default App;
