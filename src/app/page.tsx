import { createClient } from '@/lib/supabase/server'
import { Hero } from '@/components/portfolio/hero'
import { GlobalBackground } from '@/components/portfolio/global-background'
import { Skills } from '@/components/portfolio/skills'
import { Projects } from '@/components/portfolio/projects'
import { Experience } from '@/components/portfolio/experience'
import { Education } from '@/components/portfolio/education'
import { Certificates } from '@/components/portfolio/certificates'
import { BlogPreview } from '@/components/portfolio/blog-preview'
import { Contact } from '@/components/portfolio/contact'

export const revalidate = 60; // Revalidate every minute

export default async function Home() {
  const supabase = await createClient()

  // Fetch Hero Data & Avatar
  const { data: heroData } = await supabase.from('hero_section').select('*').limit(1).single()
  const { data: profileData } = await supabase.from('profiles').select('avatar_url, avatar_size, avatar_fit').limit(1).single()
  const { data: socialRes } = await supabase.from('social_links').select('*')
  const { data: themeRes } = await supabase.from('site_settings').select('*').limit(1).maybeSingle()
  
  const socials = (socialRes || []).reduce((acc: any, link: any) => {
    acc[link.platform.toLowerCase()] = link.url
    return acc
  }, {})
  
  const fullHeroData = heroData ? { 
    ...heroData, 
    avatar_url: profileData?.avatar_url,
    avatar_size: profileData?.avatar_size || 'md',
    avatar_fit: profileData?.avatar_fit || 'cover',
    socials,
    theme: themeRes || null
  } : null;
  
  // Fetch Skills Data
  const { data: skillsData } = await supabase.from('skills').select('*').order('sort_order', { ascending: true })

  // Fetch Projects Data
  const { data: projectsData } = await supabase.from('projects').select('*').order('sort_order', { ascending: true })

  // Fetch New Sections
  const { data: experienceData } = await supabase.from('experience').select('*').order('start_date', { ascending: false })
  const { data: educationData } = await supabase.from('academic').select('*').order('year', { ascending: false })
  const { data: certificatesData } = await supabase.from('certificates').select('*').order('issue_date', { ascending: false })
  const { data: blogData } = await supabase.from('blog_posts').select('*').eq('is_published', true).order('created_at', { ascending: false }).limit(3)

  // Fallback data if DB is empty
  const defaultHero = {
    greeting: "Hi,",
    name: "Ayush Dwivedi",
    roles: ["Data Analyst", "Machine Learning Engineer", "Software Developer"],
    resume_url: "#",
    avatar_url: profileData?.avatar_url,
    avatar_size: profileData?.avatar_size || 'md',
    avatar_fit: profileData?.avatar_fit || 'cover',
    socials: {},
    theme: themeRes || null
  }

  return (
    <main className="min-h-screen font-sans selection:bg-cyan-500/30 text-foreground">
      <GlobalBackground theme={themeRes} />
      <Hero data={fullHeroData || defaultHero} />
      
      {skillsData && skillsData.length > 0 && (
        <Skills skills={skillsData} />
      )}
      
      {projectsData && projectsData.length > 0 && (
        <Projects projects={projectsData} />
      )}
      
      {/* Dynamic sections that render if data exists */}
      {experienceData && experienceData.length > 0 && (
        <Experience experience={experienceData} />
      )}
      
      {educationData && educationData.length > 0 && (
        <Education education={educationData} />
      )}
      
      {certificatesData && certificatesData.length > 0 && (
        <Certificates certificates={certificatesData} />
      )}
      
      {blogData && blogData.length > 0 && (
        <BlogPreview posts={blogData} />
      )}

      <Contact />
    </main>
  )
}
