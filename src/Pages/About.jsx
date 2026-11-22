import React from "react";
import { motion } from "framer-motion";
import {
  Briefcase,
  GraduationCap,
  Languages,
  MapPin,
  Code,
  Layers,
  Server,
  Palette,
  Wrench,
  Search,
  Download,
  ExternalLink,
} from "lucide-react";

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  visible: (i = 0) => ({
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

const stats = [
  { value: "5+", label: "Years of experience" },
  { value: "2", label: "Angular products owned end to end" },
  { value: "30+", label: "Projects built & deployed" },
  { value: "EN / AR", label: "Bilingual RTL-ready UIs" },
];

const skills = [
  {
    icon: Code,
    title: "Frontend",
    items: ["TypeScript", "JavaScript (ES6+)", "Angular", "RxJS", "React.js", "Vite", "HTML5", "CSS3"],
  },
  {
    icon: Layers,
    title: "Architecture",
    items: ["Component-driven design", "State machines", "Modular features", "i18n & RTL systems", "SPA performance"],
  },
  {
    icon: Server,
    title: "Backend & APIs",
    items: ["Laravel", "PHP", "Laravel Sanctum", "Firebase", "REST APIs", "TOTP / Email OTP"],
  },
  {
    icon: Palette,
    title: "UI & Motion",
    items: ["Tailwind CSS", "Material UI", "Bootstrap", "Framer Motion", "Lenis", "Swiper", "i18next"],
  },
  {
    icon: Wrench,
    title: "Forms, Data & Tools",
    items: ["React Hook Form", "Zod", "Formik", "Yup", "Axios", "Git", "Jira", "Postman", "Vercel", "cPanel"],
  },
  {
    icon: Search,
    title: "SEO",
    items: ["Technical SEO", "Open Graph", "Twitter Cards", "Canonical URLs", "Geo & locale metadata"],
  },
];

const experiences = [
  {
    period: "Feb 2026 – Present",
    title: "Senior Full Stack Engineer",
    company: "Pan Arab Media",
    type: "Full-time · Remote",
    tags: ["Angular", "TypeScript", "RxJS", "Tailwind CSS", "Laravel"],
    points: [
      "Own two Angular admin dashboard products end to end — Markat.co marketplace dashboard and Sahla shop management system — built on standalone components, OnPush change detection, and RxJS.",
      "Architected mandatory two-factor authentication (TOTP and email OTP) with typed service methods, QR-code enrollment, and a discriminated-union UI state machine.",
      "Shipped AI-powered features, including asynchronous image enhancement with polling and Web Speech API voice input for product catalog forms.",
      "Established a bilingual English/Arabic, RTL-aware UI system using Tailwind logical properties and a flat-key i18n architecture shared across both products.",
      "Delivered feature modules for warehouses, geographic cascades, banners, collections, roles & permissions, and CMS settings — partnering with backend engineers on REST API data contracts.",
    ],
  },
  {
    period: "Ongoing",
    title: "Freelance Full Stack Engineer",
    company: "Independent Client Projects",
    type: "Freelance",
    tags: ["React", "Vite", "Tailwind CSS", "Laravel", "i18next", "SEO"],
    points: [
      "Nakfeek Real Estate (Riyadh, KSA): rebuilt the company site from Wix as a bilingual React + Tailwind app with full RTL switching, then led the migration to Vercel with DNS cutover and technical SEO.",
      "Coach Adham: built an animated personal-brand site with a cinematic intro loader, Framer Motion, Lenis smooth scrolling, a before/after results slider, and WhatsApp booking.",
      "HeboMovers: built a full stack React + Laravel platform with secure authentication, a protected admin dashboard, review moderation, and production deployment on cPanel.",
      "Own the full client lifecycle: requirements, UI implementation, deployment, domains, and post-launch support.",
    ],
  },
  {
    period: "Apr 2025 – Jul 2025",
    title: "Frontend Developer",
    company: "Echoes Travel Agency",
    type: "Internship",
    tags: ["React", "TypeScript", "Material UI", "React Hook Form"],
    points: [
      "Developed a full travel booking platform with React and TypeScript, improving booking flow efficiency by 35%.",
      "Built dynamic forms with React Hook Form, Formik, and Yup, reducing user-side form errors by 40%.",
      "Integrated REST APIs with Axios and implemented MUI DataGrid for scalable data presentation.",
    ],
  },
  {
    period: "Dec 2023 – Jul 2024",
    title: "Frontend Developer Trainee",
    company: "Route",
    type: "Training",
    tags: ["React", "Tailwind CSS", "REST APIs"],
    points: [
      "Built responsive React and Tailwind CSS interfaces, increasing mobile engagement by 30%, with validated forms and optimized API handling.",
    ],
  },
  {
    period: "Feb 2022 – Aug 2022",
    title: "Frontend Developer Trainee",
    company: "New Horizon",
    type: "Training",
    tags: ["HTML", "CSS", "JavaScript", "React"],
    points: ["Developed interactive, responsive web applications with HTML, CSS, JavaScript, and React."],
  },
];

const SectionTitle = ({ icon: Icon, children }) => (
  <h3 className="flex items-center gap-3 text-2xl md:text-3xl font-bold text-gray-100 mb-8">
    <span className="grid place-items-center w-10 h-10 rounded-xl bg-indigo-500/15 text-indigo-400">
      <Icon size={20} />
    </span>
    {children}
  </h3>
);

export default function About() {
  return (
    <section className="relative bg-ink-2 text-gray-100 py-24 px-6 overflow-hidden">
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
          <p className="text-indigo-400 font-medium tracking-widest uppercase text-sm mb-4">About Me</p>
          <h2 className="text-4xl md:text-6xl font-bold tracking-tight">
            Senior <span className="text-indigo-500">Full Stack</span> Engineer
          </h2>
          <p className="mt-4 flex items-center justify-center gap-2 text-gray-400">
            <MapPin size={16} /> Cairo, Egypt · Angular · React · TypeScript · Laravel · PHP
          </p>
          <p className="mt-8 text-gray-300 text-lg leading-relaxed">
            I design, build, and ship production web applications end to end. I own two Angular admin
            dashboard products from architecture to delivery — including security-critical two-factor
            authentication, AI-powered features, and bilingual English/Arabic RTL design systems — and
            deliver complete client platforms independently, from requirements and UI through deployment,
            custom domains, and SEO.
          </p>
          <div className="mt-8 flex flex-wrap justify-center gap-4">
            <a
              href="/Youssef_Abdel_Baky_Senior_Full_Stack_CV.pdf"
              download
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full bg-indigo-600 hover:bg-indigo-500 font-medium transition"
            >
              <Download size={18} /> Download CV
            </a>
            <a
              href="https://www.linkedin.com/in/youssefabdelbaky"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 hover:border-indigo-400 hover:text-indigo-300 font-medium transition"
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
              className="rounded-2xl border border-white/10 bg-neutral-900/60 p-6 text-center"
            >
              <p className="text-3xl md:text-4xl font-bold text-indigo-400">{s.value}</p>
              <p className="mt-2 text-sm text-gray-400">{s.label}</p>
            </motion.div>
          ))}
        </div>

        {/* Experience */}
        <div className="mt-24">
          <SectionTitle icon={Briefcase}>Professional Experience</SectionTitle>
          <ol className="relative border-l border-white/10 ml-3 space-y-10">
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
                <div className="rounded-2xl border border-white/10 bg-neutral-900/60 p-6 hover:border-indigo-500/40 transition-colors">
                  <div className="flex flex-wrap items-start justify-between gap-2">
                    <div>
                      <h4 className="text-xl font-semibold">{job.title}</h4>
                      <p className="text-indigo-400">
                        {job.company} <span className="text-gray-500">· {job.type}</span>
                      </p>
                    </div>
                    <span className="text-sm text-gray-400 bg-white/5 px-3 py-1 rounded-full whitespace-nowrap">
                      {job.period}
                    </span>
                  </div>
                  <ul className="mt-4 space-y-2 text-gray-300 text-sm md:text-base leading-relaxed">
                    {job.points.map((p) => (
                      <li key={p} className="flex gap-3">
                        <span className="mt-2.5 w-1.5 h-1.5 rounded-full bg-indigo-500 shrink-0" />
                        {p}
                      </li>
                    ))}
                  </ul>
                  <div className="mt-5 flex flex-wrap gap-2">
                    {job.tags.map((t) => (
                      <span key={t} className="text-xs px-2.5 py-1 rounded-md bg-indigo-500/10 text-indigo-300 border border-indigo-500/20">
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
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
            {skills.map(({ icon: Icon, title, items }, i) => (
              <motion.div
                key={title}
                custom={i}
                variants={fadeUp}
                initial="hidden"
                whileInView="visible"
                viewport={{ once: true }}
                className="rounded-2xl border border-white/10 bg-neutral-900/60 p-6"
              >
                <div className="flex items-center gap-3 mb-4">
                  <Icon size={18} className="text-indigo-400" />
                  <h4 className="font-semibold">{title}</h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {items.map((item) => (
                    <span key={item} className="text-xs px-2.5 py-1 rounded-md bg-white/5 text-gray-300">
                      {item}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Education & Languages */}
        <div className="mt-24 grid md:grid-cols-2 gap-5">
          <motion.div
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="rounded-2xl border border-white/10 bg-neutral-900/60 p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <GraduationCap size={20} className="text-indigo-400" />
              <h4 className="text-lg font-semibold">Education</h4>
            </div>
            <p className="font-medium">Bachelor of Computer Engineering</p>
            <p className="text-indigo-400 text-sm">Pharos University in Alexandria · 2017 – 2022</p>
            <p className="mt-3 text-sm text-gray-400 leading-relaxed">
              Grade: Very Good · Graduation project: Online Examination System using React.js
            </p>
          </motion.div>

          <motion.div
            custom={1}
            variants={fadeUp}
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true }}
            className="rounded-2xl border border-white/10 bg-neutral-900/60 p-6"
          >
            <div className="flex items-center gap-3 mb-4">
              <Languages size={20} className="text-indigo-400" />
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
                    <span className="text-gray-400">{level}</span>
                  </div>
                  <div className="h-1.5 rounded-full bg-white/10">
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
