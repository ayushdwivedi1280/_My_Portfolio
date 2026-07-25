"use client"
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export function DataNetworkBackground({ accentClass }: { accentClass: string }) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  if (!mounted) return null

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-zinc-950">
      {/* Background Gradient Mesh */}
      <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
        <div className="absolute top-0 -left-1/4 w-[1000px] h-[1000px] bg-cyan-600/30 rounded-full blur-[120px] mix-blend-screen" />
        <div className="absolute bottom-0 -right-1/4 w-[800px] h-[800px] bg-purple-600/30 rounded-full blur-[120px] mix-blend-screen" />
      </div>

      <div className="absolute inset-0 z-0 bg-zinc-950/70 backdrop-blur-[2px]" />

      {/* Floating Particles */}
      {[...Array(40)].map((_, i) => (
        <motion.div
          key={i}
          className={`absolute rounded-full ${accentClass}`}
          style={{
            width: Math.random() * 4 + 2 + 'px',
            height: Math.random() * 4 + 2 + 'px',
            left: Math.random() * 100 + '%',
            top: Math.random() * 100 + '%',
          }}
          animate={{
            y: [0, Math.random() * -200 - 100],
            x: [0, (Math.random() - 0.5) * 150],
            opacity: [0, Math.random() * 0.8 + 0.2, 0],
            scale: [0, Math.random() + 0.5, 0]
          }}
          transition={{
            duration: Math.random() * 10 + 10,
            repeat: Infinity,
            ease: "linear",
            delay: Math.random() * 5,
          }}
        />
      ))}
    </div>
  )
}
