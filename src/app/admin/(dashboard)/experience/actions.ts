'use server'
import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function getItems() {
  const supabase = await createClient()
  const { data, error } = await supabase.from('experience').select('*').order('id', { ascending: false })
  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  return data
}

export async function getItemById(id: number) {
  const supabase = await createClient()
  const { data, error } = await supabase.from('experience').select('*').eq('id', id).single()
  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  return data
}

export async function addItem(formData: FormData) {
  const supabase = await createClient()
  
  const payload: any = {}
  payload.title = formData.get('title') as string
  payload.company = formData.get('company') as string
  payload.location = formData.get('location') as string
  payload.type = formData.get('type') as string
  payload.start_date = formData.get('start_date') as string || null
  payload.end_date = formData.get('end_date') as string || null
  payload.description = formData.get('description') as string

  const { error } = await supabase.from('experience').insert(payload)

  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  
  revalidatePath('/admin/experience')
  revalidatePath('/')
  redirect('/admin/experience')
}

export async function deleteItem(id: number) {
  const supabase = await createClient()
  const { error } = await supabase.from('experience').delete().eq('id', id)
  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  revalidatePath('/admin/experience')
  revalidatePath('/')
}

export async function updateItem(id: number, formData: FormData) {
  const supabase = await createClient()
  
  const payload: any = {}
  payload.title = formData.get('title') as string
  payload.company = formData.get('company') as string
  payload.location = formData.get('location') as string
  payload.type = formData.get('type') as string
  payload.start_date = formData.get('start_date') as string || null
  payload.end_date = formData.get('end_date') as string || null
  payload.description = formData.get('description') as string

  const { error } = await supabase.from('experience').update(payload).eq('id', id)

  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  
  revalidatePath('/admin/experience')
  revalidatePath('/')
  redirect('/admin/experience')
}

