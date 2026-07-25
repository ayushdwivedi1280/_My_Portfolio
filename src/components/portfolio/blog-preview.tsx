"use client"
import { motion } from 'framer-motion'
import { ArrowRight, Calendar } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import Link from 'next/link'

interface BlogPost {
  id: number
  title: string
  slug: string
  excerpt: string
  cover_image: string | null
  created_at: string
}

export function BlogPreview({ posts }: { posts: BlogPost[] }) {
  if (!posts || posts.length === 0) return null

  return (
    <section id="blog" className="py-24 px-6 md:px-12 bg-white/60 dark:bg-zinc-950/60 backdrop-blur-md">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16 flex justify-between items-end"
        >
          <div>
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Latest <span className="text-amber-400">Articles</span></h2>
            <p className="text-zinc-600 dark:text-zinc-400 text-lg">My thoughts on technology, data, and building things.</p>
          </div>
          <Link href="/blog" className="hidden md:flex items-center text-zinc-600 dark:text-zinc-400 hover:text-amber-400 transition-colors">
            View all posts <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {posts.map((post, index) => (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Link href={`/blog/${post.slug}`}>
                <Card className="h-full bg-zinc-100 dark:bg-white/40 dark:bg-zinc-900/40 backdrop-blur-sm/50 border-zinc-200 dark:border-zinc-800 hover:border-amber-500/50 transition-colors overflow-hidden group flex flex-col">
                  {post.cover_image && (
                    <div className="h-48 w-full overflow-hidden border-b border-zinc-200 dark:border-zinc-800">
                      <img 
                        src={post.cover_image} 
                        alt={post.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center text-xs text-zinc-500 dark:text-zinc-600 dark:text-zinc-400 mb-3">
                      <Calendar className="w-3 h-3 mr-1.5" />
                      {new Date(post.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </div>
                    <h3 className="text-xl font-bold text-zinc-100 mb-3 group-hover:text-amber-400 transition-colors">{post.title}</h3>
                    <p className="text-zinc-600 dark:text-zinc-400 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                    
                    <div className="mt-auto inline-flex items-center text-sm font-medium text-amber-400">
                      Read Article <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            </motion.div>
          ))}
        </div>
        
        <div className="mt-8 md:hidden flex justify-center">
          <Link href="/blog" className="flex items-center text-zinc-600 dark:text-zinc-400 hover:text-amber-400 transition-colors">
            View all posts <ArrowRight className="w-4 h-4 ml-2" />
          </Link>
        </div>
      </div>
    </section>
  )
}
