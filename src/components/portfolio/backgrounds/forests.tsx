"use client"
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export function ForestsBackground() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return null

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-emerald-950">
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-900/50 to-black/80" />
      
      {/* Fireflies */}
      {[...Array(40)].map((_, i) => (
        <motion.div
          key={i}
          className="absolute w-2 h-2 rounded-full bg-lime-300 shadow-[0_0_15px_rgba(190,242,100,0.8)]"
          style={{
            left: Math.random() * 100 + '%',
            top: Math.random() * 100 + '%',
          }}
          animate={{
            x: [0, (Math.random() - 0.5) * 100, 0],
            y: [0, (Math.random() - 0.5) * 100, 0],
            opacity: [0, Math.random() * 0.8 + 0.2, 0],
            scale: [0, Math.random() + 0.5, 0]
          }}
          transition={{
            duration: Math.random() * 8 + 4,
            repeat: Infinity,
            ease: "easeInOut",
            delay: Math.random() * 5,
          }}
        />
      ))}
      
      <div className="absolute inset-0 bg-black/40" />
    </div>
  )
}
