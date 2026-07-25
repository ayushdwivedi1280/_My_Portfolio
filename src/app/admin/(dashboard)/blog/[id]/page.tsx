import { getPostById, updatePost } from '../actions'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { notFound } from 'next/navigation'

export default async function EditPostPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const id = parseInt(params.id, 10);
  
  if (isNaN(id)) {
    notFound();
  }

  const post = await getPostById(id)
  
  if (!post) {
    notFound();
  }

  const updatePostWithId = updatePost.bind(null, id)

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/blog">
          <Button variant="outline" size="icon" className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800">
            <ArrowLeft className="w-4 h-4 text-zinc-300" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-50">Edit Post</h1>
        </div>
      </div>

      <Card className="bg-zinc-900 border-zinc-800 text-zinc-50 max-w-4xl">
        <CardHeader>
          <CardTitle>Post Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={updatePostWithId} className="space-y-6">
            
            <div className="space-y-2">
              <Label htmlFor="title">Title</Label>
              <Input id="title" name="title" defaultValue={post.title} required className="bg-zinc-800 border-zinc-700" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="excerpt">Excerpt (Short Summary)</Label>
              <Textarea id="excerpt" name="excerpt" defaultValue={post.excerpt || ''} className="bg-zinc-800 border-zinc-700 min-h-[60px]" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="content">Content (Markdown supported)</Label>
              <Textarea id="content" name="content" defaultValue={post.content} required className="bg-zinc-800 border-zinc-700 min-h-[400px] font-mono text-sm" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tags">Tags (Comma separated)</Label>
              <Input id="tags" name="tags" defaultValue={post.tags ? post.tags.join(', ') : ''} className="bg-zinc-800 border-zinc-700" />
            </div>

            <div className="space-y-4 p-4 border border-zinc-800 rounded-lg bg-zinc-900/50">
              <div className="space-y-2">
                <Label htmlFor="cover_file" className="text-cyan-400">Upload Cover Image</Label>
                <Input id="cover_file" name="cover_file" type="file" accept="image/*" className="bg-zinc-800 border-zinc-700 file:text-zinc-50 file:bg-zinc-700 hover:file:bg-zinc-600 file:border-0 file:rounded-md file:px-4 file:py-1 file:mr-4 cursor-pointer" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="cover_image" className="text-zinc-400 text-sm">OR paste an Image URL</Label>
                <Input id="cover_image" name="cover_image" className="bg-zinc-800 border-zinc-700" />
              </div>
              {post.cover_image && (
                <p className="text-xs text-emerald-400 mt-2">Leave these blank to keep the current image.</p>
              )}
            </div>

            <div className="space-y-2 p-4 border border-zinc-800 rounded-lg bg-zinc-900/50">
              <Label htmlFor="gallery_files" className="text-purple-400">Article Photo Gallery (Upload Multiple)</Label>
              <Input id="gallery_files" name="gallery_files" type="file" multiple accept="image/*" className="bg-zinc-800 border-zinc-700 file:text-zinc-50 file:bg-zinc-700 hover:file:bg-zinc-600 file:border-0 file:rounded-md file:px-4 file:py-1 file:mr-4 cursor-pointer" />
              <p className="text-xs text-zinc-500">Select multiple files to ADD to the existing gallery.</p>
              {post.gallery_images && post.gallery_images.length > 0 && (
                <div className="mt-4">
                  <p className="text-sm font-medium mb-2 text-zinc-300">Current Gallery Images ({post.gallery_images.length})</p>
                  <div className="flex flex-wrap gap-2">
                    {post.gallery_images.map((img: string, i: number) => (
                      <div key={i} className="w-16 h-16 rounded overflow-hidden border border-zinc-700">
                        <img src={img} alt={`Gallery ${i}`} className="w-full h-full object-cover" />
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>

            <Button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700">Update Post</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
