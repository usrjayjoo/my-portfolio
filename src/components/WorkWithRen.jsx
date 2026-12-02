import { useEffect, useId, useRef, useState } from 'react'
import { ArrowUpRight, BriefcaseIcon, CloseIcon, LinkedinIcon, MailIcon } from './Icons'
import { profile } from '../data/content'

const options = [
  profile.email && {
    label: 'Send an Email',
    description: 'Internship and OJT inquiries',
    href: profile.emailHref,
    icon: <MailIcon className="h-4 w-4" />,
  },
  profile.linkedin && {
    label: 'Connect on LinkedIn',
    description: 'Networking and opportunities',
    href: profile.linkedin,
    icon: <LinkedinIcon />,
  },
].filter(Boolean)

export default function WorkWithRen() {
  const [open, setOpen] = useState(false)
  const rootRef = useRef(null)
  const titleId = useId()

  useEffect(() => {
    if (!open) return undefined
    const onPointer = (event) => {
      if (!rootRef.current?.contains(event.target)) setOpen(false)
    }
    const onKey = (event) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('pointerdown', onPointer)
    document.addEventListener('keydown', onKey)
    return () => {
      document.removeEventListener('pointerdown', onPointer)
      document.removeEventListener('keydown', onKey)
    }
  }, [open])

  return (
    <div ref={rootRef} className="fixed right-4 bottom-5 z-50 sm:right-6 sm:bottom-6">
      <div
        role="dialog"
        aria-modal="false"
        aria-labelledby={titleId}
        aria-hidden={!open}
        className={`absolute right-0 bottom-full mb-3 w-80 max-w-[calc(100vw-1.5rem)] origin-bottom-right rounded-2xl border border-gray-200 bg-white p-4 shadow-2xl transition duration-200 dark:border-gray-700 dark:bg-ink ${
          open ? 'visible translate-y-0 scale-100 opacity-100' : 'pointer-events-none invisible translate-y-2 scale-[0.98] opacity-0'
        }`}
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <h2 id={titleId} className="text-base font-semibold text-gray-900 dark:text-white">
              Open to OJT
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Looking for an internship or on-the-job training in IT support.</p>
          </div>
          <button
            type="button"
            onClick={() => setOpen(false)}
            aria-label="Close contact options"
            className="-mt-1 -mr-1 rounded-md p-1.5 text-gray-500 hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white"
          >
            <CloseIcon />
          </button>
        </div>
        <div className="mt-4 space-y-2">
          {options.map((option) => (
            <a
              key={option.label}
              href={option.href}
              target="_blank"
              rel="noopener noreferrer"
              className="group flex items-center gap-3 rounded-xl border border-gray-200 px-3 py-3 transition-colors hover:border-gray-400 hover:bg-gray-50 dark:border-gray-700 dark:hover:border-gray-500 dark:hover:bg-gray-900"
            >
              <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-200">
                {option.icon}
              </span>
              <span className="min-w-0 flex-1">
                <span className="block text-sm font-medium text-gray-900 dark:text-white">{option.label}</span>
                <span className="mt-0.5 block text-xs text-gray-500 dark:text-gray-400">{option.description}</span>
              </span>
              <ArrowUpRight className="h-4 w-4 shrink-0 text-gray-400 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </a>
          ))}
        </div>
      </div>
      <button
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex items-center gap-2 rounded-full bg-ink px-4 py-3 text-sm font-medium text-white shadow-lg transition-transform hover:scale-[1.03] dark:bg-white dark:text-black"
      >
        <BriefcaseIcon />
        Open to OJT
      </button>
    </div>
  )
}
