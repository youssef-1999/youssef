import React from "react";
import { motion } from "framer-motion";
import { Sparkles } from "lucide-react";
import { aiTools, coreStack, skills } from "./aboutData";
import { techIcons } from "./techIcons";

const reveal = (i) => ({
  initial: { opacity: 0, y: 24 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.5, delay: i * 0.05, ease: [0.22, 1, 0.36, 1] },
});

// Main technologies: large tiles that glow in their brand color
function CoreTile({ name, index }) {
  const { icon: Icon, color } = techIcons[name];
  return (
    <motion.li {...reveal(index)} style={{ "--brand": color }}>
      <div
        className="group relative flex h-full flex-col items-center gap-3 overflow-hidden rounded-2xl border border-overlay/10
                   bg-surface/60 px-2 py-6 transition duration-300 hover:-translate-y-1 hover:border-(--brand)"
      >
        <span
          aria-hidden="true"
          className="absolute -top-8 h-24 w-24 rounded-full bg-(--brand) opacity-20 blur-2xl transition-opacity duration-300 group-hover:opacity-45"
        />
        <Icon size={38} color={color} aria-hidden="true" className="tech-icon relative" />
        <span className="relative text-center text-sm font-semibold text-content">{name}</span>
      </div>
    </motion.li>
  );
}

function SkillChip({ name }) {
  const tech = techIcons[name];
  const Icon = tech?.icon;
  return (
    <li className="inline-flex items-center gap-2 rounded-lg border border-overlay/10 bg-overlay/5 px-3 py-1.5 text-sm text-content">
      {Icon && <Icon className="tech-icon" size={15} color={tech.color} aria-hidden="true" />}
      {name}
    </li>
  );
}

export default function Skills() {
  return (
    <>
      <ul className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-8 gap-3">
        {coreStack.map((name, i) => (
          <CoreTile key={name} name={name} index={i} />
        ))}
      </ul>

      {/* AI-assisted development */}
      <motion.div
        {...reveal(0)}
        className="mt-5 flex flex-col gap-5 rounded-2xl border border-pink-500/30 bg-linear-to-r from-indigo-500/10 to-pink-500/10 p-6
                   lg:flex-row lg:items-center lg:justify-between"
      >
        <div className="flex items-start gap-4">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-linear-to-br from-indigo-500 to-pink-500 text-white">
            <Sparkles size={19} />
          </span>
          <div>
            <h4 className="text-lg font-semibold">AI-Assisted Development</h4>
            <p className="mt-1 max-w-xl leading-relaxed text-soft">
              I use AI agents to ship faster, while I own the architecture, code review, and final quality.
            </p>
          </div>
        </div>
        <ul className="flex flex-wrap gap-2">
          {aiTools.map((name) => (
            <SkillChip key={name} name={name} />
          ))}
        </ul>
      </motion.div>

      <div className="mt-5 grid md:grid-cols-2 lg:grid-cols-3 gap-5">
        {skills.map(({ icon: Icon, title, items }, i) => (
          <motion.div
            key={title}
            {...reveal(i)}
            className="rounded-2xl border border-overlay/10 bg-surface/60 p-6 md:last:col-span-2 lg:last:col-span-3"
          >
            <div className="mb-5 flex items-center gap-3">
              <span className="grid h-10 w-10 shrink-0 place-items-center rounded-xl bg-linear-to-br from-indigo-500 to-pink-500 text-white">
                <Icon size={19} />
              </span>
              <h4 className="text-lg font-semibold">{title}</h4>
            </div>
            <ul className="flex flex-wrap gap-2">
              {items.map((item) => (
                <SkillChip key={item} name={item} />
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </>
  );
}
