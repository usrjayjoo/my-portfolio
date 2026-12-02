import PageHeader from '../components/PageHeader'
import experience from '../data/experience.json'
import { ojt } from '../data/content'

export default function ExperiencePage() {
  return (
    <div className="space-y-10">
      <PageHeader
        title="Experience"
        lede="I’m an IT student looking for my first internship or OJT in technical support."
      />
      <div className="max-w-xl">
        <h2 className="text-base font-semibold text-gray-900 dark:text-white">{ojt.title}</h2>
        <p className="mt-2 text-sm leading-6 text-gray-500 dark:text-gray-400">{ojt.start}</p>
        <p className="mt-1 text-sm leading-6 text-gray-500 dark:text-gray-400">{ojt.hours}</p>
      </div>
      {experience.length === 0 && (
        <p className="max-w-xl text-sm leading-7 text-gray-500 dark:text-gray-400">
          I don’t have a company role to list yet. I’m looking for a placement where I can troubleshoot problems, support users, and learn how an IT team works day to day.
        </p>
      )}
      <div className="space-y-10">
        {experience.map((job) => (
          <article key={job.title} className="border-t border-dashed border-gray-200 pt-8 dark:border-gray-700">
            <p className="text-xs font-medium text-gray-400 dark:text-gray-500">{job.dates}</p>
            <h2 className="mt-2 text-xl font-semibold text-gray-900 dark:text-white">{job.title}</h2>
            <p className="mt-1 text-sm font-medium text-gray-700 dark:text-gray-300">{job.company}</p>
            <p className="mt-0.5 text-sm text-gray-500 dark:text-gray-400">{job.location}</p>
            {job.assignedClient && (
              <p className="mt-3 text-sm text-gray-500 dark:text-gray-400">
                <span className="font-medium text-gray-700 dark:text-gray-300">Assigned client: </span>
                {job.assignedClient}
              </p>
            )}
            {job.specialization && (
              <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">
                <span className="font-medium text-gray-700 dark:text-gray-300">Focus: </span>
                {job.specialization}
              </p>
            )}
            <ul className="mt-4 space-y-2">
              {job.description.map((item) => (
                <li key={item} className="text-sm leading-6 text-gray-600 dark:text-gray-400">
                  {item}
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </div>
  )
}
