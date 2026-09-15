import React from "react";
import { motion } from "framer-motion";

// Stagger container for the cards
const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
      delayChildren: 0.3,
    },
  },
};

// Individual card animation
const cardVariants = {
  hidden: {
    opacity: 0,
    y: 80,
    scale: 0.9,
    rotateX: -10,
  },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    rotateX: 0,
    transition: {
      duration: 0.8,
      ease: [0.22, 1, 0.36, 1],
    },
  },
};

const testimonials = [
  {
    name: "Amr Megahed",
    role: "Coach Gym",
    text:'الموقع تحفه حرفيًا. انبهرت بالنتيجة لأنه فاقل من أربع أيام كان جاهز وغير كده عنده الفكرة جاهزة. كل اللي عليك تكلمه بس وهو بيظبط كل حاجة وكرييتف جدًا. بجد شغل الراجل ده عالي أوي ويارب أشوفك أكبر حد في مجالك ❤️❤️',
    image: "/images/captain_amr.jpg",
  },
  {
    name: "Akram Mohamed",
    role: "Coach Gym",
    text:'ماشاء الله بروفيشنل و احسن مما اتوقع و سهوله في السكرول و ترتيب للحجات مريح للعين بجد ماشاء الله عليك يا چو شغل عاااااالي ❤️❤️❤️❤️',
    image: "/images/akram.jpeg",
  },
  {
name:"Mariam Ahmed",
role:'Client',
text:`Teslm awi y joe👀🌸🌸Gamel awi walhi w To7fa 3ash bgddd`,
image:"/images/client.png"
  },
  {
    name: "Cherif Badawi",
    role: "Founder & Technical Lead, Echoes Travel Tech Studio",
    text: "Youssef was an outstanding Frontend Developer Intern at Echoes Travel Tech Studio from April to July 2025. He consistently demonstrated professionalism, creativity, and a strong understanding of frontend technologies. Youssef quickly mastered React, independently integrated backend APIs with minimal guidance, and delivered clean, responsive, accessible, and user-friendly interfaces. He collaborated seamlessly with the team, took initiative on projects, accepted feedback constructively, and showed a true passion for learning. We greatly appreciated his contributions and wish him all the best in his future career!",
    image: "/images/cherif.png", 
  },
  {
    name: "Captain Beko",
    role: "Coach Gym",
    text:'حبيبي يجو الشغل جامد جدا وانشاء الله هنكسر الدنيا تسلم علي الشغل ❤️‍🔥💪🏼',
    image: "/images/captain_beko.jpg",
  },

];

const Testimonials = () => {
  return (
    <section className="relative w-full py-24 px-6 md:px-12 lg:px-32 bg-black overflow-hidden">
      {/* Header Animation */}
      <motion.div
        initial={{ opacity: 0, y: -60 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.9, ease: "easeOut" }}
        className="text-center mb-20"
      >

        <h2 className="text-5xl md:text-6xl font-bold text-white tracking-tight">
          What Clients{" "}
          <span className="bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
            Say About Me
          </span>
        </h2>
        <p className="mt-6 text-gray-400 text-lg max-w-2xl mx-auto">
          Feedback from some amazing people I’ve had the pleasure to work with.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="visible"
        whileInView="visible"
        viewport={{ once: true, amount: 0.2, margin: "-100px" }}
        className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8 px-4 sm:px-0"
      >
        {testimonials.map((client, index) => (
          <motion.div
            key={index}
            variants={cardVariants}
            whileHover={{
              y: -12,
              scale: 1.05,
              rotateY: 5,
              rotateX: 5,
              boxShadow: "0 25px 50px -12px rgba(139, 92, 246, 0.4)",
              transition: { duration: 0.4 },
            }}
            className="bg-neutral-900/60 backdrop-blur-2xl rounded-2xl p-6 sm:p-8
                       flex flex-col items-center text-center
                       border border-white/10 hover:border-purple-500/30
                       transition-all duration-500 h-full cursor-pointer"
            style={{ transform: "perspective(1000px)" }}
          >
            <motion.img
              src={client.image}
              alt={client.name}
              className="w-20 h-20 sm:w-24 sm:h-24 rounded-full mb-6 object-cover border-4 border-purple-500/40 shadow-2xl"
              whileHover={{ scale: 1.15 }}
              transition={{ duration: 0.3 }}
              loading="lazy"
            />

            <p className="text-gray-300 text-sm sm:text-base lg:text-lg mb-6 leading-relaxed italic flex-grow">
              “{client.text}”
            </p>

            <div className="mt-auto">
              <h4 className="text-white font-bold text-lg sm:text-xl">{client.name}</h4>
              <span className="text-purple-400 text-xs sm:text-sm block mt-1 font-medium">
                {client.role}
              </span>
            </div>
          </motion.div>
        ))}
      </motion.div>
    </section>
  );
};

export default Testimonials;