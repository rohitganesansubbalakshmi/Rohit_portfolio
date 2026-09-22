import { Mail, Linkedin, Github } from 'lucide-react'
import { profile, navLinks } from '../data/content.js'

export default function Footer() {
  return (
    <footer className="border-t border-line py-12">
      <div className="container-content">
        <div className="flex flex-col gap-8 lg:flex-row lg:items-start lg:justify-between">
          <div>
            <p className="font-display text-lg text-bone">{profile.name}</p>
            <p className="mt-1.5 text-sm text-mist">
              Full-Stack Developer • AI • Automation • Design
            </p>
          </div>

          <nav aria-label="Footer">
            <ul className="flex flex-wrap gap-x-7 gap-y-2">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="text-sm text-mist transition-colors hover:text-brass"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <ul className="flex gap-3">
            <li>
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub profile"
                className="inline-flex rounded-lg border border-line p-2.5 text-mist transition-colors hover:border-brass/50 hover:text-brass"
              >
                <Github size={16} strokeWidth={1.6} />
              </a>
            </li>
            <li>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn profile"
                className="inline-flex rounded-lg border border-line p-2.5 text-mist transition-colors hover:border-brass/50 hover:text-brass"
              >
                <Linkedin size={16} strokeWidth={1.6} />
              </a>
            </li>
            <li>
              <a
                href={`mailto:${profile.email}`}
                aria-label={`Email ${profile.name}`}
                className="inline-flex rounded-lg border border-line p-2.5 text-mist transition-colors hover:border-brass/50 hover:text-brass"
              >
                <Mail size={16} strokeWidth={1.6} />
              </a>
            </li>
          </ul>
        </div>

        <p className="mt-10 border-t border-line pt-6 text-sm text-mist/70">
          © {new Date().getFullYear()} {profile.name}. All rights reserved.
        </p>
      </div>
    </footer>
  )
}
