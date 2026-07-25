'use server'
import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function getItems() {
  const supabase = await createClient()
  const { data, error } = await supabase.from('academic').select('*').order('id', { ascending: false })
  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  return data
}

export async function getItemById(id: number) {
  const supabase = await createClient()
  const { data, error } = await supabase.from('academic').select('*').eq('id', id).single()
  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  return data
}

export async function addItem(formData: FormData) {
  const supabase = await createClient()
  
  const payload: any = {}
  payload.degree = formData.get('degree') as string
  payload.institute = formData.get('institute') as string
  payload.university = formData.get('university') as string
  payload.year = formData.get('year') as string
  payload.percentage_cgpa = formData.get('percentage_cgpa') as string
  payload.description = formData.get('description') as string

  const { error } = await supabase.from('academic').insert(payload)

  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  
  revalidatePath('/admin/academic')
  revalidatePath('/')
  redirect('/admin/academic')
}

export async function deleteItem(id: number) {
  const supabase = await createClient()
  const { error } = await supabase.from('academic').delete().eq('id', id)
  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  revalidatePath('/admin/academic')
  revalidatePath('/')
}

export async function updateItem(id: number, formData: FormData) {
  const supabase = await createClient()
  
  const payload: any = {}
  payload.degree = formData.get('degree') as string
  payload.institute = formData.get('institute') as string
  payload.university = formData.get('university') as string
  payload.year = formData.get('year') as string
  payload.percentage_cgpa = formData.get('percentage_cgpa') as string
  payload.description = formData.get('description') as string

  const { error } = await supabase.from('academic').update(payload).eq('id', id)

  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  
  revalidatePath('/admin/academic')
  revalidatePath('/')
  redirect('/admin/academic')
}

