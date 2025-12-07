import React from "react";
import Bio from "../Components/Bio";

const Home = () => {
  return (
    <div className="relative min-h-screen bg-black overflow-hidden">

      <section className="relative z-30 min-h-screen flex items-center justify-center px-6  ">
        <div className="max-w-4xl mx-auto text-center">
          <Bio />
        </div>
      </section>

    </div>
  );
};

export default Home;
