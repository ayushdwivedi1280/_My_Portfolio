import { createClient } from '@/lib/supabase/server'
import { notFound } from 'next/navigation'
import Link from 'next/link'
import { ArrowLeft, Calendar, Tag } from 'lucide-react'
import { Button } from '@/components/ui/button'
import ReactMarkdown from 'react-markdown'
import remarkGfm from 'remark-gfm'

export const revalidate = 60; // Revalidate every minute

export default async function BlogPostPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const supabase = await createClient()

  const { data: post } = await supabase
    .from('blog_posts')
    .select('*')
    .eq('slug', slug)
    .single()

  if (!post) {
    notFound()
  }

  // Convert array of tags from string if stored as postgres array, or handle string
  const tags = Array.isArray(post.tags) ? post.tags : (post.tags ? JSON.parse(post.tags) : [])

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

      {/* Hero Section */}
      <header className="py-16 md:py-24 px-4 container mx-auto max-w-4xl">
        <div className="flex flex-wrap items-center gap-4 text-zinc-400 text-sm mb-6">
          <div className="flex items-center">
            <Calendar className="w-4 h-4 mr-2" />
            {new Date(post.created_at).toLocaleDateString('en-US', { month: 'long', day: 'numeric', year: 'numeric' }) }
          </div>
        </div>
        
        <h1 className="text-4xl md:text-6xl font-extrabold tracking-tight mb-8 leading-tight">
          {post.title}
        </h1>
        
        {post.excerpt && (
          <p className="text-xl text-zinc-400 leading-relaxed mb-10">
            {post.excerpt}
          </p>
        )}

        {tags && tags.length > 0 && (
          <div className="flex flex-wrap gap-2 mb-12">
            {tags.map((tag: string) => (
              <span key={tag} className="inline-flex items-center px-3 py-1 rounded-full bg-zinc-900 border border-zinc-800 text-xs font-medium text-amber-400">
                <Tag className="w-3 h-3 mr-1.5" />
                {tag}
              </span>
            ))}
          </div>
        )}
      </header>

      {/* Cover Image */}
      {post.cover_image && (
        <div className="container mx-auto max-w-5xl px-4 mb-16">
          <div className="aspect-[21/9] w-full rounded-2xl overflow-hidden border border-zinc-800 shadow-2xl relative">
            <img 
              src={post.cover_image} 
              alt={post.title}
              className="w-full h-full object-cover"
            />
          </div>
        </div>
      )}

      {/* Content */}
      <article className="container mx-auto max-w-3xl px-4 pb-16">
        <div className="prose prose-invert prose-zinc prose-lg md:prose-xl max-w-none prose-headings:font-bold prose-a:text-amber-400 hover:prose-a:text-amber-300 prose-img:rounded-xl">
          <ReactMarkdown remarkPlugins={[remarkGfm]}>
            {post.content}
          </ReactMarkdown>
        </div>
      </article>

      {/* Photo Gallery */}
      {post.gallery_images && post.gallery_images.length > 0 && (
        <section className="container mx-auto max-w-5xl px-4 pb-32">
          <h3 className="text-2xl font-bold mb-8 text-zinc-100 border-b border-zinc-800 pb-4">Photo Gallery</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            {post.gallery_images.map((img: string, i: number) => (
              <div key={i} className="aspect-[4/3] w-full rounded-xl overflow-hidden border border-zinc-800 shadow-lg group">
                <img 
                  src={img} 
                  alt={`Gallery image ${i + 1}`}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                />
              </div>
            ))}
          </div>
        </section>
      )}

    </main>
  )
}
