'use client'

import Link from 'next/link'
import { Twitter, Linkedin, Github, Mail } from 'lucide-react'

export default function Footer() {
  const currentYear = new Date().getFullYear()

  return (
    <footer className="bg-gradient-to-b from-foreground/98 to-foreground/95 text-background py-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="grid md:grid-cols-5 gap-10 mb-12">
          {/* Brand Column */}
          <div className="md:col-span-2 space-y-4">
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">K&K</span>
              </div>
              <span className="font-bold text-lg">K&K Infotech</span>
            </div>
            <p className="text-background/70 text-sm leading-relaxed max-w-xs">
              Premium software development studio transforming ideas into high-impact digital solutions for forward-thinking businesses.
            </p>
            <div className="flex gap-3 pt-2">
              <button className="w-9 h-9 rounded-lg bg-background/10 hover:bg-background/20 flex items-center justify-center text-background/70 hover:text-background transition-all hover:scale-110">
                <Twitter className="w-4 h-4" />
              </button>
              <button className="w-9 h-9 rounded-lg bg-background/10 hover:bg-background/20 flex items-center justify-center text-background/70 hover:text-background transition-all hover:scale-110">
                <Linkedin className="w-4 h-4" />
              </button>
              <button className="w-9 h-9 rounded-lg bg-background/10 hover:bg-background/20 flex items-center justify-center text-background/70 hover:text-background transition-all hover:scale-110">
                <Github className="w-4 h-4" />
              </button>
              <button className="w-9 h-9 rounded-lg bg-background/10 hover:bg-background/20 flex items-center justify-center text-background/70 hover:text-background transition-all hover:scale-110">
                <Mail className="w-4 h-4" />
              </button>
            </div>
          </div>

          {/* Solutions */}
          <div>
            <h3 className="font-semibold text-background mb-4">Solutions</h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'Web Development', href: '/services' },
                { label: 'SaaS Platforms', href: '/services' },
                { label: 'Custom Systems', href: '/work' },
                { label: 'Business Tools', href: '/work' },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-background/70 hover:text-background transition-colors hover:translate-x-1 inline-block">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h3 className="font-semibold text-background mb-4">Company</h3>
            <ul className="space-y-3 text-sm">
              {[
                { label: 'About Us', href: '/about' },
                { label: 'Our Work', href: '/work' },
                { label: 'Contact', href: '/contact' },
                { label: 'Blog', href: '/' },
              ].map((link) => (
                <li key={link.label}>
                  <Link href={link.href} className="text-background/70 hover:text-background transition-colors hover:translate-x-1 inline-block">
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Newsletter */}
          <div>
            <h3 className="font-semibold text-background mb-4">Stay Updated</h3>
            <p className="text-background/60 text-sm mb-4">Get the latest insights on software development.</p>
            <div className="flex gap-2">
              <input
                type="email"
                placeholder="your@email.com"
                className="flex-1 px-3 py-2 bg-background/10 border border-background/20 rounded-lg text-sm text-background placeholder:text-background/40 focus:outline-none focus:border-background/40 transition-colors"
              />
              <button className="px-3 py-2 bg-gradient-to-r from-primary to-accent text-white text-sm font-medium rounded-lg hover:opacity-90 transition-opacity">
                Join
              </button>
            </div>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-background/20 pt-6">
          <div className="flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="text-sm text-background/70 text-center md:text-left">
              <p>© {currentYear} K&K Infotech. All rights reserved.</p>
              <p className="text-xs text-background/60 mt-1">Crafted with precision • Built to scale</p>
            </div>

            <div className="flex gap-6 text-sm text-background/60">
              <Link href="#" className="hover:text-background transition-colors">Privacy</Link>
              <Link href="#" className="hover:text-background transition-colors">Terms</Link>
              <Link href="#" className="hover:text-background transition-colors">Sitemap</Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  )
}
