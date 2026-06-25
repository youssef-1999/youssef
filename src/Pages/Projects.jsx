import React from "react";
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";
import { motion } from "framer-motion";
import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";
import { projects } from "../Components/Data";

const About = () => {
  return (
    <section className="relative w-full py-26 px-6 md:px-12 lg:px-32 overflow-hidden bg-black">
      <div className="relative z-10 max-w-7xl mx-auto">
        {/* Section Title */}
        <motion.div
          initial={{ opacity: 0, y: -50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-20"
        >
          <h2 className="text-5xl md:text-7xl font-bold text-white tracking-tight">
            Featured{" "}
            <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Projects
            </span>
          </h2>
          <p className="mt-4 text-lg text-gray-400 max-w-2xl mx-auto">
            Hand-crafted experiences built with modern technologies and obsessive attention to detail.
          </p>
        </motion.div>

        {/* Swiper Carousel */}
        <Swiper
          modules={[Navigation, Pagination, Autoplay]}
          spaceBetween={40}
          slidesPerView={1}
          centeredSlides={true}
          loop={true}
          autoplay={{ delay: 6000, disableOnInteraction: false }}
          navigation={{
            nextEl: ".swiper-button-next-custom",
            prevEl: ".swiper-button-prev-custom",
          }}
          pagination={false}
          breakpoints={{
            640: { slidesPerView: 1.2, spaceBetween: 20 },
            768: { slidesPerView: 2, spaceBetween: 30 },
            1024: { slidesPerView: 2.5, spaceBetween: 40 },
            1280: { slidesPerView: 3, spaceBetween: 50 },
          }}
          className="projects-swiper"
        >
          {projects.map((project, index) => (
            <SwiperSlide key={index}>
              <motion.div
                initial={{ opacity: 0, y: 50 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="group relative bg-neutral-900/50 backdrop-blur-xl rounded-2xl overflow-hidden border border-white/10 
                           transition-all duration-500 hover:border-white/30 hover:shadow-2xl hover:shadow-purple-500/10
                           hover:-translate-y-4"
              >
                {/* Image Container */}
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full md:h-80 object-contain transition-transform duration-700 group-hover:scale-110"
                    loading="lazy"
                  />
                </div>

                {/* Content */}
                <div className="p-8 md:p-10">
                  <h3 className="text-2xl md:text-3xl font-bold text-white mb-3">
                    {project.title}
                  </h3>
                  <p className="text-gray-300 text-base md:text-lg leading-relaxed mb-6 line-clamp-3">
                    {project.desc}
                  </p>

                  {/* Tech Tags */}
                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tags.map((tag, i) => (
                      <span
                        key={i}
                        className="px-4 py-2 bg-white/5 border border-white/10 rounded-full text-xs md:text-sm text-gray-300 
                                   backdrop-blur-sm hover:bg-white/10 transition-all duration-300"
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action Buttons */}
                  <div className="flex flex-wrap gap-4">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group/btn relative inline-flex items-center gap-2 px-6 py-3 bg-white text-black font-semibold rounded-full 
                                   overflow-hidden transition-all duration-300 hover:shadow-lg hover:shadow-white/20"
                      >
                        <span className="relative z-10">GitHub</span>
                        <svg className="w-5 h-5 relative z-10" fill="currentColor" viewBox="0 0 24 24">
                          <path d="M12 0c-6.626 0-12 5.373-12 12 0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23.957-.266 1.983-.399 3.003-.404 1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576 4.765-1.589 8.199-6.086 8.199-11.386 0-6.627-5.373-12-12-12z"/>
                        </svg>
                        <div className="absolute inset-0 bg-gradient-to-r from-purple-600 to-pink-600 translate-x-[-100%] group-hover/btn:translate-x-0 transition-transform duration-500" />
                      </a>
                    )}

                    {project.demo && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 px-6 py-3 border border-white/20 text-white font-semibold rounded-full 
                                   hover:bg-white/10 backdrop-blur-sm transition-all duration-300"
                      >
                        Live Demo →
                      </a>
                    )}
                  </div>
                </div>
              </motion.div>
            </SwiperSlide>
          ))}
        </Swiper>
<div className="swiper-button-prev-custom absolute left-6 top-1/2 -translate-y-1/2 z-20 cursor-pointer group">
  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md 
                  border border-white/20 transition-all duration-300 group-hover:bg-white/20 group-hover:scale-110">
    <svg
      className="w-5 h-5 text-white transition-transform duration-300 group-hover:-translate-x-1"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
    </svg>
  </div>
</div>

<div className="swiper-button-next-custom absolute right-6 top-1/2 -translate-y-1/2 z-20 cursor-pointer group">
  <div className="w-12 h-12 flex items-center justify-center rounded-full bg-white/10 backdrop-blur-md 
                  border border-white/20 transition-all duration-300 group-hover:bg-white/20 group-hover:scale-110">
    <svg
      className="w-5 h-5 text-white transition-transform duration-300 group-hover:translate-x-1"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      viewBox="0 0 24 24"
    >
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  </div>
</div>

      </div>

      {/* Custom CSS */}
      <style jsx global>{`
        .projects-swiper .swiper-pagination-bullet {
          background: white;
          opacity: 1;
          width: 12px;
          height: 12px;
          transition: all 0.3s ease;
          margin-top:20px
        }
        .projects-swiper .swiper-pagination-bullet-active {
          background: white;
          transform: scale(1.3);
          box-shadow: 0 0 15px rgba(255, 255, 255, 0.6);
        }
        .projects-swiper .swiper-slide {
          transition: transform 0.4s ease !important;
        }
      `}</style>
    </section>
  );
};

export default About;
