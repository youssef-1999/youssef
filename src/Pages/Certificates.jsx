import React from "react";
import { motion } from "framer-motion";
import { Award } from "lucide-react";

export default function Certificates() {
  const certificates = [
    {
      year: "2025",
      title: "Frontend Developer Intern",
      organization: "Echoes Travel Tech Studio",
      issuer: "Issued by: Cherif Badawi (Founder & Technical Lead)",
      description: [
        "Completed a 3-month intensive frontend internship program.",
        "Built real-world React applications with scalable architecture.",
        "Integrated REST APIs and handled client-side validation.",
        "Collaborated with backend engineers and UI/UX designers.",
      ],
    },
    {
      year: "2024",
      title: "Frontend Internship Certificate",
      organization: "Route Academy",
      issuer: "Route Front-End Training Program",
      description: [
        "Built responsive applications using React and TailwindCSS.",
        "Learned REST API integration with Axios.",
        "Focused on clean architecture and reusable components.",
      ],
    },
    {
      year: "2022",
      title: "Web Development Certificate",
      organization: "New Horizon",
      issuer: "New Horizon Training Center",
      description: [
        "Learned HTML, CSS, JavaScript, and jQuery deeply.",
        "Built multiple dynamic and responsive websites.",
        "Strengthened debugging and DOM manipulation skills.",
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
      <h2 className="text-4xl font-bold mb-10 text-center">
        Certificates Timeline
      </h2>

      <div className="relative pl-6 pr-4 space-y-12">
        
        {/* Animated Vertical Line */}
        <motion.div
          className="absolute left-[10px] top-0 w-[2px] h-full bg-indigo-500 origin-top"
          variants={lineVariants}
          initial="initial"
          whileInView="animate"
          viewport={{ once: false, amount: 0.4 }}
        />

        {certificates.map((cert, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: false, amount: 0.4 }}
            transition={{ duration: 0.6, delay: index * 0.15 }}
            className="relative"
          >
            {/* Timeline Dot */}
            <div className="absolute -left-[1px] top-6 w-5 h-5 bg-indigo-600 rounded-full flex items-center justify-center">
              <Award size={14} className="text-white" />
            </div>

            {/* Certificate Card */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5 }}
              className="bg-white/80 dark:bg-slate-800/80 backdrop-blur-md p-6 rounded-xl 
                         shadow-[0_6px_15px_rgba(0,0,0,0.08)]
                         hover:shadow-xl transition-shadow ml-8"
            >
              <p className="text-lg font-bold text-indigo-600 mb-1">
                {cert.year}
              </p>

              <h3 className="text-lg font-semibold text-slate-900 dark:text-slate-100">
                {cert.title}
              </h3>

              <p className="text-sm text-slate-500 dark:text-slate-400">
                {cert.organization}
              </p>

              <p className="text-xs text-slate-400 italic mt-1 mb-3">
                {cert.issuer}
              </p>

              <ul className="text-sm text-slate-700 dark:text-slate-300 
                              space-y-1 list-disc list-inside leading-relaxed">
                {cert.description.map((point, idx) => (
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
