"use client"
import { motion } from 'framer-motion'
import { Briefcase } from 'lucide-react'

interface ExperienceItem {
  id: number
  title: string
  company: string
  start_date: string
  end_date: string | null
  current: boolean
  description: string
}

export function Experience({ experience }: { experience: ExperienceItem[] }) {
  if (!experience || experience.length === 0) return null

  return (
    <section id="experience" className="py-24 px-6 md:px-12 bg-white/60 dark:bg-zinc-950/60 backdrop-blur-md">
      <div className="max-w-4xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4">Work <span className="text-cyan-400">Experience</span></h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-lg">My professional journey and career path.</p>
        </motion.div>

        <div className="space-y-8 relative before:absolute before:inset-0 before:ml-5 before:-translate-x-px md:before:mx-auto md:before:translate-x-0 before:h-full before:w-0.5 before:bg-gradient-to-b before:from-transparent before:via-zinc-800 before:to-transparent">
          {experience.map((item, index) => {
            const startDate = new Date(item.start_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' })
            const endDate = item.current ? 'Present' : item.end_date ? new Date(item.end_date).toLocaleDateString('en-US', { month: 'short', year: 'numeric' }) : ''
            
            return (
              <motion.div 
                key={item.id}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative flex items-center justify-between md:justify-normal md:odd:flex-row-reverse group is-active"
              >
                {/* Icon */}
                <div className="flex items-center justify-center w-10 h-10 rounded-full border border-zinc-200 dark:border-zinc-800 bg-white/40 dark:bg-zinc-900/40 backdrop-blur-sm text-cyan-400 shadow shrink-0 md:order-1 md:group-odd:-translate-x-1/2 md:group-even:translate-x-1/2 z-10">
                  <Briefcase className="w-4 h-4" />
                </div>
                
                {/* Card */}
                <div className="w-[calc(100%-4rem)] md:w-[calc(50%-2.5rem)] p-6 rounded-2xl border border-zinc-200 dark:border-zinc-800 bg-zinc-100 dark:bg-white/40 dark:bg-zinc-900/40 backdrop-blur-sm/50 backdrop-blur-sm hover:border-cyan-500/50 transition-colors">
                  <div className="flex flex-col mb-2">
                    <span className="text-sm font-medium text-cyan-400 mb-1">{startDate} - {endDate}</span>
                    <h3 className="text-xl font-bold text-zinc-100">{item.title}</h3>
                    <span className="text-zinc-600 dark:text-zinc-400 font-medium">{item.company}</span>
                  </div>
                  <p className="text-zinc-600 dark:text-zinc-400 text-sm whitespace-pre-wrap">{item.description}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
