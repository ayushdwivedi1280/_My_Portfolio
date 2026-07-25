"use client"
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export function RiversBackground() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return null

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-cyan-950">
      {/* Water flow gradient */}
      <div className="absolute inset-0 bg-gradient-to-b from-cyan-900 via-blue-900 to-indigo-950 opacity-80" />
      
      {/* Flow lines */}
      {[...Array(15)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute h-px bg-cyan-400/30 rounded-full"
          style={{
            width: Math.random() * 200 + 100 + 'px',
            left: '-20%',
            top: Math.random() * 100 + '%',
          }}
          animate={{
            x: ['0vw', '120vw'],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 10 + 15,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 10,
          }}
        />
      ))}
      
      {/* Subtle ripples */}
      {[...Array(10)].map((_, i) => (
        <motion.div
          key={`ripple-${i}`}
          className="absolute border border-cyan-300/20 rounded-full"
          style={{
            left: Math.random() * 100 + '%',
            top: Math.random() * 100 + '%',
          }}
          animate={{
            width: ['0px', '300px'],
            height: ['0px', '100px'],
            opacity: [1, 0],
          }}
          transition={{
            duration: Math.random() * 4 + 4,
            repeat: Infinity,
            ease: "easeOut",
            delay: Math.random() * 5,
          }}
        />
      ))}

      <div className="absolute inset-0 bg-black/40" />
    </div>
  )
}
