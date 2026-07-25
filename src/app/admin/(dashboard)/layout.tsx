import { ReactNode } from 'react'
import Link from 'next/link'
import { getPersonalInfo } from './personal/actions'
import { 
  LayoutDashboard, User, Briefcase, FileText, FolderGit2, 
  Award, GraduationCap, PenTool, Mail, Settings, LogOut, Code, ChartBar
} from 'lucide-react'
import { logout } from '../login/actions'

const navItems = [
  { href: '/admin', icon: LayoutDashboard, label: 'Overview' },
  { href: '/admin/personal', icon: User, label: 'Personal Info' },
  { href: '/admin/skills', icon: Code, label: 'Skills' },
  { href: '/admin/projects', icon: FolderGit2, label: 'Projects' },
  { href: '/admin/experience', icon: Briefcase, label: 'Experience' },
  { href: '/admin/academic', icon: GraduationCap, label: 'Education' },
  { href: '/admin/certificates', icon: Award, label: 'Certifications' },
  { href: '/admin/achievements', icon: Award, label: 'Achievements' },
  { href: '/admin/blog', icon: PenTool, label: 'Blog' },
  { href: '/admin/messages', icon: Mail, label: 'Messages' },
  { href: '/admin/analytics', icon: ChartBar, label: 'Analytics' },
  { href: '/admin/settings', icon: Settings, label: 'Settings' },
]

export default async function AdminLayout({ children }: { children: ReactNode }) {
  const data = await getPersonalInfo()
  const avatarUrl = data?.profile?.avatar_url
  const fullName = data?.profile?.full_name || 'Admin Session'

  return (
    <div className="min-h-screen bg-zinc-950 text-zinc-50 flex">
      {/* Sidebar */}
      <aside className="w-64 bg-zinc-900 border-r border-zinc-800 flex flex-col hidden md:flex">
        <div className="h-16 flex items-center px-6 border-b border-zinc-800">
          <span className="text-xl font-bold bg-gradient-to-r from-blue-400 to-cyan-400 bg-clip-text text-transparent">
            Portfolio Admin
          </span>
        </div>
        <nav className="flex-1 overflow-y-auto py-4 px-3 space-y-1">
          {navItems.map((item) => {
            const Icon = item.icon
            return (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center gap-3 px-3 py-2 rounded-md text-sm font-medium text-zinc-400 hover:text-zinc-50 hover:bg-zinc-800/50 transition-colors"
              >
                <Icon className="w-4 h-4" />
                {item.label}
              </Link>
            )
          })}
        </nav>
        <div className="p-4 border-t border-zinc-800">
          <form action={logout}>
            <button className="flex items-center gap-3 px-3 py-2 w-full rounded-md text-sm font-medium text-red-400 hover:bg-red-500/10 transition-colors">
              <LogOut className="w-4 h-4" />
              Sign Out
            </button>
          </form>
        </div>
      </aside>

      {/* Main Content */}
      <main className="flex-1 flex flex-col min-w-0">
        <header className="h-16 flex items-center justify-end px-8 border-b border-zinc-800 bg-zinc-900/50 backdrop-blur-sm">
          <div className="flex items-center gap-4">
            <span className="text-sm text-zinc-400">{fullName}</span>
            <div className="w-8 h-8 rounded-full bg-zinc-800 flex items-center justify-center overflow-hidden border border-zinc-700">
              {avatarUrl ? (
                <img src={avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                <User className="w-4 h-4 text-zinc-400" />
              )}
            </div>
          </div>
        </header>
        <div className="flex-1 p-8 overflow-y-auto">
          {children}
        </div>
      </main>
    </div>
  )
}
