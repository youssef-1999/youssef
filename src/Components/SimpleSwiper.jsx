import React from 'react'
import LogoLoop from './LogoLoop'
import { techLogos } from './TechLogos'
import { techIcons } from './techIcons'

const renderTech = ({ title }) => {
  const { icon: Icon, color } = techIcons[title]
  return (
    <span className="flex items-center gap-3 text-lg font-semibold text-gray-300">
      <Icon size={28} color={color} aria-hidden="true" />
      {title.replace(' (ES6+)', '')}
    </span>
  )
}

function SimpleSwiper() {
  return (
    <section className="relative border-y border-white/10 bg-white/[0.02] py-8">
      <LogoLoop
        logos={techLogos}
        renderItem={renderTech}
        speed={60}
        gap={56}
        fadeOut
        fadeOutColor="#0b0b12"
        pauseOnHover
        ariaLabel="Technologies I work with"
      />
    </section>
  )
}

export default SimpleSwiper
