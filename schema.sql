-- Portfolio Supabase Schema

-- Users table (extends Supabase Auth)
CREATE TABLE IF NOT EXISTS public.profiles (
  id UUID REFERENCES auth.users(id) PRIMARY KEY,
  full_name TEXT,
  avatar_url TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Hero Section
CREATE TABLE IF NOT EXISTS public.hero_section (
  id SERIAL PRIMARY KEY,
  greeting TEXT DEFAULT 'Hi,',
  name TEXT,
  roles TEXT[], -- Array of strings e.g. ['Data Analyst', 'Machine Learning Engineer']
  resume_url TEXT,
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- About Me
CREATE TABLE IF NOT EXISTS public.about_me (
  id SERIAL PRIMARY KEY,
  introduction TEXT,
  career_objective TEXT,
  short_story TEXT,
  current_education TEXT,
  location TEXT,
  languages TEXT[],
  interests TEXT[],
  soft_skills TEXT[],
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Academic
CREATE TABLE IF NOT EXISTS public.academic (
  id SERIAL PRIMARY KEY,
  degree TEXT,
  institute TEXT,
  university TEXT,
  year TEXT,
  percentage_cgpa TEXT,
  description TEXT,
  sort_order INTEGER DEFAULT 0
);

-- Skills
CREATE TABLE IF NOT EXISTS public.skills (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  category TEXT NOT NULL, -- e.g., 'Programming', 'Frontend', 'Data Analytics'
  progress INTEGER DEFAULT 0,
  years_of_experience NUMERIC(3, 1),
  icon_name TEXT, -- name of the lucide icon
  sort_order INTEGER DEFAULT 0
);

-- Projects
CREATE TABLE IF NOT EXISTS public.projects (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE,
  description TEXT,
  category TEXT, -- e.g., 'Data Analysis', 'Machine Learning', 'Java', 'PHP'
  images TEXT[],
  video_demo TEXT,
  github_link TEXT,
  live_demo TEXT,
  tech_stack TEXT[],
  status TEXT DEFAULT 'Completed',
  date_completed DATE,
  tags TEXT[],
  difficulty TEXT,
  duration TEXT,
  role TEXT,
  team_size INTEGER,
  project_report_pdf TEXT,
  project_documentation TEXT,
  features TEXT[],
  challenges TEXT[],
  future_improvements TEXT[],
  is_featured BOOLEAN DEFAULT false,
  sort_order INTEGER DEFAULT 0,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Certificates
CREATE TABLE IF NOT EXISTS public.certificates (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  organization TEXT,
  issue_date DATE,
  credential_id TEXT,
  credential_url TEXT,
  certificate_pdf TEXT,
  certificate_image TEXT,
  skills TEXT[],
  sort_order INTEGER DEFAULT 0
);

-- Achievements
CREATE TABLE IF NOT EXISTS public.achievements (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  category TEXT, -- 'Hackathons', 'Competitions', 'Research', 'Awards', 'Publications'
  description TEXT,
  date DATE,
  link TEXT,
  sort_order INTEGER DEFAULT 0
);

-- Experience
CREATE TABLE IF NOT EXISTS public.experience (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  company TEXT,
  location TEXT,
  type TEXT, -- 'Internship', 'Training', 'Freelancing', 'Volunteer'
  start_date DATE,
  end_date DATE,
  is_current BOOLEAN DEFAULT false,
  description TEXT,
  sort_order INTEGER DEFAULT 0
);

-- Blog Posts
CREATE TABLE IF NOT EXISTS public.blog_posts (
  id SERIAL PRIMARY KEY,
  title TEXT NOT NULL,
  slug TEXT UNIQUE NOT NULL,
  content TEXT, -- Markdown
  excerpt TEXT,
  cover_image TEXT,
  categories TEXT[],
  tags TEXT[],
  reading_time INTEGER,
  is_published BOOLEAN DEFAULT false,
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now()),
  updated_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Social Links
CREATE TABLE IF NOT EXISTS public.social_links (
  id SERIAL PRIMARY KEY,
  platform TEXT NOT NULL, -- e.g., 'GitHub', 'LinkedIn', 'LeetCode'
  url TEXT NOT NULL,
  username TEXT,
  icon_name TEXT,
  is_active BOOLEAN DEFAULT true,
  sort_order INTEGER DEFAULT 0
);

-- Contact Messages
CREATE TABLE IF NOT EXISTS public.contact_messages (
  id SERIAL PRIMARY KEY,
  name TEXT NOT NULL,
  email TEXT NOT NULL,
  subject TEXT,
  message TEXT NOT NULL,
  status TEXT DEFAULT 'Unread', -- 'Unread', 'Read', 'Replied'
  created_at TIMESTAMP WITH TIME ZONE DEFAULT timezone('utc'::text, now())
);

-- Set up Row Level Security (RLS)
-- Allow public read access to most tables, but restrict write access to authenticated users

ALTER TABLE public.profiles ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.hero_section ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.about_me ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.academic ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.skills ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.projects ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.certificates ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.achievements ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.experience ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.blog_posts ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.social_links ENABLE ROW LEVEL SECURITY;
ALTER TABLE public.contact_messages ENABLE ROW LEVEL SECURITY;

-- Public read policies
CREATE POLICY "Public profiles are viewable by everyone." ON public.profiles FOR SELECT USING (true);
CREATE POLICY "Hero section is viewable by everyone." ON public.hero_section FOR SELECT USING (true);
CREATE POLICY "About me is viewable by everyone." ON public.about_me FOR SELECT USING (true);
CREATE POLICY "Academic is viewable by everyone." ON public.academic FOR SELECT USING (true);
CREATE POLICY "Skills are viewable by everyone." ON public.skills FOR SELECT USING (true);
CREATE POLICY "Projects are viewable by everyone." ON public.projects FOR SELECT USING (true);
CREATE POLICY "Certificates are viewable by everyone." ON public.certificates FOR SELECT USING (true);
CREATE POLICY "Achievements are viewable by everyone." ON public.achievements FOR SELECT USING (true);
CREATE POLICY "Experience is viewable by everyone." ON public.experience FOR SELECT USING (true);
CREATE POLICY "Published blog posts are viewable by everyone." ON public.blog_posts FOR SELECT USING (is_published = true);
CREATE POLICY "Social links are viewable by everyone." ON public.social_links FOR SELECT USING (is_active = true);

-- Contact messages policy: public can insert, admin can view/manage
CREATE POLICY "Anyone can insert contact messages." ON public.contact_messages FOR INSERT WITH CHECK (true);

-- Authenticated (Admin) full access policies
CREATE POLICY "Authenticated users have full access to profiles" ON public.profiles USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users have full access to hero_section" ON public.hero_section USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users have full access to about_me" ON public.about_me USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users have full access to academic" ON public.academic USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users have full access to skills" ON public.skills USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users have full access to projects" ON public.projects USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users have full access to certificates" ON public.certificates USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users have full access to achievements" ON public.achievements USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users have full access to experience" ON public.experience USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users have full access to blog_posts" ON public.blog_posts USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users have full access to social_links" ON public.social_links USING (auth.role() = 'authenticated');
CREATE POLICY "Authenticated users have full access to contact_messages" ON public.contact_messages USING (auth.role() = 'authenticated');

-- Storage buckets
-- You need to create buckets manually or via API: 'images', 'resumes', 'project_files'
-- Then set RLS on storage.objects similar to above.
