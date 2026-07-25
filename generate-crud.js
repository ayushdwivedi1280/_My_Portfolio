const fs = require('fs');
const path = require('path');

const modules = [
  {
    name: 'experience',
    title: 'Experience',
    table: 'experience',
    fields: [
      { name: 'title', label: 'Job Title', type: 'text' },
      { name: 'company', label: 'Company', type: 'text' },
      { name: 'location', label: 'Location', type: 'text' },
      { name: 'type', label: 'Type (e.g. Internship)', type: 'text' },
      { name: 'start_date', label: 'Start Date', type: 'date' },
      { name: 'end_date', label: 'End Date', type: 'date' },
      { name: 'description', label: 'Description', type: 'textarea' }
    ]
  },
  {
    name: 'academic',
    title: 'Education',
    table: 'academic',
    fields: [
      { name: 'degree', label: 'Degree', type: 'text' },
      { name: 'institute', label: 'Institute', type: 'text' },
      { name: 'university', label: 'University / Board', type: 'text' },
      { name: 'year', label: 'Year', type: 'text' },
      { name: 'percentage_cgpa', label: 'Percentage / CGPA', type: 'text' },
      { name: 'description', label: 'Description', type: 'textarea' }
    ]
  },
  {
    name: 'certificates',
    title: 'Certifications',
    table: 'certificates',
    fields: [
      { name: 'title', label: 'Certificate Title', type: 'text' },
      { name: 'organization', label: 'Organization', type: 'text' },
      { name: 'issue_date', label: 'Issue Date', type: 'date' },
      { name: 'credential_id', label: 'Credential ID', type: 'text' },
      { name: 'credential_url', label: 'Credential URL', type: 'text' }
    ]
  },
  {
    name: 'achievements',
    title: 'Achievements',
    table: 'achievements',
    fields: [
      { name: 'title', label: 'Title', type: 'text' },
      { name: 'category', label: 'Category', type: 'text' },
      { name: 'date', label: 'Date', type: 'date' },
      { name: 'link', label: 'Link', type: 'text' },
      { name: 'description', label: 'Description', type: 'textarea' }
    ]
  }
];

const basePath = path.join(__dirname, 'src', 'app', 'admin', '(dashboard)');

modules.forEach(mod => {
  const dirPath = path.join(basePath, mod.name);
  const newDirPath = path.join(dirPath, 'new');
  
  if (!fs.existsSync(newDirPath)) {
    fs.mkdirSync(newDirPath, { recursive: true });
  }

  // Generate actions.ts
  const actionsCode = `'use server'
import { createClient } from '@/lib/supabase/server'
import { revalidatePath } from 'next/cache'
import { redirect } from 'next/navigation'

export async function getItems() {
  const supabase = await createClient()
  const { data, error } = await supabase.from('${mod.table}').select('*').order('id', { ascending: false })
  if (error) throw error
  return data
}

export async function addItem(formData: FormData) {
  const supabase = await createClient()
  
  const payload: any = {}
${mod.fields.map(f => `  payload.${f.name} = formData.get('${f.name}') as string${f.type === 'date' ? " || null" : ""}`).join('\n')}

  const { error } = await supabase.from('${mod.table}').insert(payload)

  if (error) throw error
  
  revalidatePath('/admin/${mod.name}')
  revalidatePath('/')
  redirect('/admin/${mod.name}')
}

export async function deleteItem(id: number) {
  const supabase = await createClient()
  const { error } = await supabase.from('${mod.table}').delete().eq('id', id)
  if (error) throw error
  revalidatePath('/admin/${mod.name}')
  revalidatePath('/')
}
`;
  fs.writeFileSync(path.join(dirPath, 'actions.ts'), actionsCode);

  // Generate page.tsx (List View)
  const pageCode = `import { getItems, deleteItem } from './actions'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Plus, Trash2 } from 'lucide-react'
import Link from 'next/link'

export default async function ${mod.title}Page() {
  const items = await getItems()

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-50">${mod.title}</h1>
          <p className="text-zinc-400 mt-2">Manage your ${mod.title.toLowerCase()}.</p>
        </div>
        <Link href="/admin/${mod.name}/new">
          <Button className="flex items-center gap-2 bg-cyan-600 hover:bg-cyan-700 text-white">
            <Plus className="w-4 h-4" /> Add ${mod.title}
          </Button>
        </Link>
      </div>

      <Card className="bg-zinc-900 border-zinc-800 text-zinc-50">
        <CardHeader>
          <CardTitle>All ${mod.title}</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="rounded-md border border-zinc-800 overflow-x-auto">
            <table className="w-full text-sm text-left whitespace-nowrap">
              <thead className="text-xs text-zinc-400 bg-zinc-900/50 uppercase border-b border-zinc-800">
                <tr>
                  <th className="px-6 py-3">${mod.fields[0].label}</th>
                  <th className="px-6 py-3">${mod.fields[1].label}</th>
                  <th className="px-6 py-3 text-right">Actions</th>
                </tr>
              </thead>
              <tbody>
                {items?.map((item: any) => (
                  <tr key={item.id} className="border-b border-zinc-800 hover:bg-zinc-800/50">
                    <td className="px-6 py-4 font-medium">{item.${mod.fields[0].name}}</td>
                    <td className="px-6 py-4 text-zinc-400">{item.${mod.fields[1].name}}</td>
                    <td className="px-6 py-4 text-right">
                      <form action={async () => {
                        'use server'
                        await deleteItem(item.id)
                      }}>
                        <Button variant="ghost" size="sm" type="submit" className="text-red-400 hover:text-red-300 hover:bg-red-950">
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </form>
                    </td>
                  </tr>
                ))}
                {!items?.length && (
                  <tr>
                    <td colSpan={3} className="px-6 py-8 text-center text-zinc-500">
                      No records found. Add your first ${mod.title.toLowerCase()}!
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
`;
  fs.writeFileSync(path.join(dirPath, 'page.tsx'), pageCode);

  // Generate new/page.tsx (Add Form)
  const newPageCode = `import { addItem } from '../actions'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Textarea } from '@/components/ui/textarea'
import Link from 'next/link'
import { ArrowLeft } from 'lucide-react'

export default function New${mod.title}Page() {
  return (
    <div className="space-y-6">
      <div className="flex items-center gap-4">
        <Link href="/admin/${mod.name}">
          <Button variant="outline" size="icon" className="bg-zinc-900 border-zinc-800 hover:bg-zinc-800">
            <ArrowLeft className="w-4 h-4 text-zinc-300" />
          </Button>
        </Link>
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-zinc-50">Add ${mod.title}</h1>
        </div>
      </div>

      <Card className="bg-zinc-900 border-zinc-800 text-zinc-50 max-w-3xl">
        <CardHeader>
          <CardTitle>Details</CardTitle>
        </CardHeader>
        <CardContent>
          <form action={addItem} className="space-y-6">
${mod.fields.map(f => {
  if (f.type === 'textarea') {
    return `            <div className="space-y-2">
              <Label htmlFor="${f.name}">${f.label}</Label>
              <Textarea id="${f.name}" name="${f.name}" className="bg-zinc-800 border-zinc-700 min-h-[100px]" />
            </div>`;
  }
  return `            <div className="space-y-2">
              <Label htmlFor="${f.name}">${f.label}</Label>
              <Input id="${f.name}" name="${f.name}" type="${f.type === 'date' ? 'date' : 'text'}" ${f.name === mod.fields[0].name ? 'required' : ''} className="bg-zinc-800 border-zinc-700" />
            </div>`;
}).join('\n')}
            <Button type="submit" className="w-full bg-cyan-600 hover:bg-cyan-700 text-white">Save</Button>
          </form>
        </CardContent>
      </Card>
    </div>
  )
}
`;
  fs.writeFileSync(path.join(newDirPath, 'page.tsx'), newPageCode);

});

console.log('Successfully generated CRUD for all remaining sections');
