import { createClient } from '@/lib/supabase/server'
import { AnalyticsCharts } from './analytics-charts'

export const dynamic = 'force-dynamic'

export default async function AnalyticsPage() {
  const supabase = await createClient()

  // Fetch page views (we'll fetch all for simplicity, but in a real app you'd paginate or filter by date)
  const { data: views, error } = await supabase
    .from('page_views')
    .select('path, created_at')
    .order('created_at', { ascending: false })

  // If table doesn't exist yet, we handle gracefully
  const allViews = views || []

  const totalViews = allViews.length

  // Calculate Top Pages
  const pageCounts: Record<string, number> = {}
  allViews.forEach(v => {
    pageCounts[v.path] = (pageCounts[v.path] || 0) + 1
  })
  
  const topPages = Object.entries(pageCounts)
    .map(([path, count]) => ({ path, views: count }))
    .sort((a, b) => b.views - a.views)

  // Calculate Daily Views for the last 30 days
  const dailyCounts: Record<string, number> = {}
  
  // Initialize last 30 days with 0
  for (let i = 29; i >= 0; i--) {
    const d = new Date()
    d.setDate(d.getDate() - i)
    const dateStr = d.toISOString().split('T')[0]
    dailyCounts[dateStr] = 0
  }

  // Populate actual counts
  allViews.forEach(v => {
    const dateStr = v.created_at.split('T')[0]
    if (dailyCounts[dateStr] !== undefined) {
      dailyCounts[dateStr]++
    }
  })

  // Format for Recharts
  const dailyData = Object.entries(dailyCounts).map(([date, count]) => ({
    date: date.substring(5), // MM-DD
    views: count
  }))

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-zinc-50 capitalize">Analytics</h1>
        <p className="text-zinc-400 mt-2">Monitor your website traffic and visitor engagement.</p>
      </div>

      <AnalyticsCharts 
        totalViews={totalViews} 
        dailyData={dailyData} 
        topPages={topPages} 
      />
    </div>
  )
}