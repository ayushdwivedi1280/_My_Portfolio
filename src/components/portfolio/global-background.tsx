"use client"
import { DataNetworkBackground } from '@/components/portfolio/backgrounds/data-network'
import { GalaxyBackground } from '@/components/portfolio/backgrounds/galaxy'
import { SolarSystemBackground } from '@/components/portfolio/backgrounds/solar-system'
import { NatureBackground } from '@/components/portfolio/backgrounds/nature'
import { MountainsBackground } from '@/components/portfolio/backgrounds/mountains'
import { RiversBackground } from '@/components/portfolio/backgrounds/rivers'
import { ForestsBackground } from '@/components/portfolio/backgrounds/forests'
import { WildlifeBackground } from '@/components/portfolio/backgrounds/wildlife'

interface GlobalBackgroundProps {
  theme: any;
}

export function GlobalBackground({ theme }: GlobalBackgroundProps) {
  const bgImage = theme?.hero_bg_image || '/hero-bg.jpg'
  const accent = theme?.accent_color || 'cyan'

  const accentGlowMap: Record<string, string> = {
    cyan: 'shadow-[0_0_10px_rgba(34,211,238,0.8)] bg-cyan-400/60',
    purple: 'shadow-[0_0_10px_rgba(168,85,247,0.8)] bg-purple-400/60',
    emerald: 'shadow-[0_0_10px_rgba(52,211,153,0.8)] bg-emerald-400/60',
    rose: 'shadow-[0_0_10px_rgba(251,113,133,0.8)] bg-rose-400/60',
    blue: 'shadow-[0_0_10px_rgba(96,165,250,0.8)] bg-blue-400/60',
    amber: 'shadow-[0_0_10px_rgba(251,191,36,0.8)] bg-amber-400/60',
  }
  const particleClass = accentGlowMap[accent] || accentGlowMap.cyan

  return (
    <div 
      className="fixed inset-0 w-full h-full z-[-10] bg-white dark:bg-zinc-950"
      style={!bgImage.startsWith('preset:') ? {
        backgroundImage: `url('${bgImage}')`,
        backgroundSize: "cover",
        backgroundPosition: "center",
      } : {}}
    >
      {/* Fallback dark overlay for custom images to ensure text readability */}
      {!bgImage.startsWith('preset:') && <div className="absolute inset-0 bg-white/50 dark:bg-zinc-950/70 backdrop-blur-[2px]" />}

      {/* Render Selected Animated Background Preset */}
      {bgImage === 'preset:data-network' && <DataNetworkBackground accentClass={particleClass} />}
      {bgImage === 'preset:galaxy' && <GalaxyBackground />}
      {bgImage === 'preset:solar-system' && <SolarSystemBackground />}
      {bgImage === 'preset:nature' && <NatureBackground />}
      {bgImage === 'preset:mountains' && <MountainsBackground />}
      {bgImage === 'preset:rivers' && <RiversBackground />}
      {bgImage === 'preset:forests' && <ForestsBackground />}
      {bgImage === 'preset:wildlife' && <WildlifeBackground />}
    </div>
  )
}
