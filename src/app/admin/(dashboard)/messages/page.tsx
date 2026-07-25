import { getMessages, deleteMessage } from './actions'
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { Button } from '@/components/ui/button'
import { Trash2 } from 'lucide-react'

export default async function MessagesPage() {
  const messages = await getMessages()

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-50">Messages</h1>
        <p className="text-zinc-400 mt-2">Inbox for contact form submissions.</p>
      </div>

      <Card className="bg-zinc-900 border-zinc-800 text-zinc-50">
        <CardHeader>
          <CardTitle>Inbox</CardTitle>
        </CardHeader>
        <CardContent>
          <div className="space-y-4">
            {messages?.map((msg) => (
              <div key={msg.id} className="p-4 rounded-lg border border-zinc-800 bg-zinc-900/50 flex flex-col md:flex-row gap-4 justify-between">
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="font-semibold text-zinc-100">{msg.name}</span>
                    <span className="text-xs text-zinc-500">&lt;{msg.email}&gt;</span>
                    <span className="text-xs text-zinc-500 ml-2">{new Date(msg.created_at).toLocaleString()}</span>
                  </div>
                  <h4 className="font-medium text-cyan-400">{msg.subject}</h4>
                  <p className="text-sm text-zinc-400 whitespace-pre-wrap">{msg.message}</p>
                </div>
                <div className="flex-shrink-0 self-start md:self-center">
                  <form action={async () => {
                    'use server'
                    await deleteMessage(msg.id)
                  }}>
                    <Button variant="ghost" size="sm" type="submit" className="text-red-400 hover:text-red-300 hover:bg-red-950">
                      <Trash2 className="w-4 h-4 mr-2" /> Delete
                    </Button>
                  </form>
                </div>
              </div>
            ))}
            {!messages?.length && (
              <div className="text-center py-8 text-zinc-500">
                Your inbox is empty.
              </div>
            )}
          </div>
        </CardContent>
      </Card>
    </div>
  )
}