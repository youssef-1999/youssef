import { Mail, Phone } from "lucide-react";
import { FaLinkedinIn, FaGithub, FaTiktok, FaYoutube } from "react-icons/fa";

// Single source of truth for contact details — edit here and it updates everywhere.
export const EMAIL = "youssefabdelbaky4@gmail.com";
export const PHONE = "+201123683549";

export const EMAIL_URL = `https://mail.google.com/mail/?view=cm&fs=1&to=${EMAIL}`;
export const PHONE_URL = `tel:${PHONE}`;
export const CV_URL = "/Youssef_Abdel_Baky_Senior_Full_Stack_CV-updated.pdf";
// File name visitors get when they download the CV
export const CV_FILENAME = "Youssef_Abdel_Baky_Senior_Full_Stack_CV.pdf";

export const SOCIAL_LINKS = [
  { label: "LinkedIn", href: "https://www.linkedin.com/in/youssefabdelbaky/", icon: FaLinkedinIn },
  { label: "GitHub", href: "https://github.com/youssef-1999", icon: FaGithub },
  { label: "TikTok", href: "https://www.tiktok.com/@youssefabdelbaky0", icon: FaTiktok },
  { label: "YouTube", href: "https://www.youtube.com/@youssefdeveloper", icon: FaYoutube },
];

export const CONTACT_LINKS = [
  { label: "Email", href: EMAIL_URL, icon: Mail },
  { label: "Call", href: PHONE_URL, icon: Phone },
  ...SOCIAL_LINKS,
];

// Spread onto <a> tags that open another site in a new tab
export const externalProps = (href) =>
  href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {};
