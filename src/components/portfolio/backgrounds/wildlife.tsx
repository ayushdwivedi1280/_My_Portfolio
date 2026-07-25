"use client"
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export function WildlifeBackground() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return null

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-[#1a1412]">
      <div className="absolute inset-0 bg-gradient-to-t from-orange-900/20 via-transparent to-transparent" />
      
      {/* Distant Birds */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute text-orange-200/30 text-xs"
          style={{
            left: '-10%',
            top: Math.random() * 30 + 10 + '%',
          }}
          animate={{
            x: ['0vw', '110vw'],
            y: [0, Math.random() * -50, 0],
          }}
          transition={{
            duration: Math.random() * 20 + 20,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 15,
          }}
        >
          <svg width="24" height="24" viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 14c-2.5-3-6-4-10-4 4 1 7.5 4 10 7 2.5-3 6-6 10-7-4 0-7.5 1-10 4z" />
          </svg>
        </motion.div>
      ))}

      {/* Floating Dust / Heat haze */}
      {[...Array(30)].map((_, i) => (
        <motion.div
          key={`dust-${i}`}
          className="absolute w-1 h-1 rounded-full bg-orange-300/40"
          style={{
            left: Math.random() * 100 + '%',
            bottom: Math.random() * 50 + '%',
          }}
          animate={{
            y: [0, -100],
            x: [0, (Math.random() - 0.5) * 50],
            opacity: [0, 0.5, 0]
          }}
          transition={{
            duration: Math.random() * 5 + 5,
            repeat: Infinity,
            ease: "easeOut",
            delay: Math.random() * 5,
          }}
        />
      ))}

      <div className="absolute inset-0 bg-black/50" />
    </div>
  )
}
