'use server'

import { createClient } from '@/lib/supabase/server'
import { uploadImage } from '@/lib/supabase/storage'
import { revalidatePath } from 'next/cache'

export async function getPersonalInfo() {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) return null

  const [profileRes, heroRes, socialRes] = await Promise.all([
    supabase.from('profiles').select('*').eq('id', user.id).single(),
    supabase.from('hero_section').select('*').limit(1).single(),
    supabase.from('social_links').select('*')
  ])

  // Map social links into a simpler object
  const socials = (socialRes.data || []).reduce((acc: any, link: any) => {
    acc[link.platform.toLowerCase()] = link.url
    return acc
  }, {})

  return {
    profile: profileRes.data || { avatar_url: '', full_name: '', avatar_size: 'md', avatar_fit: 'cover' },
    hero: heroRes.data || { greeting: '', name: '', roles: [], resume_url: '' },
    socials: socials
  }
}

export async function updatePersonalInfo(formData: FormData) {
  const supabase = await createClient()
  const { data: { user } } = await supabase.auth.getUser()
  
  if (!user) throw new Error('Not authenticated')

  const full_name = formData.get('full_name') as string
  let avatar_url = formData.get('avatar_url') as string
  const avatar_file = formData.get('avatar_file') as File | null
  
  if (avatar_file && avatar_file.size > 0) {
    const uploadedUrl = await uploadImage(avatar_file)
    if (uploadedUrl) avatar_url = uploadedUrl
  }
  
  const greeting = formData.get('greeting') as string
  const roles_str = formData.get('roles') as string
  let resume_url = formData.get('resume_url') as string
  const resume_file = formData.get('resume_file') as File | null

  if (resume_file && resume_file.size > 0) {
    const uploadedUrl = await uploadImage(resume_file)
    if (uploadedUrl) resume_url = uploadedUrl
  }

  const avatar_size = formData.get('avatar_size') as string || 'md'
  const avatar_fit = formData.get('avatar_fit') as string || 'cover'

  const github_url = formData.get('github_url') as string
  const linkedin_url = formData.get('linkedin_url') as string
  const leetcode_url = formData.get('leetcode_url') as string

  const roles = roles_str ? roles_str.split(',').map(s => s.trim()) : []

  // Update Profile
  const { error: profileError } = await supabase.from('profiles').upsert({
    id: user.id,
    full_name,
    avatar_url,
    avatar_size,
    avatar_fit
  })
  if (profileError) throw profileError

  // Update Hero Section
  // First check if a row exists
  const { data: existingHero } = await supabase.from('hero_section').select('id').limit(1).single()
  
  if (existingHero) {
    await supabase.from('hero_section').update({
      greeting,
      name: full_name,
      roles,
      resume_url
    }).eq('id', existingHero.id)
  } else {
    await supabase.from('hero_section').insert({
      greeting,
      name: full_name,
      roles,
      resume_url
    })
  }

  // Update Social Links
  const updates = []
  if (github_url !== null) updates.push({ platform: 'github', url: github_url, icon_name: 'github' })
  if (linkedin_url !== null) updates.push({ platform: 'linkedin', url: linkedin_url, icon_name: 'linkedin' })
  if (leetcode_url !== null) updates.push({ platform: 'leetcode', url: leetcode_url, icon_name: 'code' })

  for (const link of updates) {
    if (link.url.trim() === '') {
      await supabase.from('social_links').delete().eq('platform', link.platform)
    } else {
      // Upsert based on platform (assuming we might not have a unique constraint, so we delete first then insert, or just check)
      const { data: existing } = await supabase.from('social_links').select('id').eq('platform', link.platform).single()
      if (existing) {
        await supabase.from('social_links').update({ url: link.url }).eq('id', existing.id)
      } else {
        await supabase.from('social_links').insert({ platform: link.platform, url: link.url, icon_name: link.icon_name })
      }
    }
  }

  revalidatePath('/admin/personal')
  revalidatePath('/admin', 'layout')
  revalidatePath('/')
}

