'use client'

import { useState } from 'react'
import ProjectCard from '@/components/ProjectCard'
import ScrollReveal from '@/components/ScrollReveal'
import { Button } from '@/components/ui/button'
import { ArrowRight } from 'lucide-react'

const projects = [
  {
    title: 'Enterprise Workforce Management System',
    description: 'A comprehensive platform enabling real-time employee tracking, intelligent shift scheduling, and performance analytics. Built for organizations managing hundreds of staff across multiple locations.',
    outcomes: [
      'Reduced scheduling conflicts by 85% with automated conflict resolution',
      'Improved employee engagement with mobile tracking and notifications',
      'Real-time insights driving operational efficiency improvements',
    ],
    techStack: ['Next.js', 'TypeScript', 'PostgreSQL', 'Real-time APIs', 'AWS'],
    category: 'Client Work',
    status: 'completed' as const,
    featured: true,
  },
  {
    title: 'SaaS Analytics Dashboard',
    description: 'High-performance analytics platform processing millions of events with real-time visualizations and custom reports.',
    outcomes: [
      '10x faster query performance with optimized database design',
      'Self-service reporting reduces support tickets by 60%',
      'Customers gain actionable business insights in real-time',
    ],
    techStack: ['React', 'Node.js', 'MongoDB', 'Redis', 'D3.js'],
    category: 'Projects',
    status: 'completed' as const,
    featured: false,
  },
  {
    title: 'E-Commerce Platform Redesign',
    description: 'Complete redesign and rebuild of legacy e-commerce system to modern architecture with improved UX.',
    outcomes: [
      'Conversion rate increased by 40% with improved checkout flow',
      'Page load times reduced to under 2 seconds',
      'Mobile revenue now exceeds desktop revenue',
    ],
    techStack: ['Next.js', 'Stripe', 'PostgreSQL', 'Tailwind CSS', 'Vercel'],
    category: 'Client Work',
    status: 'completed' as const,
    featured: false,
  },
  {
    title: 'Custom CRM Solution',
    description: 'Tailored CRM system designed specifically for B2B sales teams with advanced pipeline management.',
    outcomes: [
      'Sales team productivity increased by 50% with automated workflows',
      'Deal cycle time reduced by 30% with better visibility',
      'Seamless Salesforce integration enabling data synchronization',
    ],
    techStack: ['Next.js', 'GraphQL', 'PostgreSQL', 'React Query', 'Salesforce API'],
    category: 'Case Studies',
    status: 'completed' as const,
    featured: false,
  },
  {
    title: 'AI-Powered Content Platform',
    description: 'An intelligent content management system leveraging AI for automated categorization, search, and recommendations.',
    outcomes: [
      'Content discovery improved by 3x with AI-driven recommendations',
      'Editorial workflow reduced from days to hours',
      'User engagement up 65% with personalized content feeds',
    ],
    techStack: ['Next.js', 'OpenAI', 'Pinecone', 'PostgreSQL', 'Vercel'],
    category: 'Case Studies',
    status: 'completed' as const,
    featured: false,
  },
  {
    title: 'HealthTech Patient Portal',
    description: 'A secure, HIPAA-compliant patient portal for telehealth consultations, appointment scheduling, and medical records management.',
    outcomes: [
      'Reduced appointment no-shows by 40% with automated reminders',
      'Patient satisfaction scores increased from 3.2 to 4.7/5',
      'Seamless integration with existing EHR systems',
    ],
    techStack: ['React', 'Node.js', 'PostgreSQL', 'WebRTC', 'AWS'],
    category: 'Upcoming',
    status: 'upcoming' as const,
    featured: false,
  },
]

const tabs = ['All', 'Client Work', 'Projects', 'Case Studies', 'Upcoming']

export default function WorkPage() {
  const [activeTab, setActiveTab] = useState('All')

  const filteredProjects = activeTab === 'All'
    ? projects
    : projects.filter(p => p.category === activeTab)

  return (
    <main className="min-h-screen">
      {/* Hero Section */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-secondary/20 to-background">
        <div className="max-w-7xl mx-auto text-center space-y-4">
          <p className="text-primary font-semibold text-sm uppercase tracking-widest">Portfolio</p>
          <h1 className="text-5xl md:text-6xl font-bold text-foreground text-balance leading-tight">
            Our <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Work</span>
          </h1>
          <p className="text-lg text-foreground/70 max-w-3xl mx-auto leading-relaxed">
            Showcasing real projects that solved complex problems and delivered measurable results for our clients.
          </p>
        </div>
      </section>

      {/* Tab Filters */}
      <section className="px-4 sm:px-6 lg:px-8 pb-4">
        <div className="max-w-7xl mx-auto">
          <ScrollReveal>
            <div className="flex flex-wrap gap-2 justify-center">
              {tabs.map((tab) => (
                <button
                  key={tab}
                  onClick={() => setActiveTab(tab)}
                  className={`px-5 py-2 rounded-full text-sm font-medium transition-all duration-300 ${
                    activeTab === tab
                      ? 'bg-primary text-white shadow-lg'
                      : 'bg-secondary/60 text-foreground/70 hover:bg-secondary hover:text-foreground border border-border/50'
                  }`}
                >
                  {tab}
                  {tab !== 'All' && (
                    <span className={`ml-1.5 text-xs ${activeTab === tab ? 'text-white/70' : 'text-foreground/40'}`}>
                      {projects.filter(p => p.category === tab).length}
                    </span>
                  )}
                </button>
              ))}
            </div>
          </ScrollReveal>
        </div>
      </section>

      {/* Projects Grid */}
      <section className="py-10 md:py-14 px-4 sm:px-6 lg:px-8">
        <div className="max-w-7xl mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {filteredProjects.map((project, i) => (
              <ScrollReveal key={project.title} delay={i * 80}>
                <ProjectCard
                  title={project.title}
                  description={project.description}
                  outcomes={project.outcomes}
                  techStack={project.techStack}
                  category={project.category}
                  status={project.status}
                  featured={project.featured}
                />
              </ScrollReveal>
            ))}
          </div>

          {filteredProjects.length === 0 && (
            <div className="text-center py-16 text-foreground/50">
              <p className="text-lg">No projects in this category yet.</p>
              <p className="text-sm mt-1">Check back soon — we're always working on something new.</p>
            </div>
          )}
        </div>
      </section>

      {/* CTA */}
      <section className="py-14 md:py-20 px-4 sm:px-6 lg:px-8 bg-gradient-to-b from-background to-secondary/20">
        <ScrollReveal>
          <div className="max-w-4xl mx-auto text-center space-y-6">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground text-balance">
              Interested in Our Approach?
            </h2>
            <p className="text-lg text-foreground/70">
              Let's discuss how we can apply our expertise to your next project.
            </p>
            <div className="flex flex-col sm:flex-row gap-3 justify-center">
              <Button
                size="lg"
                className="gap-2 bg-primary text-white hover:bg-primary/90 shadow-lg hover:shadow-xl transition-all group"
                onClick={() => window.open('https://calendly.com', '_blank')}
              >
                Start a Project
                <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => window.location.href = '/services'}
              >
                Explore Services
              </Button>
            </div>
          </div>
        </ScrollReveal>
      </section>
    </main>
  )
}
