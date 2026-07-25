"use client"
import { useState } from 'react'
import { motion } from 'framer-motion'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Textarea } from '@/components/ui/textarea'
import { Label } from '@/components/ui/label'
import { Send, MessageSquare } from 'lucide-react'
import { submitContact } from '@/app/actions/contact'

export function Contact() {
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle')
  const [errorMessage, setErrorMessage] = useState('')

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)
    setStatus('idle')

    const form = e.currentTarget
    const formData = new FormData(form)
    
    try {
      const res = await submitContact(formData)
      if (res.error) {
        setStatus('error')
        setErrorMessage(res.error)
      } else {
        setStatus('success')
        form.reset()
        
        // Hide success message after 5 seconds
        setTimeout(() => setStatus('idle'), 5000)
      }
    } catch (err: any) {
      setStatus('error')
      setErrorMessage(err.message || 'An unexpected error occurred.')
    } finally {
      setIsSubmitting(false)
    }
  }

  return (
    <section id="contact" className="py-24 px-6 md:px-12 bg-white/60 dark:bg-zinc-950/60 backdrop-blur-md">
      <div className="max-w-3xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="text-center mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-6">Let's <span className="text-cyan-400">Connect</span></h2>
          <p className="text-zinc-600 dark:text-zinc-400 max-w-2xl mx-auto text-lg">
            Whether you have a project in mind, a question, or just want to say hi, my inbox is always open!
          </p>
        </motion.div>

        <motion.form 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.2 }}
          onSubmit={handleSubmit} 
          className="space-y-6 bg-zinc-100 dark:bg-white/40 dark:bg-zinc-900/40 backdrop-blur-sm/50 p-8 rounded-2xl border border-zinc-200 dark:border-zinc-800 backdrop-blur-sm"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="space-y-2">
              <Label htmlFor="name" className="text-zinc-700 dark:text-zinc-300">Name</Label>
              <Input id="name" name="name" required className="bg-zinc-100/50 dark:bg-white/60 dark:bg-zinc-950/60 backdrop-blur-md/50 border-zinc-200 dark:border-zinc-800 focus-visible:ring-cyan-500" placeholder="John Doe" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="email" className="text-zinc-700 dark:text-zinc-300">Email</Label>
              <Input id="email" name="email" type="email" required className="bg-zinc-100/50 dark:bg-white/60 dark:bg-zinc-950/60 backdrop-blur-md/50 border-zinc-200 dark:border-zinc-800 focus-visible:ring-cyan-500" placeholder="john@example.com" />
            </div>
          </div>
          
          <div className="space-y-2">
            <Label htmlFor="subject" className="text-zinc-700 dark:text-zinc-300">Subject</Label>
            <Input id="subject" name="subject" required className="bg-zinc-100/50 dark:bg-white/60 dark:bg-zinc-950/60 backdrop-blur-md/50 border-zinc-200 dark:border-zinc-800 focus-visible:ring-cyan-500" placeholder="Project Inquiry" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="message" className="text-zinc-700 dark:text-zinc-300">Message</Label>
            <Textarea id="message" name="message" required className="min-h-[150px] bg-zinc-100/50 dark:bg-white/60 dark:bg-zinc-950/60 backdrop-blur-md/50 border-zinc-200 dark:border-zinc-800 focus-visible:ring-cyan-500" placeholder="Hello Ayush..." />
          </div>

          {status === 'success' && (
            <div className="p-3 bg-green-500/10 border border-green-500/20 text-green-400 rounded-md text-sm">
              Message sent successfully! I'll get back to you soon.
            </div>
          )}
          {status === 'error' && (
            <div className="p-3 bg-red-500/10 border border-red-500/20 text-red-400 rounded-md text-sm">
              Failed to send message: {errorMessage}
            </div>
          )}

          <Button type="submit" disabled={isSubmitting} className="w-full h-12 bg-cyan-600 hover:bg-cyan-700 text-white rounded-lg transition-all flex items-center justify-center gap-2">
            {isSubmitting ? 'Sending...' : (
              <>
                <Send className="w-5 h-5" /> Send Message
              </>
            )}
          </Button>
        </motion.form>
      </div>
    </section>
  )
}
