import { createClient } from '@/lib/supabase/server'
import Link from 'next/link'
import { ArrowLeft, Calendar, ArrowRight } from 'lucide-react'
import { Button } from '@/components/ui/button'
import { Card, CardContent } from '@/components/ui/card'

export const revalidate = 60; // Revalidate every minute

export default async function BlogIndexPage() {
  const supabase = await createClient()

  // Fetch all published posts
  const { data: posts } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('is_published', true)
    .order('created_at', { ascending: false })

  return (
    <main className="min-h-screen bg-zinc-950 text-zinc-50 selection:bg-cyan-500/30">
      
      {/* Navbar / Back Button */}
      <nav className="border-b border-zinc-800 bg-zinc-950/80 backdrop-blur-md sticky top-0 z-50">
        <div className="container mx-auto px-4 h-16 flex items-center">
          <Link href="/#blog">
            <Button variant="ghost" className="text-zinc-400 hover:text-zinc-50 hover:bg-zinc-800">
              <ArrowLeft className="w-4 h-4 mr-2" /> Back to Home
            </Button>
          </Link>
        </div>
      </nav>

      {/* Header */}
      <header className="py-16 md:py-24 px-4 container mx-auto max-w-6xl">
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-6">
          All <span className="text-amber-400">Articles</span>
        </h1>
        <p className="text-xl text-zinc-400 max-w-2xl">
          Everything I've written about software engineering, data science, and technology.
        </p>
      </header>

      {/* Grid */}
      <section className="container mx-auto max-w-6xl px-4 pb-32">
        {posts && posts.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {posts.map((post) => (
              <Link key={post.id} href={`/blog/${post.slug}`}>
                <Card className="h-full bg-zinc-900/50 border-zinc-800 hover:border-amber-500/50 transition-colors overflow-hidden group flex flex-col">
                  {post.cover_image && (
                    <div className="h-48 w-full overflow-hidden border-b border-zinc-800">
                      <img 
                        src={post.cover_image} 
                        alt={post.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  )}
                  
                  <CardContent className="p-6 flex-1 flex flex-col">
                    <div className="flex items-center text-xs text-zinc-500 mb-3">
                      <Calendar className="w-3 h-3 mr-1.5" />
                      {new Date(post.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' })}
                    </div>
                    <h3 className="text-xl font-bold text-zinc-100 mb-3 group-hover:text-amber-400 transition-colors">{post.title}</h3>
                    <p className="text-zinc-400 text-sm mb-4 line-clamp-3">{post.excerpt}</p>
                    
                    <div className="mt-auto inline-flex items-center text-sm font-medium text-amber-400">
                      Read Article <ArrowRight className="w-4 h-4 ml-1.5 transition-transform group-hover:translate-x-1" />
                    </div>
                  </CardContent>
                </Card>
              </Link>
            ))}
          </div>
        ) : (
          <div className="text-center py-20 text-zinc-500">
            No published posts found. Check back later!
          </div>
        )}
      </section>
    </main>
  )
}
