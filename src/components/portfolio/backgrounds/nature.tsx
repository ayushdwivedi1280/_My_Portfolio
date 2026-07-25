"use client"
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export function NatureBackground() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  if (!mounted) return null

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-[#0d1610]">
      {/* Earthy Gradients */}
      <div className="absolute inset-0 opacity-40">
        <div className="absolute -top-1/4 -left-1/4 w-full h-full bg-emerald-900/40 rounded-full blur-[100px]" />
        <div className="absolute -bottom-1/4 -right-1/4 w-full h-full bg-teal-900/30 rounded-full blur-[100px]" />
      </div>

      {/* Floating Leaves/Motes */}
      {[...Array(25)].map((_, i) => {
        const size = Math.random() * 15 + 10; // 10px to 25px
        return (
          <motion.div
            key={i}
            className="absolute bg-emerald-500/20 backdrop-blur-sm border border-emerald-400/30"
            style={{
              width: size + 'px',
              height: size * 1.5 + 'px', // Leaf shape ratio
              borderRadius: '0 50% 0 50%', // Leaf shape
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
            }}
            animate={{
              y: [0, Math.random() * 200 + 100],
              x: [0, (Math.random() - 0.5) * 100],
              rotate: [0, Math.random() * 360],
              opacity: [0, 0.8, 0],
            }}
            transition={{
              duration: Math.random() * 15 + 10,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 10,
            }}
          />
        )
      })}
      
      {/* Light rays */}
      <div className="absolute inset-0 bg-gradient-to-b from-emerald-900/10 to-transparent mix-blend-overlay" />
      <div className="absolute inset-0 bg-black/30" />
    </div>
  )
}
