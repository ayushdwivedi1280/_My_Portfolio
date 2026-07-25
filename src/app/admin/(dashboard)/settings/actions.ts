'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { uploadImage } from '@/lib/supabase/storage'

export async function updatePassword(formData: FormData) {
  const supabase = await createClient()
  
  const password = formData.get('password') as string
  const confirm_password = formData.get('confirm_password') as string

  if (password !== confirm_password) {
    return { error: 'Passwords do not match.' }
  }

  if (password.length < 6) {
    return { error: 'Password must be at least 6 characters long.' }
  }

  const { error } = await supabase.auth.updateUser({
    password: password
  })

  if (error) {
    return { error: error.message }
  }

  return { success: 'Password updated successfully!' }
}

export async function getThemeSettings() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return null

  // In case the table doesn't exist yet, we catch the error gracefully
  const { data, error } = await supabase
    .from('site_settings')
    .select('*')
    .eq('id', user.id)
    .maybeSingle()

  if (error || !data) {
    return {
      hero_bg_image: '',
      particles_enabled: true,
      theme_style: 'glassmorphism',
      accent_color: 'cyan'
    }
  }

  return data
}

export async function updateThemeSettings(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  let hero_bg_image = ''
  
  // Keep existing image if not uploading a new one
  const { data: existing } = await supabase.from('site_settings').select('hero_bg_image').eq('id', user.id).maybeSingle()
  if (existing?.hero_bg_image) {
    hero_bg_image = existing.hero_bg_image
  }

  const bg_preset = formData.get('bg_image_file') as string
  if (bg_preset && bg_preset.startsWith('preset:')) {
    hero_bg_image = bg_preset
  } else if (bg_preset === 'custom') {
    const file = formData.get('custom_bg_upload') as File | null
    if (file && file.size > 0) {
      try {
        const url = await uploadImage(file)
        if (url) hero_bg_image = url
      } catch (e: any) {
        return { error: 'Failed to upload image: ' + e.message }
      }
    } else if (existing?.hero_bg_image && !existing.hero_bg_image.startsWith('preset:')) {
      // User selected custom but didn't upload a new file, keep old custom image
      hero_bg_image = existing.hero_bg_image
    }
  }

  const particles_enabled = formData.get('particles_enabled') === 'true'
  const theme_style = formData.get('theme_style') as string
  const accent_color = formData.get('accent_color') as string
  const avatar_x = Number(formData.get('avatar_x')) || 0
  const avatar_y = Number(formData.get('avatar_y')) || 0
  const avatar_shape = formData.get('avatar_shape') as string || 'circle'

  const { error } = await supabase.from('site_settings').upsert({
    id: user.id,
    hero_bg_image,
    particles_enabled,
    theme_style,
    accent_color,
    avatar_x,
    avatar_y,
    avatar_shape,
    updated_at: new Date().toISOString()
  })

  if (error) {
    return { error: error.message }
  }

  revalidatePath('/')
  revalidatePath('/admin/settings')
  return { success: true }
}

