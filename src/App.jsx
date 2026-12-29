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
const App = () => {
  const [showIntro, setShowIntro] = useState(true);
 useEffect(() => {
    const timer = setTimeout(() => {
      setShowIntro(false);
    }, 4000); 

    return () => clearTimeout(timer);
  }, []);
  return (
    <>{showIntro ? <IntroLoader /> : 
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
    </div>}
   
    </>
  );
};

export default App;
