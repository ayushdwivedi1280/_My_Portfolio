"use client"
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export function GalaxyBackground() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  if (!mounted) return null

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-zinc-950">
      {/* Deep space gradient */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-[#1b0933] via-[#090a0f] to-black" />

      {/* Nebula clouds */}
      <motion.div 
        className="absolute -top-1/2 -left-1/2 w-[200%] h-[200%] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-purple-900/20 via-transparent to-transparent blur-3xl mix-blend-screen"
        animate={{ rotate: 360 }}
        transition={{ duration: 150, repeat: Infinity, ease: "linear" }}
      />
      <motion.div 
        className="absolute -top-1/2 -right-1/2 w-[200%] h-[200%] bg-[radial-gradient(circle_at_center,_var(--tw-gradient-stops))] from-blue-900/20 via-transparent to-transparent blur-3xl mix-blend-screen"
        animate={{ rotate: -360 }}
        transition={{ duration: 120, repeat: Infinity, ease: "linear" }}
      />

      {/* Stars */}
      {[...Array(150)].map((_, i) => {
        const size = Math.random() * 2 + 1;
        return (
          <motion.div
            key={i}
            className="absolute rounded-full bg-white"
            style={{
              width: size + 'px',
              height: size + 'px',
              left: Math.random() * 100 + '%',
              top: Math.random() * 100 + '%',
              opacity: Math.random() * 0.5 + 0.1
            }}
            animate={{
              opacity: [null, Math.random() * 0.8 + 0.2, Math.random() * 0.3],
              scale: [1, Math.random() * 1.5 + 1, 1]
            }}
            transition={{
              duration: Math.random() * 3 + 2,
              repeat: Infinity,
              ease: "easeInOut",
              delay: Math.random() * 5,
            }}
          />
        )
      })}

      {/* Shooting Stars */}
      {[...Array(5)].map((_, i) => (
        <motion.div
          key={`shooting-${i}`}
          className="absolute h-[2px] bg-gradient-to-r from-transparent via-cyan-100 to-transparent shadow-[0_0_10px_rgba(255,255,255,0.8)]"
          style={{
            width: Math.random() * 100 + 50 + 'px',
            left: Math.random() * 100 + '%',
            top: Math.random() * 100 + '%',
            rotate: '35deg',
          }}
          animate={{
            x: [0, 500],
            y: [0, 500],
            opacity: [0, 1, 0],
          }}
          transition={{
            duration: Math.random() * 1 + 0.8,
            repeat: Infinity,
            repeatDelay: Math.random() * 20 + 10,
            delay: Math.random() * 15,
            ease: 'linear'
          }}
        />
      ))}
    </div>
  )
}
