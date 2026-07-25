'use server'

import { createClient } from '@/lib/supabase/server'
import { uploadImage } from '@/lib/supabase/storage'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function getProjects() {
  const supabase = await createClient()
  const { data, error } = await supabase.from('projects').select('*').order('sort_order', { ascending: true })
  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  return data
}

export async function getProjectById(id: number) {
  const supabase = await createClient()
  const { data, error } = await supabase.from('projects').select('*').eq('id', id).single()
  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  return data
}

export async function addProject(formData: FormData) {
  const supabase = await createClient()
  
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const category = formData.get('category') as string
  const github_link = formData.get('github_link') as string
  const live_demo = formData.get('live_demo') as string
  const tech_stack_string = formData.get('tech_stack') as string
  
  let image_url = formData.get('image_url') as string
  const image_file = formData.get('image_file') as File | null
  
  if (image_file && image_file.size > 0) {
    const uploadedUrl = await uploadImage(image_file)
    if (uploadedUrl) image_url = uploadedUrl
  }
  
  const tech_stack = tech_stack_string ? tech_stack_string.split(',').map(s => s.trim()) : []
  // generate simple slug
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
  
  const images = image_url ? [image_url] : []

  const { error } = await supabase.from('projects').insert({
    title, slug, description, category, github_link, live_demo, tech_stack, images
  })

  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  
  revalidatePath('/admin/projects')
  revalidatePath('/')
  redirect('/admin/projects')
}

export async function deleteProject(id: number) {
  const supabase = await createClient()
  const { error } = await supabase.from('projects').delete().eq('id', id)
  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  revalidatePath('/admin/projects')
  revalidatePath('/')
}

export async function updateProject(id: number, formData: FormData) {
  const supabase = await createClient()
  
  const title = formData.get('title') as string
  const description = formData.get('description') as string
  const category = formData.get('category') as string
  const github_link = formData.get('github_link') as string
  const live_demo = formData.get('live_demo') as string
  const tech_stack_string = formData.get('tech_stack') as string
  
  let image_url = formData.get('image_url') as string
  const image_file = formData.get('image_file') as File | null
  
  if (image_file && image_file.size > 0) {
    const uploadedUrl = await uploadImage(image_file)
    if (uploadedUrl) image_url = uploadedUrl
  }
  
  const tech_stack = tech_stack_string ? tech_stack_string.split(',').map(s => s.trim()) : []
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')
  
  const updateData: any = {
    title, slug, description, category, github_link, live_demo, tech_stack
  }

  // Only update images if a new image was provided via file or URL
  if (image_url) {
    updateData.images = [image_url]
  }

  const { error } = await supabase.from('projects').update(updateData).eq('id', id)

  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  
  revalidatePath('/admin/projects')
  revalidatePath('/')
  redirect('/admin/projects')
}

