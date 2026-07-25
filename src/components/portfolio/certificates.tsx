"use client"
import { motion } from 'framer-motion'
import { ExternalLink, Award } from 'lucide-react'
import { Card, CardContent } from '@/components/ui/card'
import Link from 'next/link'

interface CertificateItem {
  id: number
  title: string
  organization: string
  issue_date: string | null
  credential_id: string | null
  credential_url: string | null
  certificate_image: string | null
}

export function Certificates({ certificates }: { certificates: CertificateItem[] }) {
  if (!certificates || certificates.length === 0) return null

  return (
    <section id="certificates" className="py-24 px-6 md:px-12 bg-white/60 dark:bg-zinc-950/60 backdrop-blur-md">
      <div className="max-w-6xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-16"
        >
          <h2 className="text-3xl md:text-5xl font-bold mb-4"><span className="text-emerald-400">Certifications</span></h2>
          <p className="text-zinc-600 dark:text-zinc-400 text-lg">Professional credentials and completed courses.</p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {certificates.map((cert, index) => (
            <motion.div
              key={cert.id}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
            >
              <Card className="h-full bg-zinc-100 dark:bg-white/40 dark:bg-zinc-900/40 backdrop-blur-sm/50 border-zinc-200 dark:border-zinc-800 hover:border-emerald-500/50 transition-colors overflow-hidden group flex flex-col">
                {cert.certificate_image ? (
                  <a href={cert.certificate_image} target="_blank" rel="noopener noreferrer" className="block cursor-pointer">
                    <div className="h-48 w-full overflow-hidden border-b border-zinc-200 dark:border-zinc-800">
                      <img 
                        src={cert.certificate_image} 
                        alt={cert.title} 
                        className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                  </a>
                ) : (
                  <div className="h-48 w-full bg-zinc-200 dark:bg-zinc-800/50 border-b border-zinc-200 dark:border-zinc-800 flex items-center justify-center">
                    <Award className="w-12 h-12 text-emerald-500/30" />
                  </div>
                )}
                
                <CardContent className="p-6 flex-1 flex flex-col">
                  <h3 className="text-xl font-bold text-zinc-100 mb-2 leading-tight">{cert.title}</h3>
                  <p className="text-emerald-400 font-medium mb-4">{cert.organization}</p>
                  
                  <div className="mt-auto space-y-4">
                    {cert.issue_date && (
                      <p className="text-xs text-zinc-500 dark:text-zinc-600 dark:text-zinc-400">
                        Issued: {new Date(cert.issue_date).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
                      </p>
                    )}
                    
                    {cert.credential_url && (
                      <Link 
                        href={cert.credential_url} 
                        target="_blank" 
                        rel="noreferrer"
                        className="inline-flex items-center text-sm font-medium text-zinc-700 dark:text-zinc-300 hover:text-emerald-400 transition-colors"
                      >
                        Verify Credential <ExternalLink className="w-3 h-3 ml-1.5" />
                      </Link>
                    )}
                  </div>
                </CardContent>
              </Card>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
