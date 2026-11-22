import { motion } from "framer-motion";
import { Mail, Phone } from "lucide-react";
import { FaLinkedinIn, FaGithub, FaTiktok, FaYoutube } from "react-icons/fa";

const links = [
  { label: "Email", href: "https://mail.google.com/mail/?view=cm&fs=1&to=youssefabdelbaky4@gmail.com", icon: Mail },
  { label: "Call", href: "tel:+201123683549", icon: Phone },
  { label: "LinkedIn", href: "https://www.linkedin.com/in/youssefabdelbaky/", icon: FaLinkedinIn },
  { label: "GitHub", href: "https://github.com/youssef-1999", icon: FaGithub },
  { label: "TikTok", href: "https://www.tiktok.com/@youssefabdelbaky0", icon: FaTiktok },
  { label: "YouTube", href: "https://www.youtube.com/@youssefdeveloper", icon: FaYoutube },
];

const container = {
  hidden: {},
  visible: { transition: { staggerChildren: 0.07, delayChildren: 0.4 } },
};

const item = {
  hidden: { opacity: 0, x: 16 },
  visible: { opacity: 1, x: 0, transition: { duration: 0.4, ease: [0.22, 1, 0.36, 1] } },
};

export default function SocialSidebar() {
  return (
    <motion.aside
      aria-label="Contact and social links"
      initial="hidden"
      animate="visible"
      variants={container}
      className="fixed z-40 right-5 bottom-6 md:right-6 md:bottom-auto md:top-1/2 md:-translate-y-1/2
                 flex flex-col items-center gap-3"
    >
      <ul
        className="flex flex-col items-center gap-1 md:gap-1.5 p-1 md:p-1.5 rounded-full
                   bg-neutral-950/70 backdrop-blur-xl border border-white/10
                   shadow-[0_8px_30px_rgba(0,0,0,0.35)]"
      >
        {links.map(({ label, href, icon: Icon }) => {
          const external = href.startsWith("http");
          return (
            <motion.li key={label} variants={item} className="relative group">
              <a
                href={href}
                aria-label={label}
                {...(external && { target: "_blank", rel: "noopener noreferrer" })}
                className="grid place-items-center w-8 h-8 md:w-10 md:h-10 rounded-full
                           text-gray-400 transition-all duration-300
                           hover:text-white hover:bg-indigo-600 hover:-translate-y-0.5
                           hover:shadow-[0_0_18px_rgba(99,102,241,0.55)]
                           focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-400"
              >
                <Icon className="w-[15px] h-[15px] md:w-[17px] md:h-[17px]" />
              </a>

              {/* Tooltip */}
              <span
                role="tooltip"
                className="pointer-events-none absolute right-full top-1/2 -translate-y-1/2 mr-3
                           whitespace-nowrap rounded-md bg-neutral-900 border border-white/10
                           px-2.5 py-1 text-xs font-medium text-white
                           opacity-0 translate-x-1 transition-all duration-200
                           group-hover:opacity-100 group-hover:translate-x-0
                           group-focus-within:opacity-100 group-focus-within:translate-x-0
                           hidden md:block"
              >
                {label}
              </span>
            </motion.li>
          );
        })}
      </ul>

      {/* Decorative vertical line (desktop) */}
      <motion.span
        variants={item}
        aria-hidden="true"
        className="hidden md:block w-px h-20 bg-gradient-to-b from-white/30 to-transparent"
      />
    </motion.aside>
  );
}
