import { SkillMark } from './SkillIcon'

export default function TechMarquee({ rows }) {
  return (
    <div className="relative flex flex-col gap-3">
      {rows.map((row, index) => (
        <div key={row[0]} className="marquee-mask">
          <div className={`tech-track gap-2.5 sm:gap-3 ${index === 1 ? 'tech-track-right' : ''}`}>
            {[...row, ...row].map((name, pillIndex) => (
              <span
                key={`${name}-${pillIndex}`}
                className="inline-flex items-center gap-2 rounded-full border border-gray-200 bg-white px-3 py-1.5 text-sm text-gray-700 dark:border-gray-700 dark:bg-ink dark:text-gray-200"
              >
                <SkillMark name={name} />
                {name}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  )
}
