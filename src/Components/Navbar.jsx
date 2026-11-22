import React, { useState } from "react";
import { Link as ScrollLink } from "react-scroll";

function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);

  const menuItems = [
    { name: "Home", path: "home" },
    { name: "About", path: "about" },
    { name: "Projects", path: "projects" },
    { name: "Testimonials", path: "testimonials" },
    { name: "Professional Certificates", path: "professionalcertificates" },
    { name: "Contact", path: "contact" },
  ];

  return (
    <nav className="w-full flex justify-center px-4 py-4 fixed top-0 z-50">
      <div
        className="flex items-center border mx-4 max-md:w-full max-md:justify-between
        border-slate-700 px-6 py-4 rounded-full text-white text-sm
        backdrop-blur-md bg-black/30 shadow-xl transition"
      >
        {/* Logo */}
        <ScrollLink
          to="home"
          smooth={true}
          duration={500}
          aria-label="Youssef Abd El Baky – back to top"
          className="group mr-4 cursor-pointer flex items-center h-10 select-none"
        >
          <span
            className="text-[28px] font-black italic leading-none tracking-tighter pr-[0.12em]
                       bg-clip-text text-transparent
                       bg-[linear-gradient(180deg,#ffb347_0%,#ff6a3d_25%,#ff3d8b_50%,#b43dff_75%,#3d7bff_100%)]
                       drop-shadow-[0_0_10px_rgba(255,61,139,0.35)]
                       transition-all duration-300
                       group-hover:drop-shadow-[0_0_16px_rgba(255,61,139,0.7)] group-hover:scale-105"
          >
            YA
          </span>
        </ScrollLink>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8">
          {menuItems.map((item) => (
            <ScrollLink
              key={item.name}
              to={item.path}
              smooth={true}
              duration={500}
              className="relative overflow-hidden h-7 px-3 group transition-all duration-300 text-gray-300 hover:text-white cursor-pointer"
            >
              <span className="block group-hover:-translate-y-full transition-transform duration-300">
                {item.name}
              </span>
              <span className="absolute inset-0 flex items-center justify-center text-pink-400 translate-y-full group-hover:translate-y-0 transition-transform duration-300">
                {item.name}
              </span>
            </ScrollLink>
          ))}
        </div>

        {/* Desktop Buttons */}
        <div className="hidden ml-14 md:flex items-center gap-4">
          
          <a href="tel:+201123683549" className="bg-white hover:shadow-[0_0_30px_14px] shadow-[0_0_30px_7px] 
              hover:shadow-white/50 shadow-white/50 text-black px-4 py-2 rounded-full text-sm font-medium hover:bg-slate-100 transition duration-300">
            Contact
          </a>
          <a
  href="/Youssef_Abdel_Baky_Senior_Full_Stack_CV.pdf"
  download
  className="px-4 py-2 rounded-full border border-indigo-500 text-indigo-500 
             hover:bg-indigo-500 hover:text-white transition"
>
  Download CV
</a>

        </div>

        {/* Mobile Toggle */}
        <button
          onClick={() => setMobileOpen(!mobileOpen)}
          className="md:hidden text-gray-300"
        >
          <svg
            className="w-6 h-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            viewBox="0 0 24 24"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>

      {/* Mobile Menu */}
      {mobileOpen && (
        <div className="absolute top-24 left-0 bg-black/90 w-full flex flex-col items-center gap-4 py-6 text-base text-white">
          {menuItems.map((item) => (
            <ScrollLink
              key={item.name}
              to={item.path}
              smooth={true}
              duration={500}
              onClick={() => setMobileOpen(false)}
              className="hover:text-pink-400 transition font-medium cursor-pointer"
            >
              {item.name}
            </ScrollLink>
          ))}

         
          <a href="tel:+201123683549" className="bg-white hover:shadow-[0_0_30px_14px] shadow-[0_0_30px_7px] 
              hover:shadow-white/50 shadow-white/50 text-black px-4 py-2 rounded-full text-sm font-medium hover:bg-slate-100 transition duration-300">
            Contact
          </a>
          <a
  href="/Youssef_Abdel_Baky_Senior_Full_Stack_CV.pdf"
  download
  className="px-4 py-2 rounded-full border border-indigo-500 text-indigo-500 
             hover:bg-indigo-500 hover:text-white transition"
>
  Download CV
</a>

        </div>
      )}
    </nav>
  );
}

export default Navbar;
