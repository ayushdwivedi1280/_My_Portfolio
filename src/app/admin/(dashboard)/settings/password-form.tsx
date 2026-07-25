"use client"
import { useState } from 'react'
import { updatePassword } from './actions'
import { Card, CardContent, CardHeader, CardTitle, CardDescription } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'

export function PasswordForm() {
  const [status, setStatus] = useState<{ type: 'error' | 'success', message: string } | null>(null)
  const [isSubmitting, setIsSubmitting] = useState(false)

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault()
    setIsSubmitting(true)
    setStatus(null)

    const formData = new FormData(e.currentTarget)
    const res = await updatePassword(formData)

    if (res.error) {
      setStatus({ type: 'error', message: res.error })
    } else if (res.success) {
      setStatus({ type: 'success', message: res.success })
      e.currentTarget.reset()
    }
    
    setIsSubmitting(false)
  }

  return (
    <Card className="bg-zinc-900 border-zinc-800 text-zinc-50 max-w-2xl">
      <CardHeader>
        <CardTitle>Change Password</CardTitle>
        <CardDescription className="text-zinc-400">Update the password you use to log into this dashboard.</CardDescription>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="password">New Password</Label>
            <Input id="password" name="password" type="password" required minLength={6} className="bg-zinc-800 border-zinc-700" />
          </div>

          <div className="space-y-2">
            <Label htmlFor="confirm_password">Confirm New Password</Label>
            <Input id="confirm_password" name="confirm_password" type="password" required minLength={6} className="bg-zinc-800 border-zinc-700" />
          </div>

          {status && (
            <div className={`p-3 rounded-md text-sm ${status.type === 'error' ? 'bg-red-500/10 border border-red-500/20 text-red-400' : 'bg-green-500/10 border border-green-500/20 text-green-400'}`}>
              {status.message}
            </div>
          )}

          <Button type="submit" disabled={isSubmitting} className="w-full bg-cyan-600 hover:bg-cyan-700">
            {isSubmitting ? 'Updating...' : 'Update Password'}
          </Button>
        </form>
      </CardContent>
    </Card>
  )
}
