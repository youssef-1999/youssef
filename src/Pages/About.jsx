import React from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  Languages,
  MapPin,
  Code,
  Download,
  ExternalLink,
} from "lucide-react";
import { stats, experiences } from "../Components/aboutData";
import Skills from "../Components/Skills";
import { CV_URL, CV_FILENAME } from "../Components/contact";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const SectionTitle = ({ icon: Icon, children }) => (
  <h3 className="flex items-center gap-3 text-2xl md:text-3xl font-bold text-content mb-8">
    <span className="grid place-items-center w-10 h-10 rounded-xl bg-indigo-500/15 text-accent-indigo">
      <Icon size={20} />
    </span>
    {children}
  </h3>
);

export default function About() {
  return (
    <section className="relative bg-ink-2 text-content py-24 px-6 overflow-hidden">
      <div className="pointer-events-none absolute top-0 right-0 w-[600px] h-[600px] rounded-full bg-indigo-600/10 blur-3xl" />

      <div className="relative max-w-6xl mx-auto">
        {/* Intro */}
        <motion.div
          variants={fadeUp}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.3 }}
          className="text-center max-w-3xl mx-auto"
        >
          <p className="text-accent-indigo font-medium tracking-widest uppercase text-sm mb-4">About Me</p>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            Senior <span className="text-indigo-500">Full Stack</span> Engineer
          </h2>
          <p className="mt-4 flex items-center justify-center gap-2 text-subtle">
            <MapPin size={16} /> Cairo, Egypt · Angular · React · React Native · TypeScript · Laravel · PHP
          </p>
          <p className="mt-8 text-soft text-lg leading-relaxed">
            I design, build, and ship production web applications end to end. I own two Angular admin
            dashboard products from architecture to delivery — including security-critical two-factor
            authentication, AI-powered features, and bilingual English/Arabic RTL design systems — and
            deliver complete client platforms independently, from requirements and UI through deployment,
            custom domains, and SEO.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href={CV_URL}
              download={CV_FILENAME}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-indigo-600 text-white hover:bg-indigo-500 font-medium transition"
            >
              <Download size={18} /> Download CV
            </a>
            <a
              href="https://www.linkedin.com/in/youssefabdelbaky"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-overlay/20 hover:border-indigo-400 hover:text-accent-indigo font-medium transition"
            >
              LinkedIn <ExternalLink size={16} />
            </a>
          </div>
        </motion.div>

        {/* Stats */}
        <div className="mt-16 grid grid-cols-2 lg:grid-cols-4 gap-4">
          {stats.map((s, i) => (
            <motion.div
              key={s.label}
              custom={i}
              variants={fadeUp}
              initial="hidden"
              whileInView="visible"
              viewport={{ once: true }}
              className="rounded-2xl border border-overlay/10 bg-surface/60 p-6 text-center"
            >
              <p className="text-3xl md:text-4xl font-bold text-accent-indigo">{s.value}</p>
              <p className="mt-2 text-sm text-subtle">{s.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Experience */}
        <div className="mt-24">
          <SectionTitle icon={Briefcase}>Professional Experience</SectionTitle>
          <ol className="relative border-l border-overlay/10 ml-3 space-y-10">
            {experiences.map((job, i) => (
              <motion.li
                key={job.period + job.company}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true, amount: 0.2 }}
                className="relative pl-8"
              >
                <span
                  className={`absolute -left-[7px] top-2 w-3.5 h-3.5 rounded-full ring-4 ring-ink-2 ${
                    i === 0 ? "bg-indigo-400 shadow-[0_0_12px_4px_rgba(99,102,241,0.6)]" : "bg-indigo-600"
                  }`}
                />
                <div className="rounded-2xl border border-overlay/10 bg-surface/60 p-6 hover:border-indigo-500/40 transition-colors">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="text-xl font-semibold">{job.title}</h4>
                      <p className="text-accent-indigo">
                        {job.url ? (
                          <a
                            href={job.url}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="inline-flex items-center gap-1.5 underline-offset-4 hover:underline"
                          >
                            {job.company} <ExternalLink size={14} />
                          </a>
                        ) : (
                          job.company
                        )}{" "}
                        <span className="text-faint">· {job.type}</span>
                      </p>
                      {job.companyNote && <p className="mt-1 text-sm text-subtle">{job.companyNote}</p>}
                    </div>
                    <span className="text-sm text-subtle bg-overlay/5 px-3 py-1 rounded-full whitespace-nowrap">
                      {job.period}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2 text-soft text-sm md:text-base leading-relaxed">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {job.tags.map((t) => (
                      <span key={t} className="text-xs px-2.5 py-1 rounded-md bg-indigo-500/10 text-accent-indigo border border-indigo-500/20">
                        {t}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.li>
            ))}
          </ol>
        </div>

        {/* Skills */}
        <div className="mt-24">
          <SectionTitle icon={Code}>Core Technical Skills</SectionTitle>
          <Skills />
        </div>

        {/* Education & Languages */}
        <div className="mt-24 grid md:grid-cols-2 gap-5">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="rounded-2xl border border-overlay/10 bg-surface/60 p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <GraduationCap size={20} className="text-accent-indigo" />
              <h4 className="text-lg font-semibold">Education</h4>
            </div>
            <p className="font-medium">Bachelor of Computer Engineering</p>
            <p className="text-accent-indigo text-sm">Pharos University in Alexandria · 2017 – 2022</p>
            <p className="mt-3 text-sm text-subtle leading-relaxed">
              Grade: Very Good · Graduation project: Online Examination System using React.js
            </p>
            <div className="mt-5 border-t border-overlay/10 pt-5">
              <p className="font-medium">El Quds American School</p>
              <p className="text-accent-indigo text-sm">Alexandria, Egypt · 2009 – 2017</p>
              <p className="mt-2 text-sm text-subtle">GPA: 3.9</p>
            </div>
          </motion.div>

          <motion.div
            custom={1}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="rounded-2xl border border-overlay/10 bg-surface/60 p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <Languages size={20} className="text-accent-indigo" />
              <h4 className="text-lg font-semibold">Languages</h4>
            </div>
            <ul className="space-y-3 text-sm">
              {[
                ["Arabic", "Native", "w-full"],
                ["English", "Fluent", "w-5/6"],
                ["Spanish", "Basic", "w-1/4"],
              ].map(([lang, level, width]) => (
                <li key={lang}>
                  <div className="flex justify-between mb-1">
                    <span>{lang}</span>
                    <span className="text-subtle">{level}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-overlay/10">
                    <div className={`h-full rounded-full bg-indigo-500 ${width}`} />
                  </div>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
