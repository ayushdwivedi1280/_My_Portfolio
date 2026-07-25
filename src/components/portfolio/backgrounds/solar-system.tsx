"use client"
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export function SolarSystemBackground() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  if (!mounted) return null

  const planets = [
    { size: 8, distance: 100, speed: 8, color: 'bg-red-400' }, // Mercury
    { size: 12, distance: 160, speed: 12, color: 'bg-orange-300' }, // Venus
    { size: 14, distance: 230, speed: 18, color: 'bg-blue-400' }, // Earth
    { size: 10, distance: 290, speed: 24, color: 'bg-red-500' }, // Mars
    { size: 24, distance: 380, speed: 40, color: 'bg-orange-600' }, // Jupiter
    { size: 20, distance: 480, speed: 55, color: 'bg-yellow-200' }, // Saturn
    { size: 16, distance: 580, speed: 70, color: 'bg-cyan-300' }, // Uranus
    { size: 15, distance: 680, speed: 85, color: 'bg-blue-600' }, // Neptune
  ]

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-[#0a0a0f]">
      {/* Sun glow */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-32 h-32 bg-yellow-500/20 rounded-full blur-3xl mix-blend-screen" />
      
      {/* The Sun */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-24 h-24 rounded-full bg-gradient-to-br from-yellow-300 via-orange-500 to-red-600 shadow-[0_0_60px_rgba(255,165,0,0.6)]" />

      {/* Orbit Rings and Planets */}
      {planets.map((planet, i) => (
        <div key={i} className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2" style={{ width: planet.distance * 2, height: planet.distance * 2 }}>
          {/* Orbit Ring */}
          <div className="absolute inset-0 rounded-full border border-white/5" />
          
          {/* Planet Container for Rotation */}
          <motion.div 
            className="absolute inset-0"
            animate={{ rotate: 360 }}
            transition={{ duration: planet.speed, repeat: Infinity, ease: "linear" }}
          >
            {/* The Planet */}
            <div 
              className={`absolute top-0 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full ${planet.color} shadow-[0_0_10px_rgba(255,255,255,0.2)]`}
              style={{ width: planet.size, height: planet.size }}
            />
          </motion.div>
        </div>
      ))}

      {/* Deep Space Stars */}
      {[...Array(100)].map((_, i) => (
        <div
          key={`star-${i}`}
          className="absolute rounded-full bg-white/40"
          style={{
            width: Math.random() * 2 + 1 + 'px',
            height: Math.random() * 2 + 1 + 'px',
            left: Math.random() * 100 + '%',
            top: Math.random() * 100 + '%',
          }}
        />
      ))}

      {/* Dark overlay for text readability */}
      <div className="absolute inset-0 bg-black/40" />
    </div>
  )
}
