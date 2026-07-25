"use client"
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'

export function MountainsBackground() {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])
  if (!mounted) return null

  return (
    <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none bg-sky-950">
      {/* Sun/Moon */}
      <div className="absolute top-20 right-20 w-32 h-32 bg-amber-500/20 rounded-full blur-2xl mix-blend-screen" />
      <div className="absolute top-24 right-24 w-24 h-24 bg-amber-400 rounded-full shadow-[0_0_50px_rgba(251,191,36,0.6)]" />

      {/* Back Mountain */}
      <motion.div 
        className="absolute -bottom-20 left-0 w-[150%] h-[50vh] bg-sky-900"
        style={{ clipPath: 'polygon(0% 100%, 20% 40%, 40% 100%, 60% 30%, 80% 100%, 100% 50%, 100% 100%)' }}
        animate={{ x: [0, -50, 0] }}
        transition={{ duration: 30, repeat: Infinity, ease: "easeInOut" }}
      />
      
      {/* Mid Mountain */}
      <motion.div 
        className="absolute -bottom-10 -left-20 w-[150%] h-[40vh] bg-indigo-900"
        style={{ clipPath: 'polygon(0% 100%, 15% 20%, 35% 100%, 55% 10%, 75% 100%, 100% 40%, 100% 100%)' }}
        animate={{ x: [0, 50, 0] }}
        transition={{ duration: 25, repeat: Infinity, ease: "easeInOut" }}
      />
      
      {/* Front Mountain */}
      <motion.div 
        className="absolute bottom-0 -left-10 w-[150%] h-[30vh] bg-zinc-900"
        style={{ clipPath: 'polygon(0% 100%, 10% 30%, 25% 100%, 45% 20%, 65% 100%, 85% 10%, 100% 100%)' }}
        animate={{ x: [0, -30, 0] }}
        transition={{ duration: 20, repeat: Infinity, ease: "easeInOut" }}
      />

      <div className="absolute inset-0 bg-black/40" />
    </div>
  )
}
