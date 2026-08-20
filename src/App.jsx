import React, { lazy, Suspense, useEffect, useState } from "react";
import Navbar from "./Components/Navbar";
import IntroVideo from "./Components/IntroVideo";
import SimpleSwiper from "./Components/SimpleSwiper";
import BotpressChat from "./Components/BotpressChat";

// Lazy imports
const Home = lazy(() => import("./Pages/Home"));
const About = lazy(() => import("./Pages/About"));
const Projects = lazy(() => import("./Pages/Projects"));
const Testimonials = lazy(() => import("./Pages/Testimonials"));
const Certificates = lazy(() => import("./Pages/Certificates"));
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
    }, 5000); 

    return () => clearTimeout(timer);
  }, []);
  return (
    <>{showIntro ? <IntroVideo/> : 
     <div className="overflow-x-hidden">
      <Navbar />

      <main className="relative z-10">

        <section id="home">
          <Suspense fallback={<SectionLoader />}>
            <Home />
          </Suspense>
        </section>

        <SimpleSwiper/>
       

        <section id="about">
          <Suspense fallback={<SectionLoader />}>
            <About />
          </Suspense>
        </section>

        <section id="testimonials">
          <Suspense fallback={<SectionLoader />}>
            <Testimonials />
          </Suspense>
        </section>

        <section id="certificates">
          <Suspense fallback={<SectionLoader />}>
            <Certificates />
          </Suspense>
        </section>

        <section id="projects">
          <Suspense fallback={<SectionLoader />}>
            <Projects />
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
        <BotpressChat/>

      </main>
    </div>}
   
    </>
  );
};

export default App;
