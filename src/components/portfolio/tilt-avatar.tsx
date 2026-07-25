"use client"
import React, { useRef } from "react"
import { motion, useMotionValue, useSpring, useTransform, useMotionTemplate } from "framer-motion"

interface TiltAvatarProps {
  children: React.ReactNode;
  className?: string;
  avatarShape?: string;
}

export function TiltAvatar({ children, className, avatarShape }: TiltAvatarProps) {
  const ref = useRef<HTMLDivElement>(null)

  const x = useMotionValue(0)
  const y = useMotionValue(0)

  const mouseXSpring = useSpring(x, { stiffness: 300, damping: 30 })
  const mouseYSpring = useSpring(y, { stiffness: 300, damping: 30 })

  const rotateX = useTransform(mouseYSpring, [-0.5, 0.5], ["15deg", "-15deg"])
  const rotateY = useTransform(mouseXSpring, [-0.5, 0.5], ["-15deg", "15deg"])

  // Glare effect based on mouse position
  const glareX = useTransform(mouseXSpring, [-0.5, 0.5], ["100%", "0%"])
  const glareY = useTransform(mouseYSpring, [-0.5, 0.5], ["100%", "0%"])
  const background = useMotionTemplate`radial-gradient(circle at ${glareX} ${glareY}, rgba(255,255,255,0.3) 0%, transparent 60%)`

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (!ref.current) return
    const rect = ref.current.getBoundingClientRect()
    const width = rect.width
    const height = rect.height
    const mouseX = e.clientX - rect.left
    const mouseY = e.clientY - rect.top
    const xPct = mouseX / width - 0.5
    const yPct = mouseY / height - 0.5
    x.set(xPct)
    y.set(yPct)
  }

  const handleMouseLeave = () => {
    x.set(0)
    y.set(0)
  }
  
  const getShapeStyle = (shape: string) => {
    switch (shape) {
      case 'square': return { borderRadius: '0' }
      case 'rounded-square': return { borderRadius: '1.5rem' }
      case 'blob': return { borderRadius: '40% 60% 70% 30% / 40% 50% 60% 50%' }
      case 'hexagon': return { clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)', borderRadius: '0' }
      case 'circle':
      default: return { borderRadius: '9999px' }
    }
  }

  return (
    <div 
      style={{ perspective: 1000 }} 
      className={`z-20 mb-8 cursor-pointer relative ${className}`}
    >
      <motion.div
        ref={ref}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        whileTap={{ scale: 0.95 }}
        style={{
          rotateX,
          rotateY,
          transformStyle: "preserve-3d",
          ...getShapeStyle(avatarShape || 'circle')
        }}
        className={`relative border-4 border-white/10 overflow-hidden shadow-[0_20px_40px_rgba(0,0,0,0.6)] bg-zinc-50 dark:bg-zinc-900 w-full h-full group transition-shadow duration-300 hover:shadow-[0_30px_60px_rgba(0,0,0,0.8)]`}
      >
        {/* Dynamic Glare Overlay */}
        <motion.div
          style={{ background }}
          className="pointer-events-none absolute inset-0 z-30 opacity-0 group-hover:opacity-100 transition-opacity duration-300"
        />
        
        {/* The actual image */}
        <div className="w-full h-full pointer-events-none relative z-10" style={{ transform: "translateZ(30px)" }}>
          {children}
        </div>
      </motion.div>
    </div>
  )
}
