"use client"
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card'
import { LineChart, Line, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer, BarChart, Bar } from 'recharts'
import { Eye, TrendingUp, Monitor } from 'lucide-react'

interface AnalyticsChartsProps {
  totalViews: number;
  dailyData: { date: string; views: number }[];
  topPages: { path: string; views: number }[];
}

export function AnalyticsCharts({ totalViews, dailyData, topPages }: AnalyticsChartsProps) {
  return (
    <div className="space-y-6">
      {/* Stat Cards */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-zinc-400 text-sm font-medium">Total Site Views</p>
              <h3 className="text-3xl font-bold text-zinc-50 mt-1">{totalViews}</h3>
            </div>
            <div className="p-4 bg-cyan-950/50 rounded-full">
              <Eye className="w-6 h-6 text-cyan-400" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-zinc-400 text-sm font-medium">Top Performing Page</p>
              <h3 className="text-xl font-bold text-zinc-50 mt-1 truncate max-w-[150px]">
                {topPages.length > 0 ? topPages[0].path : 'N/A'}
              </h3>
            </div>
            <div className="p-4 bg-amber-950/50 rounded-full">
              <TrendingUp className="w-6 h-6 text-amber-400" />
            </div>
          </CardContent>
        </Card>
        <Card className="bg-zinc-900 border-zinc-800">
          <CardContent className="p-6 flex items-center justify-between">
            <div>
              <p className="text-zinc-400 text-sm font-medium">Total Pages Tracked</p>
              <h3 className="text-3xl font-bold text-zinc-50 mt-1">{topPages.length}</h3>
            </div>
            <div className="p-4 bg-purple-950/50 rounded-full">
              <Monitor className="w-6 h-6 text-purple-400" />
            </div>
          </CardContent>
        </Card>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Line Chart for Traffic */}
        <Card className="bg-zinc-900 border-zinc-800 lg:col-span-2">
          <CardHeader>
            <CardTitle className="text-zinc-100">Traffic (Last 30 Days)</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="h-[300px] w-full">
              <ResponsiveContainer width="100%" height="100%">
                <LineChart data={dailyData}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#27272a" vertical={false} />
                  <XAxis 
                    dataKey="date" 
                    stroke="#a1a1aa" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                  />
                  <YAxis 
                    stroke="#a1a1aa" 
                    fontSize={12} 
                    tickLine={false} 
                    axisLine={false} 
                    tickFormatter={(value) => `${value}`} 
                  />
                  <Tooltip 
                    contentStyle={{ backgroundColor: '#18181b', borderColor: '#27272a', borderRadius: '8px' }}
                    itemStyle={{ color: '#22d3ee' }}
                  />
                  <Line 
                    type="monotone" 
                    dataKey="views" 
                    stroke="#22d3ee" 
                    strokeWidth={3}
                    dot={{ r: 4, fill: '#18181b', stroke: '#22d3ee', strokeWidth: 2 }}
                    activeDot={{ r: 6, fill: '#22d3ee' }}
                  />
                </LineChart>
              </ResponsiveContainer>
            </div>
          </CardContent>
        </Card>

        {/* Top Pages List */}
        <Card className="bg-zinc-900 border-zinc-800">
          <CardHeader>
            <CardTitle className="text-zinc-100">Top Pages</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {topPages.slice(0, 7).map((page, i) => (
                <div key={i} className="flex items-center justify-between">
                  <span className="text-zinc-400 text-sm truncate pr-4" title={page.path}>
                    {page.path === '/' ? 'Home' : page.path.replace('/blog/', 'Blog: ')}
                  </span>
                  <span className="text-zinc-100 font-medium bg-zinc-800 px-2 py-1 rounded text-xs">
                    {page.views}
                  </span>
                </div>
              ))}
              {topPages.length === 0 && (
                <p className="text-zinc-500 text-sm text-center py-4">No data available yet.</p>
              )}
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  )
}
