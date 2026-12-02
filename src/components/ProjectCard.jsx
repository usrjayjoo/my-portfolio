export default function ProjectCard({ project }) {
  function onMove(event) {
    const rect = event.currentTarget.getBoundingClientRect()
    event.currentTarget.style.setProperty('--mouse-x', `${event.clientX - rect.left}px`)
    event.currentTarget.style.setProperty('--mouse-y', `${event.clientY - rect.top}px`)
  }

  return (
    <article
      onMouseMove={onMove}
      className="card-spotlight flex h-full flex-col gap-2 rounded-xl border border-dashed border-gray-200 p-2 dark:border-gray-700"
    >
      <div className="overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700">
        {project.image ? (
          <img
            src={project.image.startsWith('/') ? project.image : encodeURI(`/images/projects/${project.image}`)}
            alt={project.imageAlt || project.title}
            className="h-40 w-full object-cover transition-transform duration-500 ease-out hover:scale-105"
          />
        ) : (
          <div className="flex h-40 w-full items-center justify-center bg-gray-50 text-sm text-gray-400 dark:bg-black/20 dark:text-gray-500">
            Photo coming soon
          </div>
        )}
      </div>
      <div className="mt-2 flex flex-1 flex-col px-2 pb-3">
        <h3 className="text-base font-semibold text-gray-900 dark:text-white">{project.title}</h3>
        {project.type && (
          <p className="mt-1 text-sm font-medium text-gray-500 dark:text-gray-400">{project.type}</p>
        )}
        {project.roleLabel ? (
          <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">
            <span className="font-medium text-gray-700 dark:text-gray-300">{project.roleLabel}</span>
            <span className="mt-0.5 block">{project.role}</span>
          </p>
        ) : (
          project.role && <p className="mt-1 text-sm font-medium text-gray-500 dark:text-gray-400">{project.role}</p>
        )}
        {project.summary && (
          <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">{project.summary}</p>
        )}
        {project.url && (
          <a
            href={project.url}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-2 inline-flex text-sm font-medium text-[#1D9BF0] hover:underline"
          >
            {project.url.replace(/^https?:\/\//, '')}
          </a>
        )}
      </div>
    </article>
  )
}
