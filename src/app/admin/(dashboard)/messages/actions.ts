'use server'

import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'

export async function getMessages() {
  const supabase = await createClient()
  const { data, error } = await supabase.from('contact_messages').select('*').order('created_at', { ascending: false })
  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  return data
}

export async function deleteMessage(id: number) {
  const supabase = await createClient()
  const { error } = await supabase.from('contact_messages').delete().eq('id', id)
  if (error) { console.error('Supabase Error:', error); throw new Error(error.message || JSON.stringify(error)); }
  revalidatePath('/admin/messages')
}

