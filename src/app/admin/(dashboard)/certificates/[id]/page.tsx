import { getItemById, updateItem } from '../actions'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'
import { notFound } from 'next/navigation'

export default async function EditCertificationsPage(props: { params: Promise<{ id: string }> }) {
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
        <Link href="/admin/certificates">
          <Button variant="outline" size="icon" className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800">
            <ArrowLeft className="w-4 h-4 text-zinc-300" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-50">Edit Certifications</h1>
        </div>
      </div>

      <Card className="bg-zinc-900 border-zinc-800 text-zinc-50 max-w-3xl">
        <CardHeader>
          <CardTitle>Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={updateItemWithId} className="space-y-6">
            <div className="space-y-2">
              <Label htmlFor="title">Certificate Title</Label>
              <Input id="title" name="title" type="text" defaultValue={item.title} required className="bg-zinc-800 border-zinc-700" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="organization">Organization</Label>
              <Input id="organization" name="organization" type="text" defaultValue={item.organization || ''} className="bg-zinc-800 border-zinc-700" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="issue_date">Issue Date</Label>
              <Input id="issue_date" name="issue_date" type="date" defaultValue={item.issue_date || ''} className="bg-zinc-800 border-zinc-700" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="credential_id">Credential ID</Label>
              <Input id="credential_id" name="credential_id" type="text" defaultValue={item.credential_id || ''} className="bg-zinc-800 border-zinc-700" />
            </div>
            <div className="space-y-2">
              <Label htmlFor="credential_url">Credential URL</Label>
              <Input id="credential_url" name="credential_url" type="text" defaultValue={item.credential_url || ''} className="bg-zinc-800 border-zinc-700" />
            </div>

            <div className="space-y-4 p-4 border border-zinc-800 rounded-lg bg-zinc-900/50">
              <div className="space-y-2">
                <Label htmlFor="image_file" className="text-cyan-400">Upload Certificate Image</Label>
                <Input id="image_file" name="image_file" type="file" accept="image/*" className="bg-zinc-800 border-zinc-700 file:text-zinc-50 file:bg-zinc-700 hover:file:bg-zinc-600 file:border-0 file:rounded-md file:px-4 file:py-1 file:mr-4 cursor-pointer" />
              </div>
              <div className="space-y-2">
                <Label htmlFor="image_url" className="text-zinc-400 text-sm">OR paste an Image URL</Label>
                <Input id="image_url" name="image_url" className="bg-zinc-800 border-zinc-700" placeholder="https://example.com/certificate.jpg" />
              </div>
              {item.certificate_image && (
                <p className="text-xs text-emerald-400 mt-2">Leave these blank to keep the current image.</p>
              )}
            </div>
            <Button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 text-white">Update</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
