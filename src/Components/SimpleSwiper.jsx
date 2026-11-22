import React from 'react'
import LogoLoop from './LogoLoop'
import { techLogos } from './TechLogos'

function SimpleSwiper() {
  return (
     <section className="max-w-3xl mx-auto p-6 relative">
      <h2 className="text-4xl font-bold mb-8 text-center">
        Skills
      </h2>
       <LogoLoop
        logos={techLogos}
        speed={80}
        fadeOut
        fadeOutColor="#0b0b12"
        pauseOnHover
      />
      </section>
  )
}

export default SimpleSwiper