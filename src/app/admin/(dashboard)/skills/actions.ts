'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function getSkills() {
  const supabase = await createClient()
  const { data, error } = await supabase.from('skills').select('*').order('sort_order', { ascending: true })
  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  return data
}

export async function getSkillById(id: number) {
  const supabase = await createClient()
  const { data, error } = await supabase.from('skills').select('*').eq('id', id).single()
  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  return data
}

export async function addSkill(formData: FormData) {
  const supabase = await createClient()
  const name = formData.get('name') as string
  const category = formData.get('category') as string
  const progress = parseInt(formData.get('progress') as string)
  const years_of_experience = parseFloat(formData.get('years_of_experience') as string)
  const icon_name = formData.get('icon_name') as string

  const { error } = await supabase.from('skills').insert({
    name, category, progress, years_of_experience, icon_name
  })

  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  revalidatePath('/admin/skills')
  redirect('/admin/skills')
}

export async function deleteSkill(id: number) {
  const supabase = await createClient()
  const { error } = await supabase.from('skills').delete().eq('id', id)
  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  revalidatePath('/admin/skills')
}

export async function updateSkill(id: number, formData: FormData) {
  const supabase = await createClient()
  const name = formData.get('name') as string
  const category = formData.get('category') as string
  const progress = parseInt(formData.get('progress') as string)
  const years_of_experience = parseFloat(formData.get('years_of_experience') as string)
  const icon_name = formData.get('icon_name') as string

  const { error } = await supabase.from('skills').update({
    name, category, progress, years_of_experience, icon_name
  }).eq('id', id)

  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  revalidatePath('/admin/skills')
  redirect('/admin/skills')
}

