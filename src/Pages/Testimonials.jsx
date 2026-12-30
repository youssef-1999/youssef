import React, { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Quote, ImageIcon, X } from "lucide-react";

const containerVariants = {
  hidden: {},
  visible: {
    transition: { staggerChildren: 0.12, delayChildren: 0.1 },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: [0.22, 1, 0.36, 1] },
  },
};

const featured = {
  name: "Cherif Badawi",
  role: "Founder & Technical Lead, Echoes Travel Tech Studio",
  text: "Youssef was an outstanding Frontend Developer Intern at Echoes Travel Tech Studio from April to July 2025. He consistently demonstrated professionalism, creativity, and a strong understanding of frontend technologies. Youssef quickly mastered React, independently integrated backend APIs with minimal guidance, and delivered clean, responsive, accessible, and user-friendly interfaces. He collaborated seamlessly with the team, took initiative on projects, accepted feedback constructively, and showed a true passion for learning. We greatly appreciated his contributions and wish him all the best in his future career!",
  image: "/images/clients/cherif.webp",
};

const testimonials = [
  {
    name: "Adham Elagouz",
    role: "Fitness Coach — Coach Adham",
    text: "الچو عامل شغل عالي اوي وبجد جامد اوي ❤️❤️❤️",
    screenshot: "/images/testimonials/adham.webp",
  },
  {
    name: "Mohamed",
    role: "Nakfeek Real Estate — KSA",
    text: "جاااامد اوي.. ماشاءالله ياصاحبي تسلم ايدك، بجد والله عالمي",
    screenshot: "/images/testimonials/mohamed-ksa.webp",
  },
  {
    name: "Amr Megahed",
    role: "Fitness Coach — Amr Gym",
    text: "الموقع تحفه حرفيًا. انبهرت بالنتيجة لأنه فاقل من أربع أيام كان جاهز وغير كده عنده الفكرة جاهزة. كل اللي عليك تكلمه بس وهو بيظبط كل حاجة وكرييتف جدًا. بجد شغل الراجل ده عالي أوي ويارب أشوفك أكبر حد في مجالك ❤️❤️",
    image: "/images/clients/captain_amr.webp",
  },
  {
    name: "Akram Mohamed",
    role: "Fitness Coach",
    text: "ماشاء الله بروفيشنل و احسن مما اتوقع و سهوله في السكرول و ترتيب للحجات مريح للعين بجد ماشاء الله عليك يا چو شغل عاااااالي ❤️❤️❤️❤️",
    image: "/images/clients/akram.webp",
  },
  {
    name: "Captain Beko",
    role: "Fitness Coach",
    text: "حبيبي يجو الشغل جامد جدا وانشاء الله هنكسر الدنيا تسلم علي الشغل ❤️‍🔥💪🏼",
    image: "/images/clients/captain_beko.webp",
  },
  {
    name: "Mariam Ahmed",
    role: "Client",
    text: "Teslm awi y joe 👀🌸🌸 Gamel awi walhi w To7fa 3ash bgddd",
    image: "/images/clients/client.webp",
  },
];

const Avatar = ({ src, name, size = "w-14 h-14" }) =>
  src ? (
    <img
      src={src}
      alt={name}
      loading="lazy"
      className={`${size} rounded-full object-cover ring-2 ring-purple-500/40 shrink-0`}
    />
  ) : (
    <span
      aria-hidden="true"
      className={`${size} rounded-full grid place-items-center shrink-0 ring-2 ring-purple-500/40
                  bg-linear-to-br from-purple-600 to-pink-600 text-white font-semibold`}
    >
      {name
        .split(" ")
        .map((w) => w[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()}
    </span>
  );

const ScreenshotModal = ({ item, onClose }) => {
  useEffect(() => {
    if (!item) return;
    const onKey = (e) => e.key === "Escape" && onClose();
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-100 bg-black/85 backdrop-blur-sm flex items-center justify-center p-4"
          role="dialog"
          aria-modal="true"
          aria-label={`Feedback from ${item.name}`}
        >
          <motion.div
            initial={{ scale: 0.92, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            exit={{ scale: 0.92, opacity: 0 }}
            transition={{ duration: 0.25 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-w-lg w-full"
          >
            <button
              onClick={onClose}
              aria-label="Close"
              className="absolute -top-12 right-0 w-10 h-10 grid place-items-center rounded-full bg-white/10 hover:bg-white/20 text-white cursor-pointer"
            >
              <X size={20} />
            </button>
            <img
              src={item.screenshot}
              alt={`Original feedback from ${item.name}`}
              className="w-full max-h-[80vh] object-contain rounded-2xl border border-white/10"
            />
            <p className="mt-3 text-center text-sm text-gray-400">
              {item.name} · {item.role}
            </p>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

const Testimonials = () => {
  const [screenshot, setScreenshot] = useState(null);

  return (
    <section className="relative w-full py-24 px-6 md:px-12 lg:px-24 bg-ink-2 overflow-hidden">
      {/* Ambient glow */}
      <div className="pointer-events-none absolute -top-40 left-1/2 -translate-x-1/2 w-[700px] h-[700px] rounded-full bg-purple-600/10 blur-3xl" />

      <motion.div
        initial={{ opacity: 0, y: -40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: "-100px" }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative text-center mb-16"
      >
        <h2 className="text-4xl md:text-6xl font-bold text-content tracking-tight">
          What Clients{" "}
          <span className="bg-linear-to-r from-accent-purple to-accent-pink bg-clip-text text-transparent">
            Say About Me
          </span>
        </h2>
        <p className="mt-6 text-subtle text-lg max-w-2xl mx-auto">
          Feedback from some amazing people I’ve had the pleasure to work with.
        </p>
      </motion.div>

      <motion.div
        variants={containerVariants}
        initial="hidden"
        whileInView="visible"
        viewport={{ once: true, amount: 0.15 }}
        className="relative max-w-6xl mx-auto space-y-8"
      >
        {/* Featured recommendation */}
        <motion.figure
          variants={cardVariants}
          className="relative rounded-3xl p-8 md:p-10 bg-linear-to-br from-purple-500/10 via-surface/80 to-pink-500/10
                     border border-overlay/10 backdrop-blur-xl"
        >
          <Quote className="absolute top-6 right-6 w-12 h-12 text-purple-500/20" />
          <blockquote className="text-content text-base md:text-lg leading-relaxed">
            “{featured.text}”
          </blockquote>
          <figcaption className="mt-8 flex items-center gap-4">
            <Avatar src={featured.image} name={featured.name} size="w-16 h-16" />
            <div>
              <p className="text-strong font-semibold text-lg">{featured.name}</p>
              <p className="text-accent-purple text-sm">{featured.role}</p>
            </div>
          </figcaption>
        </motion.figure>

        {/* Client quotes */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {testimonials.map((client) => (
            <motion.figure
              key={client.name}
              variants={cardVariants}
              whileHover={{ y: -6 }}
              transition={{ duration: 0.3 }}
              className="flex flex-col rounded-2xl p-6 bg-surface/60 backdrop-blur-xl
                         border border-overlay/10 hover:border-purple-500/40
                         hover:shadow-[0_20px_40px_-15px_rgba(139,92,246,0.35)] transition-colors"
            >
              <Quote className="w-7 h-7 text-accent-purple/60 mb-4" />
              <blockquote
                dir="auto"
                className="text-soft text-sm md:text-base leading-relaxed grow"
              >
                {client.text}
              </blockquote>
              <figcaption className="mt-6 pt-5 border-t border-overlay/10 flex items-center gap-3">
                <Avatar src={client.image} name={client.name} size="w-11 h-11" />
                <div className="min-w-0">
                  <p className="text-strong font-semibold truncate">{client.name}</p>
                  <p className="text-accent-purple text-xs truncate">{client.role}</p>
                </div>
                {client.screenshot && (
                  <button
                    onClick={() => setScreenshot(client)}
                    aria-label={`View original feedback from ${client.name}`}
                    title="View original"
                    className="ml-auto shrink-0 w-9 h-9 grid place-items-center rounded-full border border-overlay/10
                               text-subtle hover:text-strong hover:border-purple-400 transition-colors cursor-pointer"
                  >
                    <ImageIcon size={16} />
                  </button>
                )}
              </figcaption>
            </motion.figure>
          ))}
        </div>
      </motion.div>

      <ScreenshotModal item={screenshot} onClose={() => setScreenshot(null)} />
    </section>
  );
};

export default Testimonials;
