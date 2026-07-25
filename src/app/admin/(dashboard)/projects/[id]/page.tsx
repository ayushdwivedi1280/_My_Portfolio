import { getProjectById, updateProject } from '../actions'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { notFound } from 'next/navigation'

export default async function EditProjectPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const id = parseInt(params.id, 10);
  
  if (isNaN(id)) {
    notFound();
  }

  const project = await getProjectById(id)
  
  if (!project) {
    notFound();
  }

  // Bind the ID to the server action
  const updateProjectWithId = updateProject.bind(null, id)

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/projects">
          <Button variant="ghost" size="icon" className="text-zinc-400 hover:text-zinc-50">
            <ArrowLeft className="w-5 h-5" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-50">Edit Project</h1>
          <p className="text-zinc-400 mt-1">Update your project details below.</p>
        </div>
      </div>

      <Card className="bg-zinc-900 border-zinc-800 text-zinc-50 max-w-3xl">
        <CardHeader>
          <CardTitle>Project Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={updateProjectWithId} className="space-y-6">
            
            <div className="space-y-2">
              <Label htmlFor="title">Project Title</Label>
              <Input id="title" name="title" required defaultValue={project.title} className="bg-zinc-800 border-zinc-700" placeholder="e.g. E-Commerce Dashboard" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Input id="category" name="category" required defaultValue={project.category} className="bg-zinc-800 border-zinc-700" placeholder="e.g. Web Development" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" name="description" required defaultValue={project.description} className="bg-zinc-800 border-zinc-700 min-h-[120px]" placeholder="Describe what the project does..." />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tech_stack">Tech Stack (Comma separated)</Label>
              <Input id="tech_stack" name="tech_stack" defaultValue={project.tech_stack?.join(', ')} className="bg-zinc-800 border-zinc-700" placeholder="e.g. React, Node.js, PostgreSQL" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-2">
                <Label htmlFor="github_link">GitHub Link (Optional)</Label>
                <Input id="github_link" name="github_link" type="url" defaultValue={project.github_link || ''} className="bg-zinc-800 border-zinc-700" placeholder="https://github.com/..." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="live_demo">Live Demo Link (Optional)</Label>
                <Input id="live_demo" name="live_demo" type="url" defaultValue={project.live_demo || ''} className="bg-zinc-800 border-zinc-700" placeholder="https://..." />
              </div>
            </div>

            <div className="space-y-4 p-4 border border-zinc-800 rounded-lg bg-zinc-900/50">
              <div className="space-y-2">
                <Label htmlFor="image_file" className="text-zinc-200">Update Project Thumbnail</Label>
                <Input id="image_file" name="image_file" type="file" accept="image/*" className="bg-zinc-800 border-zinc-700 file:text-zinc-50 file:bg-zinc-700 hover:file:bg-zinc-600 file:border-0 file:rounded-md file:px-4 file:py-1 file:mr-4 cursor-pointer" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="image_url" className="text-zinc-400">OR paste a new Image URL</Label>
                <Input id="image_url" name="image_url" className="bg-zinc-800 border-zinc-700" placeholder="https://example.com/image.png" />
              </div>
              {project.images && project.images.length > 0 && (
                <p className="text-xs text-emerald-400 mt-2">Leave these blank to keep the current image.</p>
              )}
            </div>

            <Button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 text-white">Update Project</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
