import React from "react";
import { motion } from "framer-motion";

export default function About() {
  const experiences = [
    {
      year: "2025",
      title: "Frontend Intern",
      company: "Echoes Travel Agency",
      description: [
        "Developed a complete travel agency platform using React, TypeScript, and Material UI.",
        "Created scalable dynamic forms using RHF, Formik, and Yup.",
        "Integrated MUI DataGrid with well-structured TypeScript models.",
        "Collaborated with senior devs using Git workflows and code reviews.",
      ],
    },
    {
      year: "2024",
      title: "Frontend Intern",
      company: "Route (Remote)",
      description: [
        "Built responsive UI using React, TailwindCSS, and Bootstrap.",
        "Integrated REST APIs using Axios with strong validation strategies.",
        "Enhanced UI consistency by creating reusable components.",
      ],
    },
    {
      year: "2022",
      title: "Frontend Intern",
      company: "New Horizon",
      description: [
        "Worked with HTML, CSS, JS, jQuery, and React to build interactive UIs.",
        "Improved UI performance and accessibility.",
        "Strengthened debugging and API integration experience.",
      ],
    },
  ];

  const lineVariants = {
    initial: { scaleY: 0 },
    animate: {
      scaleY: 1,
      transition: { duration: 1.2, ease: "easeOut" },
    },
  };

  return (
    <section className="max-w-3xl mx-auto p-6 relative">
      <h2 className="text-4xl font-bold mb-8 text-center">
        Work Experience Timeline
      </h2>

      {/* Timeline Wrapper */}
      <div className="relative pl-6 pr-4 space-y-12">

        {/* ✅ FIXED Animated Vertical Line */}
        <motion.div
          className="absolute left-[10px] top-0 w-[2px] h-full bg-indigo-500 origin-top"
          variants={lineVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: false, amount: 0.4 }}
        />

        {experiences.map((item, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.6, delay: index * 0.2 }}
            className="relative"
          >
            {/* Experience Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md p-5 rounded-xl 
                         shadow-[0_4px_12px_rgba(0,0,0,0.08)] 
                         hover:shadow-lg transition-shadow ml-8"
            >
              <p className="text-lg font-bold text-indigo-600">
                {item.year}
              </p>

              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                {item.title}
              </h3>

              <p className="text-sm text-slate-500 dark:text-slate-400 mb-3">
                {item.company}
              </p>

              <ul className="text-sm text-slate-700 dark:text-slate-300 space-y-1 list-disc list-inside leading-relaxed">
                {item.description.map((point, idx) => (
                  <li key={idx}>{point}</li>
                ))}
              </ul>
            </motion.div>
          </motion.div>
        ))}
      </div>
    </section>
  );
}
