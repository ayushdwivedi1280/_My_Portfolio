"use client"
import { useState } from 'react'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Switch } from '@/components/ui/switch'
import { updateThemeSettings } from './actions'
import { motion } from 'framer-motion'

export function ThemeSettingsForm({ data }: { data: any }) {
  const [status, setStatus] = useState<{ type: 'error' | 'success', message: string } | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [previewImage, setPreviewImage] = useState<string | null>(data?.hero_bg_image || null)
  
  // Convert boolean to boolean for the switch component
  const [particlesEnabled, setParticlesEnabled] = useState(data?.particles_enabled ?? true)

  const [avatarX, setAvatarX] = useState<number>(data?.avatar_x || 0)
  const [avatarY, setAvatarY] = useState<number>(data?.avatar_y || 0)
  const [avatarShape, setAvatarShape] = useState<string>(data?.avatar_shape || 'circle')

  // Helper for applying shape styles dynamically in preview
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

  const handleImageChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0]
    if (file) {
      const url = URL.createObjectURL(file)
      setPreviewImage(url)
    }
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)
    setStatus(null)

    const formData = new FormData(e.currentTarget)
    formData.set('particles_enabled', particlesEnabled.toString())

    try {
      const res = await updateThemeSettings(formData)
      if (res?.error) {
        setStatus({ type: 'error', message: res.error })
      } else {
        setStatus({ type: 'success', message: 'Theme updated successfully!' })
      }
    } catch (err: any) {
      setStatus({ type: 'error', message: err.message })
    }
    
    setIsSubmitting(false)
  }

  return (
    <Card className="bg-zinc-900 border-zinc-800 text-zinc-50 max-w-2xl mt-8">
      <CardHeader>
        <CardTitle>Theme & Appearance</CardTitle>
        <CardDescription className="text-zinc-400">Customize the look and feel of your portfolio's Hero section.</CardDescription>
      </CardHeader>
      <CardContent>
        <form key={JSON.stringify(data)} onSubmit={handleSubmit} className="space-y-6">
          <input type="hidden" name="avatar_x" value={avatarX} />
          <input type="hidden" name="avatar_y" value={avatarY} />

          <div className="space-y-2">
            <Label>Avatar Layout (Drag to Position)</Label>
            <div className="relative w-full h-64 bg-zinc-950 border border-zinc-800 rounded-lg overflow-hidden flex items-center justify-center">
              <div className="absolute inset-0 bg-[url('/hero-bg.jpg')] bg-cover bg-center opacity-30" />
              <motion.div 
                drag 
                dragMomentum={false}
                onDragEnd={(event, info) => {
                  setAvatarX(prev => prev + info.offset.x)
                  setAvatarY(prev => prev + info.offset.y)
                }}
                animate={{ x: avatarX, y: avatarY }}
                style={getShapeStyle(avatarShape)}
                className="w-16 h-16 bg-zinc-800 border-2 border-cyan-500 cursor-grab active:cursor-grabbing flex items-center justify-center shadow-lg relative z-10"
              >
                <span className="text-[10px] text-zinc-400">Drag Me</span>
              </motion.div>
              <div className="absolute bottom-2 text-xs text-zinc-500">
                Current Position: X: {Math.round(avatarX)}px, Y: {Math.round(avatarY)}px
              </div>
            </div>
            <p className="text-xs text-zinc-500">Position is saved in pixels relative to the center of the hero section.</p>
          </div>

          <div className="space-y-2">
            <Label htmlFor="bg_image_file">Background Animation Preset</Label>
            <select 
              id="bg_image_file" 
              name="bg_image_file" 
              defaultValue={data?.hero_bg_image?.startsWith('preset:') ? data.hero_bg_image : 'custom'}
              className="flex h-10 w-full rounded-md border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              <option value="custom">Custom Image (Upload below)</option>
              <option value="preset:data-network">The Data Network</option>
              <option value="preset:galaxy">The Galaxy</option>
              <option value="preset:solar-system">The Solar System</option>
              <option value="preset:mountains">Majestic Mountains</option>
              <option value="preset:rivers">Flowing Rivers</option>
              <option value="preset:forests">Deep Forests & Fireflies</option>
              <option value="preset:wildlife">Wildlife Safari</option>
              <option value="preset:nature">Abstract Nature</option>
            </select>
          </div>

          <div className="space-y-4">
            <Label>Custom Background Poster (Fallback)</Label>
            {previewImage && !previewImage.startsWith('preset:') && (
              <div className="relative w-full h-40 rounded-lg overflow-hidden border border-zinc-700">
                <img src={previewImage} alt="Background Preview" className="w-full h-full object-cover" />
                <div className="absolute inset-0 bg-black/40 flex items-center justify-center opacity-0 hover:opacity-100 transition-opacity">
                  <span className="text-sm font-medium">Preview</span>
                </div>
              </div>
            )}
            <Input id="custom_bg_upload" name="custom_bg_upload" type="file" accept="image/*" onChange={handleImageChange} className="bg-zinc-800 border-zinc-700 cursor-pointer file:text-zinc-300 file:bg-zinc-700 hover:file:bg-zinc-600" />
            <p className="text-xs text-zinc-500">Only used if "Custom Image" is selected above.</p>
          </div>

          <div className="flex items-center justify-between p-4 bg-zinc-800/50 rounded-lg border border-zinc-800">
            <div className="space-y-0.5">
              <Label className="text-base">Dynamic Particles</Label>
              <p className="text-sm text-zinc-400">Show floating glowing particles in the background.</p>
            </div>
            <Switch checked={particlesEnabled} onCheckedChange={setParticlesEnabled} />
          </div>

          <div className="space-y-2">
            <Label htmlFor="avatar_shape">Avatar Shape</Label>
            <select 
              id="avatar_shape" 
              name="avatar_shape" 
              value={avatarShape}
              onChange={(e) => setAvatarShape(e.target.value)}
              className="flex h-10 w-full rounded-md border border-zinc-300 dark:border-zinc-700 bg-white dark:bg-zinc-800 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              <option value="circle">Perfect Circle</option>
              <option value="square">Square</option>
              <option value="rounded-square">Rounded Square</option>
              <option value="blob">Organic Blob</option>
              <option value="hexagon">Hexagon</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="theme_style">3D Icon Style</Label>
            <select 
              id="theme_style" 
              name="theme_style" 
              defaultValue={data?.theme_style || 'glassmorphism'}
              className="flex h-10 w-full rounded-md border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              <option value="glassmorphism">Floating Glassmorphism</option>
              <option value="neumorphism">Soft Neumorphism</option>
              <option value="neon">Neon Cyber-3D</option>
            </select>
          </div>

          <div className="space-y-2">
            <Label htmlFor="accent_color">Accent Glow Color</Label>
            <select 
              id="accent_color" 
              name="accent_color" 
              defaultValue={data?.accent_color || 'cyan'}
              className="flex h-10 w-full rounded-md border border-zinc-700 bg-zinc-800 px-3 py-2 text-sm ring-offset-background focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-cyan-500"
            >
              <option value="cyan">Cyan</option>
              <option value="purple">Purple</option>
              <option value="emerald">Emerald</option>
              <option value="rose">Rose</option>
              <option value="blue">Blue</option>
              <option value="amber">Amber</option>
            </select>
          </div>

          {status && (
            <div className={`p-3 rounded-md text-sm ${status.type === 'error' ? 'bg-red-500/10 border border-red-500/20 text-red-400' : 'bg-green-500/10 border border-green-500/20 text-green-400'}`}>
              {status.message}
            </div>
          )}

          <Button type="submit" disabled={isSubmitting} className="w-full bg-cyan-600 hover:bg-cyan-700">
            {isSubmitting ? 'Saving...' : 'Save Theme Settings'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
