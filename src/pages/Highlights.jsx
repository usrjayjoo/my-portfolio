import { useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import { ArrowUpRight } from '../components/Icons'
import { highlights } from '../data/content'

const filters = ['All', 'Work', 'Builds']

export default function Highlights() {
  const [filter, setFilter] = useState('All')
  const grouped = useMemo(() => {
    const visible = filter === 'All' ? highlights : highlights.filter((item) => item.kind === filter)
    return visible.reduce((groups, item) => {
      groups[item.year] = groups[item.year] || []
      groups[item.year].push(item)
      return groups
    }, {})
  }, [filter])

  return (
    <div className="space-y-8">
      <PageHeader
        title="Highlights"
        lede="Milestones will show up here after internship work and school projects."
      />
      <div className="flex flex-wrap gap-2 border-b border-dashed border-gray-200 py-3 dark:border-gray-700" role="group" aria-label="Filter highlights">
        {filters.map((item) => (
          <button
            key={item}
            type="button"
            onClick={() => setFilter(item)}
            aria-pressed={filter === item}
            className={`rounded-full border px-3 py-1 text-xs transition-colors ${
              filter === item
                ? 'border-ink bg-ink text-white dark:border-white dark:bg-white dark:text-black'
                : 'border-gray-300 text-gray-500 hover:border-gray-500 hover:text-gray-900 dark:border-gray-700 dark:text-gray-400 dark:hover:border-gray-500 dark:hover:text-white'
            }`}
          >
            {item}
          </button>
        ))}
      </div>
      <div className="space-y-9 sm:space-y-10">
        {Object.entries(grouped).map(([year, items]) => (
          <section key={year} aria-labelledby={`highlights-${year}`}>
            <h2 id={`highlights-${year}`} className="mb-4 text-2xl font-light tracking-tight text-gray-900 sm:text-3xl dark:text-white">
              {year}
            </h2>
            <div className="space-y-6 sm:space-y-7">
              {items.map((item, index) => (
                <article
                  key={item.id}
                  className={`grid gap-5 sm:grid-cols-[minmax(0,0.44fr)_minmax(0,0.56fr)] sm:items-start sm:gap-7 ${
                    index === items.length - 1 ? 'pb-2' : 'border-b border-dashed border-gray-200 pb-6 sm:pb-7 dark:border-gray-700'
                  }`}
                >
                  <div className="overflow-hidden rounded-xl border border-gray-200 bg-gray-100 dark:border-gray-700 dark:bg-black/20">
                    <img src={item.image} alt={item.alt} className="block h-auto w-full transition-transform duration-500 hover:scale-[1.02]" />
                  </div>
                  <div className="flex flex-col justify-center">
                    <p className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-bold tracking-[0.22em] text-gray-400 uppercase dark:text-gray-500">
                      <span>{item.kicker}</span>
                      <span className="text-gray-300 dark:text-gray-600" aria-hidden="true">·</span>
                      <span>{item.when}</span>
                    </p>
                    <h3 className="text-xl leading-tight font-light tracking-tight text-gray-900 sm:text-2xl dark:text-white">{item.title}</h3>
                    {item.subtitle && <p className="mt-1 text-sm font-medium text-gray-700 dark:text-gray-300">{item.subtitle}</p>}
                    <p className="mt-3 max-w-xl text-sm leading-6 text-gray-500 dark:text-gray-400">{item.body}</p>
                    <Link
                      to={item.href}
                      className="group mt-5 inline-flex w-fit items-center gap-1.5 font-mono text-[11px] tracking-widest text-gray-500 uppercase hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                    >
                      {item.cta}
                      <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  )
}
