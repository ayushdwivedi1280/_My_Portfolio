'use server'

import { createClient } from '@/lib/supabase/server'

export async function submitContact(formData: FormData) {
  const supabase = await createClient()
  
  const name = formData.get('name') as string
  const email = formData.get('email') as string
  const subject = formData.get('subject') as string
  const message = formData.get('message') as string

  // Insert into DB
  const { error } = await supabase.from('contact_messages').insert({
    name, email, subject, message
  })

  if (error) {
    console.error("Contact Form Supabase Error:", error)
    return { error: error.message || 'Failed to send message.' }
  }

  // Send WhatsApp Notification using CallMeBot
  const phone = process.env.CALLMEBOT_PHONE
  const apiKey = process.env.CALLMEBOT_API_KEY
  
  if (phone && apiKey) {
    try {
      const text = encodeURIComponent(`New message from ${name} (${email}):\n\nSubject: ${subject}\n\n${message}`)
      const url = `https://api.callmebot.com/whatsapp.php?phone=${phone}&text=${text}&apikey=${apiKey}`
      
      // We don't await this so it doesn't block the user's request
      fetch(url).catch(err => console.error("CallMeBot Error:", err))
    } catch (err) {
      console.error("Failed to trigger CallMeBot:", err)
    }
  }

  return { success: true, name, message }
}
