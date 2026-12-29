import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Award, GraduationCap, Network } from "lucide-react";
import { training } from "../Components/aboutData";

export default function ProfessionalCertificates() {
  const [selectedImage, setSelectedImage] = useState(null);

  const certifications = [
    {
      category: "Networking & Infrastructure",
      icon: <Network size={20} />,
      color: "text-blue-500",
      items: [
        {
          title: "CCNA Training (32 hours)",
          issuer: "Black Horse Courses",
          year: "2023",
          image: "/images/certificates/ccna.webp",
        },
        {
          title: "MCSA Training (32 hours)",
          issuer: "Black Horse Courses",
          year: "2023",
          image: "/images/certificates/mcsa.webp",
        },
        {
          title: "Cloud Course",
          issuer: "Black Horse Courses",
          year: "2025",
          image: "/images/certificates/cloud.webp",
        },
      ],
    },
    {
      category: "Frontend & Software",
      icon: <Award size={20} />,
      color: "text-indigo-500",
      items: [
        {
          title: "Frontend Internship",
          issuer: "Echoes Travel Tech Studio",
          year: "2025",
          image: "/images/certificates/echoes.webp",
        },
        {
          title: "Full Stack Web Development Diploma",
          issuer: "Route Academy",
          year: "2024",
          image: "/images/certificates/route.webp",
        },
      ],
    },
  ];

  return (
    <section className="bg-ink py-28 text-gray-100 relative">
      <div className="max-w-6xl mx-auto px-6">

        {/* Header */}
        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-4xl md:text-5xl font-bold text-center mb-6"
        >
          Professional <span className="text-indigo-500">Certifications</span>
        </motion.h2>

        <p className="text-gray-400 text-center max-w-2xl mx-auto mb-16 text-lg">
          Diplomas, training, and certificates in software development, networking,
          cloud, and military service.
        </p>

        <div className="space-y-16">

          {/* Diplomas & training (no certificate image) */}
          <div>
            <h3 className="mb-6 flex items-center gap-3 text-2xl font-semibold text-pink-400">
              <GraduationCap size={20} /> Diplomas & Training
            </h3>
            <ul className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {training.map(({ title, issuer }) => (
                <li key={title} className="rounded-xl border border-white/10 bg-neutral-900 p-5">
                  <p className="text-lg font-semibold">{title}</p>
                  <p className="mt-1 text-sm text-gray-400">{issuer}</p>
                </li>
              ))}
            </ul>
          </div>

          {certifications.map((group, i) => (
            <div key={i}>
              
              {/* Category Title */}
              <div className="flex items-center gap-3 mb-6">
                <span className={group.color}>{group.icon}</span>
                <h3 className={`text-2xl font-semibold ${group.color}`}>
                  {group.category}
                </h3>
              </div>

              {/* Cards with Images */}
              <div className="grid sm:grid-cols-2 md:grid-cols-3 gap-6">
                {group.items.map((cert, idx) => (
                  <motion.div
                    key={idx}
                    whileHover={{ scale: 1.03 }}
                    className="bg-neutral-900 border border-white/10 rounded-xl overflow-hidden shadow-lg 
                               hover:border-indigo-500/40 transition cursor-pointer"
                    onClick={() => setSelectedImage(cert.image)}
                  >
                    {/* Certificate Image */}
                    <img
                      src={cert.image}
                      alt={cert.title}
                      className="w-full h-40 object-cover"
                      loading="lazy"
                    />

                    {/* Details */}
                    <div className="p-4">
                      <h4 className="text-lg font-semibold">
                        {cert.title}
                      </h4>
                      <p className="text-sm text-gray-400">
                        {cert.issuer}
                      </p>
                      <p className="text-lg text-gray-500 mt-1">
                        {cert.year}
                      </p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>
          ))}

        </div>
      </div>

      {/* Modal Image Viewer */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            className="fixed inset-0 bg-black/90 z-50 flex items-center justify-center p-4"
            onClick={() => setSelectedImage(null)}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <motion.img
              src={selectedImage}
              className="max-w-4xl max-h-[90vh] rounded-xl shadow-2xl"
              initial={{ scale: 0.8 }}
              animate={{ scale: 1 }}
              exit={{ scale: 0.8 }}
              onClick={(e) => e.stopPropagation()}
            />
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
