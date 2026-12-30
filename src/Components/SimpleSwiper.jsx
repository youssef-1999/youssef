import React from 'react'
import LogoLoop from './LogoLoop'
import { techLogos } from './TechLogos'
import { techIcons } from './techIcons'

const renderTech = ({ title }) => {
  const { icon: Icon, color } = techIcons[title]
  return (
    <span className="flex items-center gap-3 text-lg font-semibold text-soft">
      <Icon className="tech-icon" size={28} color={color} aria-hidden="true" />
      {title.replace(' (ES6+)', '')}
    </span>
  )
}

function SimpleSwiper() {
  return (
    <section className="relative border-y border-overlay/10 bg-overlay/[0.02] py-8">
      <LogoLoop
        logos={techLogos}
        renderItem={renderTech}
        speed={60}
        gap={56}
        fadeOut
        fadeOutColor="var(--ink)"
        pauseOnHover
        ariaLabel="Technologies I work with"
      />
    </section>
  )
}

export default SimpleSwiper
