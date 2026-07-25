import { getItemById, updateItem } from '../actions'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { notFound } from 'next/navigation'

export default async function EditEducationPage(props: { params: Promise<{ id: string }> }) {
  const params = await props.params;
  const id = parseInt(params.id, 10);
  
  if (isNaN(id)) {
    notFound();
  }

  const item = await getItemById(id)
  
  if (!item) {
    notFound();
  }

  const updateItemWithId = updateItem.bind(null, id)

  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/academic">
          <Button variant="outline" size="icon" className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800">
            <ArrowLeft className="w-4 h-4 text-zinc-300" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-50">Edit Education</h1>
        </div>
      </div>

      <Card className="bg-zinc-900 border-zinc-800 text-zinc-50 max-w-3xl">
        <CardHeader>
          <CardTitle>Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={updateItemWithId} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="degree">Degree</Label>
              <Input id="degree" name="degree" type="text" defaultValue={item.degree} required className="bg-zinc-800 border-zinc-700" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="institute">Institute</Label>
              <Input id="institute" name="institute" type="text" defaultValue={item.institute || ''} className="bg-zinc-800 border-zinc-700" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="university">University / Board</Label>
              <Input id="university" name="university" type="text" defaultValue={item.university || ''} className="bg-zinc-800 border-zinc-700" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="year">Year</Label>
              <Input id="year" name="year" type="text" defaultValue={item.year || ''} className="bg-zinc-800 border-zinc-700" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="percentage_cgpa">Percentage / CGPA</Label>
              <Input id="percentage_cgpa" name="percentage_cgpa" type="text" defaultValue={item.percentage_cgpa || ''} className="bg-zinc-800 border-zinc-700" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="description">Description</Label>
              <Textarea id="description" name="description" defaultValue={item.description || ''} className="bg-zinc-800 border-zinc-700 min-h-[100px]" />
            </div>
            <Button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 text-white">Update</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
