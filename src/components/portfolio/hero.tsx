"use client"
import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { buttonVariants } from '@/components/ui/button'
import { Download, ArrowRight, Code } from 'lucide-react'
import { FaGithub, FaLinkedin } from 'react-icons/fa'
import Link from 'next/link'

interface HeroProps {
  data: {
    greeting: string;
    name: string;
    roles: string[];
    resume_url: string;
    avatar_url?: string;
    avatar_size?: string;
    avatar_fit?: string;
    socials?: {
      github?: string;
      linkedin?: string;
      leetcode?: string;
    };
    theme?: {
      hero_bg_image?: string;
      particles_enabled?: boolean;
      theme_style?: string;
      accent_color?: string;
      avatar_x?: number;
      avatar_y?: number;
      avatar_shape?: string;
    } | null;
  } | null;
}

export function Hero({ data }: HeroProps) {
  const [mounted, setMounted] = useState(false)
  
  useEffect(() => {
    setMounted(true)
  }, [])

  if (!data) return null;

  // Determine size classes
  let sizeClass = "w-32 h-32 md:w-40 md:h-40"; // default (md)
  if (data.avatar_size === 'sm') sizeClass = "w-24 h-24 md:w-32 md:h-32";
  if (data.avatar_size === 'lg') sizeClass = "w-40 h-40 md:w-56 md:h-56";
  if (data.avatar_size === 'xl') sizeClass = "w-56 h-56 md:w-72 md:h-72";

  // Determine fit classes
  const fitClass = data.avatar_fit === 'contain' ? 'object-contain' : 'object-cover';

  // Determine theme values
  const theme = data.theme || {}
  const bgImage = theme.hero_bg_image || '/hero-bg.jpg'
  const particlesEnabled = theme.particles_enabled !== false // defaults to true
  const themeStyle = theme.theme_style || 'glassmorphism'
  const accent = theme.accent_color || 'cyan'

  // Map accent color to Tailwind classes
  const accentGlowMap: Record<string, string> = {
    cyan: 'shadow-[0_0_10px_rgba(34,211,238,0.8)] bg-cyan-400/60',
    purple: 'shadow-[0_0_10px_rgba(168,85,247,0.8)] bg-purple-400/60',
    emerald: 'shadow-[0_0_10px_rgba(52,211,153,0.8)] bg-emerald-400/60',
    rose: 'shadow-[0_0_10px_rgba(251,113,133,0.8)] bg-rose-400/60',
    blue: 'shadow-[0_0_10px_rgba(96,165,250,0.8)] bg-blue-400/60',
    amber: 'shadow-[0_0_10px_rgba(251,191,36,0.8)] bg-amber-400/60',
  }
  
  const accentTextMap: Record<string, string> = {
    cyan: 'text-cyan-400',
    purple: 'text-purple-400',
    emerald: 'text-emerald-400',
    rose: 'text-rose-400',
    blue: 'text-blue-400',
    amber: 'text-amber-400',
  }

  const particleClass = accentGlowMap[accent] || accentGlowMap.cyan
  const greetingClass = accentTextMap[accent] || accentTextMap.cyan
  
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

  const avatarShape = theme.avatar_shape || 'circle'

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div className="container relative z-10 px-4 pt-20">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="max-w-4xl mx-auto text-center flex flex-col items-center"
        >
          {data.avatar_url && (
            <div style={{ perspective: 1000 }} className="z-20 mb-8 cursor-pointer relative">
              <motion.div 
                animate={{ x: theme.avatar_x || 0, y: theme.avatar_y || 0 }}
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.9, rotateY: 180 }}
                transition={{ type: "spring", stiffness: 150, damping: 15 }}
                style={getShapeStyle(avatarShape)}
                className={`relative border-4 border-white/10 overflow-hidden shadow-[0_0_40px_rgba(0,0,0,0.5)] bg-zinc-50 dark:bg-zinc-900 ${sizeClass}`}
              >
                <img src={data.avatar_url} alt={data.name} className={`w-full h-full ${fitClass}`} />
              </motion.div>
            </div>
          )}
          {data.greeting && data.greeting !== "Hi," && data.greeting.trim() !== "" && (
            <h2 className={`text-xl md:text-2xl font-medium mb-4 ${greetingClass}`}>{data.greeting}</h2>
          )}
          <h1 className="text-5xl md:text-7xl font-extrabold tracking-tight mb-6">
            <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent">{data.name}</span>
          </h1>
          
          <div className="text-2xl md:text-3xl text-zinc-700 dark:text-zinc-300 font-medium h-12 mb-8">
            <span className="block animate-pulse">{data.roles[0] || 'Software Developer'}</span>
          </div>

          {/* Social Links - Dynamic Theme UI */}
          {data.socials && (data.socials.github || data.socials.linkedin || data.socials.leetcode) && (
            <motion.div 
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className={`flex items-center justify-center gap-6 mb-10 p-4 
                ${themeStyle === 'glassmorphism' ? 'rounded-3xl bg-zinc-50 dark:bg-zinc-900/30 backdrop-blur-xl border border-zinc-200 dark:border-zinc-300 dark:border-zinc-700/50 shadow-[0_8px_32px_rgba(0,0,0,0.5)]' : ''}
                ${themeStyle === 'neumorphism' ? 'rounded-[2rem] bg-zinc-50 dark:bg-zinc-900 shadow-[8px_8px_16px_#09090b,-8px_-8px_16px_#27272a]' : ''}
                ${themeStyle === 'neon' ? 'rounded-none border-b-2 border-white/20 pb-6' : ''}
              `}
              style={{ perspective: 1000 }}
            >
              {data.socials.github && (
                <motion.a 
                  href={data.socials.github} 
                  target="_blank" 
                  whileHover={themeStyle === 'neon' ? { scale: 1.2, textShadow: "0 0 8px rgb(255,255,255)" } : { scale: 1.15, rotateX: 10, rotateY: -10, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative group p-4 transition-colors duration-300
                    ${themeStyle === 'glassmorphism' ? 'rounded-2xl bg-zinc-200 dark:bg-zinc-200 dark:bg-zinc-800/80 hover:bg-white text-zinc-700 dark:text-zinc-300 hover:text-black shadow-[0_4px_16px_rgba(0,0,0,0.4)] hover:shadow-[0_0_30px_rgba(255,255,255,0.8)] border border-zinc-200 dark:border-zinc-300 dark:border-zinc-700/50 hover:border-white' : ''}
                    ${themeStyle === 'neumorphism' ? 'rounded-xl bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-white shadow-[4px_4px_8px_#09090b,-4px_-4px_8px_#27272a] hover:shadow-[inset_4px_4px_8px_#09090b,inset_-4px_-4px_8px_#27272a]' : ''}
                    ${themeStyle === 'neon' ? 'text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 hover:text-white' : ''}
                  `}
                >
                  <FaGithub className="w-7 h-7" />
                  <span className="sr-only">GitHub</span>
                </motion.a>
              )}
              
              {data.socials.linkedin && (
                <motion.a 
                  href={data.socials.linkedin} 
                  target="_blank" 
                  whileHover={themeStyle === 'neon' ? { scale: 1.2, textShadow: "0 0 8px #0A66C2" } : { scale: 1.15, rotateX: 10, rotateY: -10, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative group p-4 transition-colors duration-300
                    ${themeStyle === 'glassmorphism' ? 'rounded-2xl bg-zinc-200 dark:bg-zinc-200 dark:bg-zinc-800/80 hover:bg-[#0A66C2] text-zinc-700 dark:text-zinc-300 hover:text-white shadow-[0_4px_16px_rgba(0,0,0,0.4)] hover:shadow-[0_0_30px_rgba(10,102,194,0.8)] border border-zinc-200 dark:border-zinc-300 dark:border-zinc-700/50 hover:border-[#0A66C2]' : ''}
                    ${themeStyle === 'neumorphism' ? 'rounded-xl bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-[#0A66C2] shadow-[4px_4px_8px_#09090b,-4px_-4px_8px_#27272a] hover:shadow-[inset_4px_4px_8px_#09090b,inset_-4px_-4px_8px_#27272a]' : ''}
                    ${themeStyle === 'neon' ? 'text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 hover:text-[#0A66C2]' : ''}
                  `}
                >
                  <FaLinkedin className="w-7 h-7" />
                  <span className="sr-only">LinkedIn</span>
                </motion.a>
              )}
              
              {data.socials.leetcode && (
                <motion.a 
                  href={data.socials.leetcode} 
                  target="_blank" 
                  whileHover={themeStyle === 'neon' ? { scale: 1.2, textShadow: "0 0 8px #FFA116" } : { scale: 1.15, rotateX: 10, rotateY: -10, y: -5 }}
                  whileTap={{ scale: 0.95 }}
                  className={`relative group p-4 transition-colors duration-300
                    ${themeStyle === 'glassmorphism' ? 'rounded-2xl bg-zinc-200 dark:bg-zinc-200 dark:bg-zinc-800/80 hover:bg-[#FFA116] text-zinc-700 dark:text-zinc-300 hover:text-white shadow-[0_4px_16px_rgba(0,0,0,0.4)] hover:shadow-[0_0_30px_rgba(255,161,22,0.8)] border border-zinc-200 dark:border-zinc-300 dark:border-zinc-700/50 hover:border-[#FFA116]' : ''}
                    ${themeStyle === 'neumorphism' ? 'rounded-xl bg-zinc-50 dark:bg-zinc-900 text-zinc-600 dark:text-zinc-400 hover:text-[#FFA116] shadow-[4px_4px_8px_#09090b,-4px_-4px_8px_#27272a] hover:shadow-[inset_4px_4px_8px_#09090b,inset_-4px_-4px_8px_#27272a]' : ''}
                    ${themeStyle === 'neon' ? 'text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 hover:text-[#FFA116]' : ''}
                  `}
                >
                  <Code className="w-7 h-7" />
                  <span className="sr-only">LeetCode</span>
                </motion.a>
              )}
            </motion.div>
          )}

          <div className="flex flex-col sm:flex-row items-center justify-center gap-4" style={{ perspective: 1000 }}>
            <motion.a 
              href={data.resume_url || "#"} 
              whileHover={themeStyle === 'neon' ? { scale: 1.1, textShadow: "0 0 8px rgb(255,255,255)" } : { scale: 1.05, rotateX: 10, rotateY: -10, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className={buttonVariants({ size: "lg", variant: "outline", className: "rounded-full border-zinc-300 dark:border-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 px-8 transition-all duration-300" })}
            >
              <Download className="w-4 h-4 mr-2" /> Download Resume
            </motion.a>
            <motion.a 
              href="#projects" 
              whileHover={themeStyle === 'neon' ? { scale: 1.1, textShadow: "0 0 8px rgb(255,255,255)" } : { scale: 1.05, rotateX: 10, rotateY: -10, y: -5 }}
              whileTap={{ scale: 0.95 }}
              className={buttonVariants({ size: "lg", variant: "outline", className: "rounded-full border-zinc-300 dark:border-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 px-8 transition-all duration-300" })}
            >
              View Projects <ArrowRight className="w-4 h-4 ml-2" />
            </motion.a>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
