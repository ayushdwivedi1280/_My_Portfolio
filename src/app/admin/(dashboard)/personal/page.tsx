import { getPersonalInfo } from './actions'
import { PersonalForm } from './personal-form'

export default async function PersonalPage() {
  const data = await getPersonalInfo()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-50">Personal Info</h1>
        <p className="text-zinc-400 mt-2">Manage your core identity and profile picture.</p>
      </div>

      <PersonalForm data={data} />
    </div>
  )
}