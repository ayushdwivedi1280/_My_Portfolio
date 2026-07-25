import { createClient } from '@/lib/supabase/server'
import { NextRequest, NextResponse } from 'next/server'

export async function POST(req: NextRequest) {
  try {
    const { path } = await req.json()
    if (!path) return NextResponse.json({ error: 'Path is required' }, { status: 400 })

    const user_agent = req.headers.get('user-agent') || 'unknown'
    const supabase = await createClient()

    // We do not wait for the insert to finish or block the response heavily
    const { error } = await supabase.from('page_views').insert({
      path,
      user_agent
    })

    if (error) {
      console.error('Analytics tracking error:', error)
      return NextResponse.json({ error: 'Failed to track' }, { status: 500 })
    }

    return NextResponse.json({ success: true })
  } catch (err) {
    console.error('Analytics tracking exception:', err)
    return NextResponse.json({ error: 'Internal Server Error' }, { status: 500 })
  }
}
