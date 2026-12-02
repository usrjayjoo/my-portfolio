import { NavLink, Link } from 'react-router-dom'
import { ToggleTheme } from './ToggleTheme'

const links = [
  { to: '/projects', label: 'Project' },
  { to: '/experience', label: 'Experience' },
  { to: '/tech-stack', label: 'Skills' },
]

export default function Header() {
  return (
    <header className="sticky top-0 z-40 border-b border-gray-100 bg-white/70 backdrop-blur-xl dark:border-gray-800 dark:bg-ink/80">
      <nav className="mx-auto flex w-full max-w-3xl items-center justify-between gap-4 px-4 py-3 sm:px-6 sm:py-4">
        <Link to="/" className="text-sm font-bold tracking-wide text-gray-900 dark:text-white">
          JCP
        </Link>
        <div className="flex items-center gap-4 sm:gap-5">
          {links.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) =>
                `text-[13px] transition-colors sm:text-sm ${
                  isActive
                    ? 'font-medium text-gray-900 dark:text-white'
                    : 'text-gray-500 hover:text-gray-900 dark:text-gray-400 dark:hover:text-white'
                }`
              }
            >
              {link.label}
            </NavLink>
          ))}
          <span className="hidden h-4 w-px bg-gray-200 sm:block dark:bg-gray-700" />
          <ToggleTheme />
        </div>
      </nav>
    </header>
  )
}
