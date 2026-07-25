import { addProject } from '../actions'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function NewProjectPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/projects">
          <Button variant="outline" size="icon" className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800">
            <ArrowLeft className="w-4 h-4 text-zinc-300" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-50">Add Project</h1>
        </div>
      </div>

      <Card className="bg-zinc-900 border-zinc-800 text-zinc-50 max-w-3xl">
        <CardHeader>
          <CardTitle>Project Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={addProject} className="space-y-6">
            
            <div className="space-y-2">
              <Label htmlFor="title">Project Title</Label>
              <Input id="title" name="title" required className="bg-zinc-800 border-zinc-700" placeholder="e.g. AI Disease Prediction" />
            </div>

            <div className="space-y-2">
              <Label htmlFor="category">Category</Label>
              <Input id="category" name="category" required className="bg-zinc-800 border-zinc-700" placeholder="e.g. Machine Learning" />
            </div>

            <div className="space-y-4 p-4 border border-zinc-800 rounded-lg bg-zinc-900/50">
              <div className="space-y-2">
                <Label htmlFor="image_file" className="text-cyan-400">Upload Project Thumbnail</Label>
                <Input id="image_file" name="image_file" type="file" accept="image/*" className="bg-zinc-800 border-zinc-700 file:text-zinc-50 file:bg-zinc-700 hover:file:bg-zinc-600 file:border-0 file:rounded-md file:px-4 file:py-1 file:mr-4 cursor-pointer" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="image_url" className="text-zinc-400 text-sm">OR paste an Image URL</Label>
                <Input id="image_url" name="image_url" className="bg-zinc-800 border-zinc-700" placeholder="https://example.com/project-thumbnail.jpg" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" name="description" required className="bg-zinc-800 border-zinc-700 min-h-[100px]" placeholder="Brief overview of the project..." />
            </div>

            <div className="space-y-2">
              <Label htmlFor="tech_stack">Tech Stack (comma separated)</Label>
              <Input id="tech_stack" name="tech_stack" className="bg-zinc-800 border-zinc-700" placeholder="e.g. Python, TensorFlow, Pandas" />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="github_link">GitHub Link (optional)</Label>
                <Input id="github_link" name="github_link" type="url" className="bg-zinc-800 border-zinc-700" placeholder="https://github.com/..." />
              </div>
              <div className="space-y-2">
                <Label htmlFor="live_demo">Live Demo URL (optional)</Label>
                <Input id="live_demo" name="live_demo" type="url" className="bg-zinc-800 border-zinc-700" placeholder="https://demo.com/..." />
              </div>
            </div>

            <Button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700">Save Project</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
