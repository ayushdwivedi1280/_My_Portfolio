'use server'

import { createClient } from '@/lib/supabase/server'
import { uploadImage } from '@/lib/supabase/storage'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function getPosts() {
  const supabase = await createClient()
  const { data, error } = await supabase.from('blog_posts').select('*').order('created_at', { ascending: false })
  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  return data
}

export async function getPostById(id: number) {
  const supabase = await createClient()
  const { data, error } = await supabase.from('blog_posts').select('*').eq('id', id).single()
  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  return data
}

export async function addPost(formData: FormData) {
  const supabase = await createClient()
  
  const title = formData.get('title') as string
  const content = formData.get('content') as string
  const excerpt = formData.get('excerpt') as string
  
  let cover_image = formData.get('cover_image') as string
  const cover_file = formData.get('cover_file') as File | null
  
  if (cover_file && cover_file.size > 0) {
    const uploadedUrl = await uploadImage(cover_file)
    if (uploadedUrl) cover_image = uploadedUrl
  }

  const tags_str = formData.get('tags') as string
  
  const tags = tags_str ? tags_str.split(',').map(s => s.trim()) : []
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')

  // Handle gallery files
  const gallery_files = formData.getAll('gallery_files') as File[]
  const gallery_images: string[] = []
  for (const file of gallery_files) {
    if (file && file.size > 0) {
      const uploadedUrl = await uploadImage(file)
      if (uploadedUrl) gallery_images.push(uploadedUrl)
    }
  }

  const { error } = await supabase.from('blog_posts').insert({
    title, slug, content, excerpt, cover_image, tags, gallery_images, is_published: true
  })

  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  
  revalidatePath('/admin/blog')
  revalidatePath('/')
  redirect('/admin/blog')
}

export async function deletePost(id: number) {
  const supabase = await createClient()
  const { error } = await supabase.from('blog_posts').delete().eq('id', id)
  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  revalidatePath('/admin/blog')
  revalidatePath('/')
}

export async function updatePost(id: number, formData: FormData) {
  const supabase = await createClient()
  
  const title = formData.get('title') as string
  const content = formData.get('content') as string
  const excerpt = formData.get('excerpt') as string
  
  let cover_image = formData.get('cover_image') as string
  const cover_file = formData.get('cover_file') as File | null
  
  if (cover_file && cover_file.size > 0) {
    const uploadedUrl = await uploadImage(cover_file)
    if (uploadedUrl) cover_image = uploadedUrl
  }

  const tags_str = formData.get('tags') as string
  const tags = tags_str ? tags_str.split(',').map(s => s.trim()) : []
  const slug = title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '')

  // Get current post to append gallery images
  const { data: currentPost } = await supabase.from('blog_posts').select('gallery_images').eq('id', id).single()
  const existingGallery = currentPost?.gallery_images || []

  // Handle new gallery files
  const gallery_files = formData.getAll('gallery_files') as File[]
  const new_gallery_images: string[] = []
  for (const file of gallery_files) {
    if (file && file.size > 0) {
      const uploadedUrl = await uploadImage(file)
      if (uploadedUrl) new_gallery_images.push(uploadedUrl)
    }
  }

  const final_gallery = [...existingGallery, ...new_gallery_images]

  const payload: any = {
    title, slug, content, excerpt, tags, gallery_images: final_gallery
  }
  
  if (cover_image) {
    payload.cover_image = cover_image
  }

  const { error } = await supabase.from('blog_posts').update(payload).eq('id', id)

  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  
  revalidatePath('/admin/blog')
  revalidatePath('/')
  redirect('/admin/blog')
}

