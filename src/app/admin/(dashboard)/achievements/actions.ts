'use server'
import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function getItems() {
  const supabase = await createClient()
  const { data, error } = await supabase.from('achievements').select('*').order('id', { ascending: false })
  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  return data
}

export async function getItemById(id: number) {
  const supabase = await createClient()
  const { data, error } = await supabase.from('achievements').select('*').eq('id', id).single()
  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  return data
}

export async function addItem(formData: FormData) {
  const supabase = await createClient()
  
  const payload: any = {}
  payload.title = formData.get('title') as string
  payload.category = formData.get('category') as string
  payload.date = formData.get('date') as string || null
  payload.link = formData.get('link') as string
  payload.description = formData.get('description') as string

  const { error } = await supabase.from('achievements').insert(payload)

  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  
  revalidatePath('/admin/achievements')
  revalidatePath('/')
  redirect('/admin/achievements')
}

export async function deleteItem(id: number) {
  const supabase = await createClient()
  const { error } = await supabase.from('achievements').delete().eq('id', id)
  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  revalidatePath('/admin/achievements')
  revalidatePath('/')
}

export async function updateItem(id: number, formData: FormData) {
  const supabase = await createClient()
  
  const payload: any = {}
  payload.title = formData.get('title') as string
  payload.category = formData.get('category') as string
  payload.date = formData.get('date') as string || null
  payload.link = formData.get('link') as string
  payload.description = formData.get('description') as string

  const { error } = await supabase.from('achievements').update(payload).eq('id', id)

  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  
  revalidatePath('/admin/achievements')
  revalidatePath('/')
  redirect('/admin/achievements')
}

