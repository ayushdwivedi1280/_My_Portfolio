"use client"
import { motion } from 'framer-motion'
import { Card, CardContent } from '@/components/ui/card'
import * as LucideIcons from 'lucide-react'

interface Skill {
  id: number
  name: string
  category: string
  progress: number
  years_of_experience: number
  icon_name: string
}

export function Skills({ skills }: { skills: Skill[] }) {
  const categories = skills.reduce((acc, skill) => {
    if (!acc[skill.category]) acc[skill.category] = [];
    acc[skill.category].push(skill);
    return acc;
  }, {} as Record<string, Skill[]>);

  const container = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: { staggerChildren: 0.1 }
    }
  }

  const item = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0 }
  }

  return (
    <section id="skills" className="py-24 bg-zinc-100/50 dark:bg-white/60 dark:bg-zinc-950/60 backdrop-blur-md/50">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Technical <span className="text-cyan-400">Skills</span></h2>
          <div className="w-24 h-1 bg-cyan-500 mx-auto rounded-full" />
        </div>

        <div className="space-y-16">
          {Object.entries(categories).map(([category, categorySkills]) => (
            <div key={category}>
              <h3 className="text-2xl font-semibold mb-8 border-b border-zinc-200 dark:border-zinc-800 pb-2 inline-block">{category}</h3>
              <motion.div 
                variants={container}
                initial="hidden"
                whileInView="show"
                viewport={{ once: true, margin: "-100px" }}
                className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6"
              >
                {categorySkills.map(skill => {
                  // @ts-ignore
                  const Icon = LucideIcons[skill.icon_name] || LucideIcons.Code2;
                  return (
                    <motion.div key={skill.id} variants={item}>
                      <Card className="bg-zinc-100 dark:bg-white/40 dark:bg-zinc-900/40 backdrop-blur-sm/80 border-zinc-200 dark:border-zinc-800 hover:border-cyan-500/50 transition-colors backdrop-blur-sm group">
                        <CardContent className="p-6">
                          <div className="flex items-center gap-4 mb-4">
                            <div className="p-3 rounded-lg bg-zinc-200 dark:bg-zinc-800 text-cyan-400 group-hover:bg-cyan-500/10 group-hover:text-cyan-300 transition-colors">
                              <Icon className="w-6 h-6" />
                            </div>
                            <div>
                              <h4 className="font-semibold text-lg">{skill.name}</h4>
                              <p className="text-xs text-zinc-600 dark:text-zinc-400">{skill.years_of_experience} {skill.years_of_experience === 1 ? 'year' : 'years'} exp.</p>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between text-xs text-zinc-600 dark:text-zinc-400">
                              <span>Proficiency</span>
                              <span>{skill.progress}%</span>
                            </div>
                            <div className="w-full bg-zinc-200 dark:bg-zinc-800 rounded-full h-1.5 overflow-hidden">
                              <motion.div 
                                initial={{ width: 0 }}
                                whileInView={{ width: `${skill.progress}%` }}
                                transition={{ duration: 1, delay: 0.2 }}
                                viewport={{ once: true }}
                                className="bg-gradient-to-r from-cyan-500 to-blue-500 h-full rounded-full"
                              />
                            </div>
                          </div>
                        </CardContent>
                      </Card>
                    </motion.div>
                  )
                })}
              </motion.div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
