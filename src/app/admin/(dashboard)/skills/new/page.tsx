import { addSkill } from '../actions'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function NewSkillPage() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/skills">
          <Button variant="outline" size="icon" className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800">
            <ArrowLeft className="w-4 h-4" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-50">Add Skill</h1>
        </div>
      </div>

      <Card className="bg-zinc-900 border-zinc-800 text-zinc-50 max-w-2xl">
        <CardHeader>
          <CardTitle>Skill Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={addSkill} className="space-y-4">
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="name">Skill Name</Label>
                <Input id="name" name="name" required className="bg-zinc-800 border-zinc-700" placeholder="e.g. Python" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="category">Category</Label>
                <Input id="category" name="category" required className="bg-zinc-800 border-zinc-700" placeholder="e.g. Programming" />
              </div>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-2">
                <Label htmlFor="progress">Proficiency (0-100)</Label>
                <Input id="progress" name="progress" type="number" min="0" max="100" defaultValue="80" required className="bg-zinc-800 border-zinc-700" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="years_of_experience">Years of Experience</Label>
                <Input id="years_of_experience" name="years_of_experience" type="number" step="0.5" defaultValue="1" required className="bg-zinc-800 border-zinc-700" />
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="icon_name">Lucide Icon Name (optional)</Label>
              <Input id="icon_name" name="icon_name" className="bg-zinc-800 border-zinc-700" placeholder="e.g. Code2" />
            </div>

            <Button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700">Save Skill</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
