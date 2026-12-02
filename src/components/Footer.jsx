import { Link } from 'react-router-dom'
import { education, ojt, profile } from '../data/content'

const pages = [
  { to: '/projects', label: 'Project' },
  { to: '/experience', label: 'Experience' },
  { to: '/tech-stack', label: 'Skills' },
]

const contacts = [
  profile.email && { href: profile.emailHref, label: profile.email },
  profile.phone && { href: `tel:${profile.phone}`, label: profile.phone },
  profile.github && { href: profile.github, label: 'GitHub' },
  profile.linkedin && { href: profile.linkedin, label: 'LinkedIn' },
].filter(Boolean)

export default function Footer() {
  return (
    <footer className="border-t border-dashed border-gray-300 pt-8 text-sm dark:border-gray-700">
      <div className="grid gap-8 sm:grid-cols-2">
        <div>
          <h2 className="text-xs font-semibold tracking-wide text-gray-900 uppercase dark:text-white">Contact</h2>
          <p className="mt-3 max-w-xs leading-6 text-gray-500 dark:text-gray-400">
            Ready to learn IT support on the job.
          </p>
          <ul className="mt-3 space-y-2">
            {contacts.map((item) => (
              <li key={item.label}>
                <a
                  href={item.href}
                  target={item.href.startsWith('tel:') ? undefined : '_blank'}
                  rel={item.href.startsWith('tel:') ? undefined : 'noopener noreferrer'}
                  className="text-gray-900 underline-offset-2 hover:underline dark:text-white"
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h2 className="text-xs font-semibold tracking-wide text-gray-900 uppercase dark:text-white">Information</h2>
          <ul className="mt-3 space-y-2 leading-6 text-gray-500 dark:text-gray-400">
            <li>{education.school}</li>
            <li>{education.degree}</li>
            <li>{education.graduation}</li>
            <li>{ojt.start}</li>
            <li>600 required internship hours</li>
            <li>{profile.location}</li>
          </ul>
        </div>
      </div>
      <div className="mt-8 flex flex-col gap-3 border-t border-dashed border-gray-200 pt-4 sm:flex-row sm:items-center sm:justify-between dark:border-gray-700">
        <p className="text-gray-500 dark:text-gray-400">
          <span className="text-gray-900 dark:text-white">{profile.name}</span>
          <span className="mx-2 text-gray-300 dark:text-gray-600">/</span>
          {profile.roles.join(' | ')}
        </p>
        <nav className="flex gap-4" aria-label="Footer">
          {pages.map((page) => (
            <Link key={page.to} to={page.to} className="text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white">
              {page.label}
            </Link>
          ))}
        </nav>
      </div>
    </footer>
  )
}
