'use server'
import { createClient } from '@/lib/supabase/server'
import { uploadImage } from '@/lib/supabase/storage'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function getItems() {
  const supabase = await createClient()
  const { data, error } = await supabase.from('certificates').select('*').order('id', { ascending: false })
  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  return data
}

export async function getItemById(id: number) {
  const supabase = await createClient()
  const { data, error } = await supabase.from('certificates').select('*').eq('id', id).single()
  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  return data
}

export async function addItem(formData: FormData) {
  const supabase = await createClient()
  
  const payload: any = {}
  payload.title = formData.get('title') as string
  payload.organization = formData.get('organization') as string || null
  payload.issue_date = formData.get('issue_date') as string || null
  payload.credential_id = formData.get('credential_id') as string || null
  payload.credential_url = formData.get('credential_url') as string || null
  
  let image_url = formData.get('image_url') as string
  const image_file = formData.get('image_file') as File | null
  
  if (image_file && image_file.size > 0) {
    const uploadedUrl = await uploadImage(image_file)
    if (uploadedUrl) image_url = uploadedUrl
  }
  
  if (image_url) {
    payload.certificate_image = image_url
  }

  const { error } = await supabase.from('certificates').insert(payload)

  if (error) {
    console.error("Supabase Insert Error:", error)
    throw new Error(error.message || JSON.stringify(error))
  }
  
  revalidatePath('/admin/certificates')
  revalidatePath('/')
  redirect('/admin/certificates')
}

export async function deleteItem(id: number) {
  const supabase = await createClient()
  const { error } = await supabase.from('certificates').delete().eq('id', id)
  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  revalidatePath('/admin/certificates')
  revalidatePath('/')
}

export async function updateItem(id: number, formData: FormData) {
  const supabase = await createClient()
  
  const payload: any = {}
  payload.title = formData.get('title') as string
  payload.organization = formData.get('organization') as string || null
  payload.issue_date = formData.get('issue_date') as string || null
  payload.credential_id = formData.get('credential_id') as string || null
  payload.credential_url = formData.get('credential_url') as string || null
  
  let image_url = formData.get('image_url') as string
  const image_file = formData.get('image_file') as File | null
  
  if (image_file && image_file.size > 0) {
    const uploadedUrl = await uploadImage(image_file)
    if (uploadedUrl) image_url = uploadedUrl
  }
  
  if (image_url) {
    payload.certificate_image = image_url
  }

  const { error } = await supabase.from('certificates').update(payload).eq('id', id)

  if (error) {
    console.error("Supabase Update Error:", error)
    throw new Error(error.message || JSON.stringify(error))
  }
  
  revalidatePath('/admin/certificates')
  revalidatePath('/')
  redirect('/admin/certificates')
}

