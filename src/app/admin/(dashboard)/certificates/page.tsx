import { getItems, deleteItem } from './actions'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, Trash2, Edit } from 'lucide-react'
import Link from 'next/link'

export default async function CertificationsPage() {
  const items = await getItems()

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-50">Certifications</h1>
          <p className="text-zinc-400 mt-2">Manage your certifications.</p>
        </div>
        <Link href="/admin/certificates/new">
          <Button className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700 text-white">
            <Plus className="w-4 h-4" /> Add Certifications
          </Button>
        </Link>
      </div>

      <Card className="bg-zinc-900 border-zinc-800 text-zinc-50">
        <CardHeader>
          <CardTitle>All Certifications</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border border-zinc-800 overflow-x-auto">
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead className="text-xs text-zinc-400 bg-zinc-900/50 uppercase border-b border-zinc-800">
                <tr>
                  <th className="px-6 py-3">Certificate Title</th>
                  <th className="px-6 py-3">Organization</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items?.map((item: any) => (
                  <tr key={item.id} className="border-b border-zinc-800 hover:bg-zinc-800/50">
                    <td className="px-6 py-4 font-medium">{item.title}</td>
                    <td className="px-6 py-4 text-zinc-400">{item.organization}</td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex justify-end gap-2">
                        <Link href={`/admin/certificates/${item.id}`}>
                          <Button variant="ghost" size="sm" className="text-blue-400 hover:text-blue-300 hover:bg-blue-950">
                            <Edit className="w-4 h-4" />
                          </Button>
                        </Link>
                        <form action={async () => {
                          'use server'
                          await deleteItem(item.id)
                        }}>
                          <Button variant="ghost" size="sm" type="submit" className="text-red-400 hover:text-red-300 hover:bg-red-950">
                            <Trash2 className="w-4 h-4" />
                          </Button>
                        </form>
                      </div>
                    </td>
                  </tr>
                ))}
                {!items?.length && (
                  <tr>
                    <td colSpan={3} className="px-6 py-8 text-center text-zinc-500">
                      No records found. Add your first certifications!
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </CardContent>
      </Card>
    </div>
  )
}
