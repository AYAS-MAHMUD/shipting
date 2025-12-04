import React from 'react'
import { motion } from 'framer-motion'
const logos = [
  {
    name: 'Stripe',
    image:
      'https://images.unsplash.com/photo-1611162617474-5b21e879e113?w=200&h=80&fit=crop',
  },
  {
    name: 'Google',
    image:
      'https://images.unsplash.com/photo-1573804633927-bfcbcd909acd?w=200&h=80&fit=crop',
  },
  {
    name: 'Microsoft',
    image:
      'https://images.unsplash.com/photo-1633419461186-7d40a38105ec?w=200&h=80&fit=crop',
  },
  {
    name: 'Apple',
    image:
      'https://images.unsplash.com/photo-1621768216002-5ac171876625?w=200&h=80&fit=crop',
  },
  {
    name: 'Amazon',
    image:
      'https://images.unsplash.com/photo-1523474253046-8cd2748b5fd2?w=200&h=80&fit=crop',
  },
  {
    name: 'Meta',
    image:
      'https://images.unsplash.com/photo-1611162616305-c69b3fa7fbe0?w=200&h=80&fit=crop',
  },
  {
    name: 'Netflix',
    image:
      'https://images.unsplash.com/photo-1574375927938-d5a98e8ffe85?w=200&h=80&fit=crop',
  },
  {
    name: 'Tesla',
    image:
      'https://images.unsplash.com/photo-1560179707-f14e90ef3623?w=200&h=80&fit=crop',
  },
]
// Duplicate logos for seamless infinite scroll
const duplicatedLogos = [...logos, ...logos,...logos,...logos,...logos]
export function LogoScroll() {
  return (
    <div className="w-full overflow-hidden bg-white py-16">
      <div className="mx-auto max-w-7xl px-6">
        <h2 className="text-center text-sm font-semibold uppercase tracking-wider text-gray-500 mb-12">
          Trusted by industry leaders
        </h2>

        <div className="relative">
          {/* Gradient overlays for fade effect */}
          <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-white to-transparent z-10" />
          <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-white to-transparent z-10" />

          {/* Scrolling container */}
          <div className="flex overflow-hidden">
            <motion.div
              className="flex gap-16 items-center"
              animate={{
                x: [0, -50 + '%'],
              }}
              transition={{
                x: {
                  repeat: Infinity,
                  repeatType: 'loop',
                  duration: 25,
                  ease: 'linear',
                },
              }}
            >
              {duplicatedLogos.map((logo, index) => (
                <div
                  key={index}
                  className="flex-shrink-0 flex items-center justify-center"
                >
                  <img
                    src={logo.image}
                    alt={logo.name}
                    className="h-12 w-auto object-contain grayscale opacity-60 hover:grayscale-0 hover:opacity-100 transition-all duration-300"
                  />
                </div>
              ))}
            </motion.div>
          </div>
        </div>

      </div>
    </div>
  )
}
export default LogoScroll