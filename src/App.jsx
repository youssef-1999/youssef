import React from "react";
import Navbar from "./Components/Navbar";
import IntroLoader from "./Components/IntroLoader";
import SimpleSwiper from "./Components/SimpleSwiper";
import SocialSidebar from "./Components/SocialSidebar";
import Home from "./Pages/Home";
import About from "./Pages/About";
import Projects from "./Pages/Projects";
import Testimonials from "./Pages/Testimonials";
import ProfessionalCertificates from "./Pages/ProfessionalCertificates";
import Contact from "./Pages/Contact";

// Rendered to HTML at build time (see scripts/prerender.mjs), then hydrated in the browser.
// The first render must therefore not depend on window, document, or the current time.
const App = () => (
  <>
    <IntroLoader />
    <div className="overflow-x-hidden">
      <Navbar />
      <SocialSidebar />

      <main className="relative z-10">
        <section id="home">
          <Home />
        </section>
        <SimpleSwiper />
        <section id="about">
          <About />
        </section>
        <section id="projects">
          <Projects />
        </section>
        <section id="testimonials">
          <Testimonials />
        </section>
        <section id="professionalcertificates">
          <ProfessionalCertificates />
        </section>
        <section id="contact">
          <Contact />
        </section>
      </main>
    </div>
  </>
);

export default App;
