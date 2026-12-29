import React from "react";
import Bio from "../Components/Bio";

const Home = () => {
  return (
    <div className="relative min-h-screen bg-ink overflow-hidden">
      <section className="relative z-30 min-h-screen flex items-center px-6 md:px-12 lg:pr-24">
        <div className="w-full max-w-7xl mx-auto">
          <Bio />
        </div>
      </section>
    </div>
  );
};

export default Home;
