import { Mail, Linkedin, Github, Send, Youtube } from "lucide-react";
import ReviewForm from "../Components/ReviewForm";

export default function Contact() {
  return (
    <div className="bg-ink-2 text-gray-100">
    <ReviewForm/>
    <section className="relative py-24 overflow-hidden">
      
      {/* Background Glow */}
      <div className="absolute inset-0 bg-gradient-to-tr from-indigo-600/10 via-pink-500/5 to-transparent pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-6 text-center">
        
        {/* Title */}
        <h2 className="text-4xl md:text-5xl font-bold tracking-tight">
          Let’s <span className="text-indigo-500">Work Together</span>
        </h2>

        {/* Subtitle */}
        <p className="mt-4 text-gray-300 max-w-2xl mx-auto text-lg leading-relaxed">
          I’m currently open to Full Stack Developer roles, freelance projects,
          and long-term collaborations. Let’s build something impactful.
        </p>

        {/* Buttons */}
        <div className="mt-12 flex flex-wrap justify-center gap-4">

          {/* Email */}
          <a
            href="https://mail.google.com/mail/?view=cm&fs=1&to=youssefabdelbaky4@gmail.com"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 px-6 py-3 rounded-full bg-indigo-600 
                       hover:bg-indigo-700 transition font-medium shadow-lg shadow-indigo-600/20"
          >
            <Mail size={18} />
            Email Me
          </a>

          {/* LinkedIn */}
          <a
            href="https://www.linkedin.com/in/youssefabdelbaky/"
            target="_blank"
            className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 
                       hover:bg-white/10 transition font-medium"
          >
            <Linkedin size={18} />
            LinkedIn
          </a>

          {/* GitHub */}
          <a
            href="https://github.com/youssef-1999"
            target="_blank"
            className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 
                       hover:bg-white/10 transition font-medium"
          >
            <Github size={18} />
            GitHub
          </a>

          {/* TikTok */}
          <a
            href="https://www.tiktok.com/@youssefabdelbaky0"
            target="_blank"
            className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 
                       hover:bg-white/10 transition font-medium"
          >
            <Send size={18} />
            TikTok
          </a>
          <a
            href="https://www.youtube.com/@youssefdeveloper"
            target="_blank"
            className="flex items-center gap-2 px-6 py-3 rounded-full border border-white/20 
                       hover:bg-white/10 transition font-medium"
          >
            <Youtube size={18} />
            YouTube
          </a>
        </div>

        {/* Footer Line */}
        <p className="mt-12 text-sm text-gray-500">
          © {new Date().getFullYear()} Youssef Abdelbaky — FullStack Developer
        </p>
      </div>
    </section>
    </div>
  );
}
