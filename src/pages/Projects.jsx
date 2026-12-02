import { useMemo, useState } from 'react'
import PageHeader from '../components/PageHeader'
import ProjectCard from '../components/ProjectCard'
import projects from '../data/projects.json'

const PER_PAGE = 4

export default function Projects() {
  const [page, setPage] = useState(1)
  const pages = Math.ceil(projects.length / PER_PAGE)
  const visible = useMemo(() => projects.slice((page - 1) * PER_PAGE, page * PER_PAGE), [page])

  return (
    <div className="space-y-8">
      <PageHeader
        title="Project"
        lede="Work I can stand behind while I look for an IT support internship."
      />
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        {visible.map((project) => (
          <ProjectCard key={project.slug} project={project} />
        ))}
      </div>
      {pages > 1 && <nav className="flex flex-wrap items-center justify-center gap-2 pt-2" aria-label="Project pages">
        {Array.from({ length: pages }, (_, index) => {
          const number = index + 1
          const active = number === page
          return (
            <button
              key={number}
              type="button"
              onClick={() => setPage(number)}
              aria-current={active ? 'page' : undefined}
              className={`h-9 min-w-9 rounded-lg px-3 text-sm ${
                active
                  ? 'bg-ink text-white dark:bg-white dark:text-black'
                  : 'text-gray-500 hover:bg-gray-100 dark:hover:bg-gray-800'
              }`}
            >
              {number}
            </button>
          )
        })}
        <button
          type="button"
          onClick={() => setPage((current) => Math.min(pages, current + 1))}
          disabled={page === pages}
          className="h-9 rounded-lg px-3 text-sm text-gray-500 hover:bg-gray-100 disabled:opacity-40 dark:hover:bg-gray-800"
        >
          Next
        </button>
      </nav>}
    </div>
  )
}
