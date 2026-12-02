import { Link } from 'react-router-dom'
import { ArrowRight } from './Icons'

export default function PageHeader({ title, lede, backTo = '/', backLabel = 'Back to Home' }) {
  return (
    <div className="space-y-6 pt-8 sm:pt-12">
      <Link to={backTo} className="group inline-flex items-center gap-2 text-sm text-gray-500 transition-colors hover:text-gray-900 dark:hover:text-white">
        <span className="rotate-180 transition-transform group-hover:-translate-x-1">
          <ArrowRight className="h-4 w-4" />
        </span>
        {backLabel}
      </Link>
      <div>
        <h1 className="text-3xl font-light tracking-tight text-gray-900 sm:text-4xl dark:text-white">{title}</h1>
        {lede && <p className="mt-3 max-w-xl text-sm leading-6 text-gray-500 sm:text-base dark:text-gray-400">{lede}</p>}
      </div>
    </div>
  )
}

export function TextLink({ to, href, children }) {
  const className = 'group inline-flex items-center gap-1 text-sm text-gray-400 transition-colors hover:text-gray-900 dark:hover:text-white'
  const body = (
    <>
      <span>{children}</span>
      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" />
    </>
  )
  if (to) return <Link to={to} className={className}>{body}</Link>
  return (
    <a href={href} target="_blank" rel="noopener noreferrer" className={className}>
      {body}
    </a>
  )
}
