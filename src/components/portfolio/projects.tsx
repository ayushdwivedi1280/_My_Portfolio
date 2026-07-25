"use client"
import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardFooter } from '@/components/ui/card'
import { Badge } from '@/components/ui/badge'
import { Button, buttonVariants } from '@/components/ui/button'
import { ExternalLink, GitBranch, FileText } from 'lucide-react'
import Link from 'next/link'

interface Project {
  id: number
  title: string
  slug: string
  description: string
  category: string
  images: string[]
  github_link: string
  live_demo: string
  tech_stack: string[]
}

export function Projects({ projects }: { projects: Project[] }) {
  const [filter, setFilter] = useState('All')
  
  const categories = ['All', ...Array.from(new Set(projects.map(p => p.category)))]
  
  const filteredProjects = filter === 'All' 
    ? projects 
    : projects.filter(p => p.category === filter)

  return (
    <section id="projects" className="py-24 bg-white/60 dark:bg-zinc-950/60 backdrop-blur-md">
      <div className="container px-4 mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Featured <span className="text-cyan-400">Projects</span></h2>
          <div className="w-24 h-1 bg-cyan-500 mx-auto rounded-full mb-8" />
          
          <div className="flex flex-wrap justify-center gap-2">
            {categories.map(category => (
              <Button 
                key={category}
                variant={filter === category ? "default" : "outline"}
                onClick={() => setFilter(category)}
                className={`rounded-full ${filter === category ? 'bg-cyan-600 hover:bg-cyan-700 text-white' : 'border-zinc-300 dark:border-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300'}`}
              >
                {category}
              </Button>
            ))}
          </div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence>
            {filteredProjects.map(project => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
              >
                <Card className="bg-white/40 dark:bg-zinc-900/40 backdrop-blur-sm border-zinc-200 dark:border-zinc-800 overflow-hidden h-full flex flex-col group">
                  <div className="relative h-48 w-full bg-zinc-200 dark:bg-zinc-800 overflow-hidden">
                    {project.images?.[0] ? (
                      <img src={project.images[0]} alt={project.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    ) : (
                      <div className="w-full h-full flex items-center justify-center text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 bg-zinc-200 dark:bg-zinc-800/50">
                        <FileText className="w-12 h-12 opacity-50" />
                      </div>
                    )}
                    <div className="absolute top-2 right-2">
                      <Badge className="bg-cyan-500/80 hover:bg-cyan-500 backdrop-blur-sm text-white">
                        {project.category}
                      </Badge>
                    </div>
                  </div>
                  <CardContent className="p-6 flex-1">
                    <h3 className="text-xl font-bold mb-2 text-zinc-900 dark:text-zinc-50">{project.title}</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-4 line-clamp-3">{project.description}</p>
                    <div className="flex flex-wrap gap-2 mb-4">
                      {project.tech_stack?.slice(0, 4).map(tech => (
                        <span key={tech} className="text-xs font-medium px-2 py-1 bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-md border border-zinc-300 dark:border-zinc-700">
                          {tech}
                        </span>
                      ))}
                      {project.tech_stack?.length > 4 && (
                        <span className="text-xs font-medium px-2 py-1 bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300 rounded-md border border-zinc-300 dark:border-zinc-700">
                          +{project.tech_stack.length - 4} more
                        </span>
                      )}
                    </div>
                  </CardContent>
                  <CardFooter className="p-6 pt-0 flex gap-4">
                    {project.github_link && (
                      <Link href={project.github_link} target="_blank" className={buttonVariants({ variant: "outline", size: "sm", className: "flex-1 bg-zinc-200 dark:bg-zinc-800/50 border-zinc-300 dark:border-zinc-700 hover:bg-zinc-200 dark:bg-zinc-800 text-zinc-700 dark:text-zinc-300" })}>
                        <GitBranch className="w-4 h-4 mr-2" /> Code
                      </Link>
                    )}
                    {project.live_demo && (
                      <Link href={project.live_demo} target="_blank" className={buttonVariants({ size: "sm", className: "flex-1 bg-cyan-600 hover:bg-cyan-700 text-white" })}>
                        <ExternalLink className="w-4 h-4 mr-2" /> Live
                      </Link>
                    )}
                  </CardFooter>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  )
}
