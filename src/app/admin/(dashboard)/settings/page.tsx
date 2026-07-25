import { getThemeSettings } from './actions'
import { PasswordForm } from './password-form'
import { ThemeSettingsForm } from './theme-form'

export default async function SettingsPage() {
  const themeSettings = await getThemeSettings()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-50">Settings</h1>
        <p className="text-zinc-400 mt-2">Manage your account security and portfolio appearance.</p>
      </div>

      <PasswordForm />
      
      <ThemeSettingsForm data={themeSettings} />
    </div>
  )
}