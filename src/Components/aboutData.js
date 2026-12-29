import { Code, Layers, Server, Palette, Wrench, Search, Database } from "lucide-react";

// Content for the About section — edit your stats, skills and experience here.

export const stats = [
  { value: "5+", label: "Years of experience" },
  { value: "2", label: "Angular products owned end to end" },
  { value: "30+", label: "Projects built & deployed" },
  { value: "EN / AR", label: "Bilingual RTL-ready UIs" },
];

// Highlighted tiles at the top of the skills section (names must exist in techIcons.js)
export const coreStack = [
  "Angular", "React.js", "Next.js", "React Native", "TypeScript", "Laravel", "PHP", "Tailwind CSS",
];

// AI tools I use in daily development
export const aiTools = ["Claude", "ChatGPT", "Gemini"];

export const skills = [
  {
    icon: Code,
    title: "Frontend",
    items: ["TypeScript", "JavaScript (ES6+)", "Angular", "RxJS", "Reactive Forms", "React.js", "Next.js", "React Native", "Vite", "HTML5", "CSS3"],
  },
  {
    icon: Layers,
    title: "Architecture",
    items: ["Component-driven design", "State machines", "Modular features", "i18n & RTL systems", "SPA performance", "Data contracts"],
  },
  {
    icon: Server,
    title: "Backend & APIs",
    items: ["Laravel", "PHP", "Laravel Sanctum", "Firebase", "REST API design", "TOTP / Email OTP", "HMAC tokens"],
  },
  {
    icon: Palette,
    title: "UI & Motion",
    items: ["Tailwind CSS", "Material UI", "Bootstrap", "Flowbite", "Framer Motion", "Lenis", "Swiper", "i18next", "Responsive design", "Web accessibility"],
  },
  {
    icon: Database,
    title: "Forms & Data",
    items: ["React Hook Form", "Zod", "Formik", "Yup", "Axios", "React Router", "MUI DataGrid"],
  },
  {
    icon: Wrench,
    title: "DevOps & Tools",
    items: ["Git", "GitHub", "Bitbucket", "Vercel", "cPanel / Apache", "Hostinger", "DNS & custom domains", "Postman", "Jira", "Agile / Scrum", "Code review"],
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
    // Shown under the company name: about the company, not my own work
    companyNote: "The first team to launch Watch iT, delivering the first version of the streaming platform.",
    type: "Full-time · Remote",
    tags: ["Angular", "Next.js", "React", "TypeScript", "RxJS", "Tailwind CSS", "Laravel"],
    points: [
      "Own two Angular admin dashboard products end to end — Markat.co marketplace dashboard and Sahla shop management system — built on standalone components, OnPush change detection, and RxJS.",
      "Delivered the complete UI/UX and frontend for two Next.js e-commerce storefronts: PADI Gear (diving merchandise) and Otour (Omani perfumery, bilingual English/Arabic).",
      "Built the complete Next.js frontend for VID-YO, a bilingual platform for renting Arabic movies, series, and sports from multiple streaming services through one wallet.",
      "Resolved design and UI issues on Marah World, a bilingual Angular learning and entertainment platform for children.",
      "Architected mandatory two-factor authentication (TOTP and email OTP) with typed service methods, QR-code enrollment, and a discriminated-union UI state machine.",
      "Shipped AI-powered features, including asynchronous image enhancement with polling and Web Speech API voice input for product catalog forms.",
      "Established a bilingual English/Arabic, RTL-aware UI system using Tailwind logical properties and a flat-key i18n architecture shared across both products.",
      "Delivered feature modules for warehouses, geographic cascades, banners, collections, roles & permissions, and CMS settings — partnering with backend engineers on REST API data contracts.",
    ],
  },
  {
    period: "2023 – Present",
    title: "Founder & Full Stack Engineer",
    company: "Nelly & Joe",
    url: "https://pattron.shop/",
    type: "Own Product",
    tags: ["Next.js", "React", "REST API", "Kashier", "Hostinger", "i18n / RTL"],
    points: [
      "Founded pattron.shop to turn the hand-drawn work of my mother, pattern designer Nelly, into an online business that also serves sewing studios and clothing factories.",
      "Built the bilingual Arabic/English, RTL-aware Next.js storefront end to end, selling 260+ digital patterns with instant file delivery after payment.",
      "Built the admin dashboard that runs the store (products, collections, per-model pricing, and orders) and the customer area where buyers re-download their purchases.",
      "Integrated the Kashier payment gateway for card payments in EGP and USD, wired to order records and secure file delivery.",
      "Built a separate API backend for pricing and catalog data, and deployed the platform on Hostinger with its custom domain and DNS.",
      "Launched a custom-pattern service (send a design, get the pattern in 24 hours) and run the brand's social pages with an automated content pipeline.",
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
    period: "2022 – 2024",
    title: "Head of Systems Department (First Lieutenant)",
    company: "Egyptian Armed Forces",
    type: "Military Service",
    tags: ["Desktop Applications", "Programming", "Team Leadership"],
    points: [
      "Responsible for all desktop applications used across the division.",
      "Led the systems department for two years, in charge of all programming-related work.",
      "Received a certificate of appreciation for dedication and highly efficient performance.",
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

// Diplomas and training shown above the certificate images
export const training = [
  { title: "React Native Diploma", issuer: "Route" },
  { title: "Flutter Diploma", issuer: "Route" },
  {
    title: "ITIDA Gigs Freelancing Program",
    issuer: "3 months · Client communication, proposals, pricing, project management",
  },
  { title: "Certificate of Appreciation", issuer: "Egyptian Armed Forces · 2022 – 2024" },
];
