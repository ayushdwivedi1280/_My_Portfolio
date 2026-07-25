import type { Metadata } from 'next'
import { Inter } from 'next/font/google'
import './globals.css'
import { ThemeProvider } from '@/components/theme-provider'
import { AnalyticsTracker } from '@/components/analytics-tracker'
import { TooltipProvider } from '@/components/ui/tooltip'
import { ThemeToggle } from '@/components/theme-toggle'

const inter = Inter({ subsets: ['latin'] })

export const metadata: Metadata = {
  title: 'Ayush Dwivedi | Portfolio',
  description: 'Personal Portfolio of Ayush Dwivedi - Data Analyst, Machine Learning Engineer, and Software Developer',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className={`${inter.className} bg-background text-foreground antialiased selection:bg-cyan-500/30 selection:text-cyan-200`}>
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          <AnalyticsTracker />
          <TooltipProvider>
            {children}
            <ThemeToggle />
          </TooltipProvider>
        </ThemeProvider>
      </body>
    </html>
  )
}
