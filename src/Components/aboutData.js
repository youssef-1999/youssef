import { Code, Layers, Server, Palette, Wrench, Search } from "lucide-react";

// Content for the About section — edit your stats, skills and experience here.

export const stats = [
  { value: "5+", label: "Years of experience" },
  { value: "2", label: "Angular products owned end to end" },
  { value: "30+", label: "Projects built & deployed" },
  { value: "EN / AR", label: "Bilingual RTL-ready UIs" },
];

export const skills = [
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

export const experiences = [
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
