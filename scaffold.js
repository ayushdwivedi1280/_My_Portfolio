const fs = require('fs');
const path = require('path');

const routes = [
  'personal',
  'projects',
  'experience',
  'academic',
  'certificates',
  'achievements',
  'blog',
  'messages',
  'analytics',
  'settings'
];

const basePath = path.join(__dirname, 'src', 'app', 'admin', '(dashboard)');

routes.forEach(route => {
  const dirPath = path.join(basePath, route);
  if (!fs.existsSync(dirPath)) {
    fs.mkdirSync(dirPath, { recursive: true });
  }
  
  const pagePath = path.join(dirPath, 'page.tsx');
  const content = `
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'

export default function ${route.charAt(0).toUpperCase() + route.slice(1)}Page() {
  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-50 capitalize">${route}</h1>
        <p className="text-zinc-400 mt-2">Manage your ${route} section here.</p>
      </div>

      <Card className="bg-zinc-900 border-zinc-800 text-zinc-50">
        <CardHeader>
          <CardTitle>Coming Soon</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="text-zinc-400">This module is being scaffolded and will be available shortly.</p>
        </CardContent>
      </Card>
    </div>
  )
}
  `.trim();
  
  if (!fs.existsSync(pagePath)) {
    fs.writeFileSync(pagePath, content);
  }
});

console.log('Scaffolded missing admin pages');
