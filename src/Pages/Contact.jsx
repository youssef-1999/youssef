import { Mail } from "lucide-react";
import ReviewForm from "../Components/ReviewForm";
import { EMAIL_URL, SOCIAL_LINKS, externalProps } from "../Components/contact";

export default function Contact() {
  return (
    <div className="bg-ink-2 text-content">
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
        <p className="mt-4 text-soft max-w-2xl mx-auto text-lg leading-relaxed">
          I’m currently open to Full Stack Developer roles, freelance projects,
          and long-term collaborations. Let’s build something impactful.
        </p>

        {/* Buttons */}
        <div className="mt-12 flex flex-wrap justify-center gap-4">

          {/* Email */}
          <a
            href={EMAIL_URL}
            {...externalProps(EMAIL_URL)}
            className="group flex items-center gap-2 px-6 py-3 rounded-full bg-indigo-600 
                       hover:bg-indigo-700 transition font-medium text-white shadow-lg shadow-indigo-600/20"
          >
            <Mail size={18} />
            Email Me
          </a>

          {/* Social links */}
          {SOCIAL_LINKS.map(({ label, href, icon: Icon }) => (
            <a
              key={label}
              href={href}
              {...externalProps(href)}
              className="flex items-center gap-2 px-6 py-3 rounded-full border border-overlay/20
                         hover:bg-overlay/10 transition font-medium"
            >
              <Icon size={18} />
              {label}
            </a>
          ))}
        </div>

        {/* Footer Line */}
        <p className="mt-12 text-sm text-faint">
          © <span suppressHydrationWarning>{new Date().getFullYear()}</span> Youssef Abd El Baky — Senior Full Stack Engineer
        </p>
      </div>
    </section>
    </div>
  );
}
