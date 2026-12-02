import PageHeader from '../components/PageHeader'
import { hasSkillIcon, SkillMark } from '../components/SkillIcon'
import tech from '../data/tech.json'

function SkillChips({ items }) {
  return (
    <div className="mt-3 flex flex-wrap gap-2">
      {items.map((item) => (
        <span
          key={item.label}
          className="inline-flex items-center gap-2 rounded-full border border-gray-200 px-3 py-1.5 text-sm text-gray-700 dark:border-gray-700 dark:text-gray-200"
        >
          {hasSkillIcon(item.label) ? (
            <SkillMark name={item.label} />
          ) : (
            <span className="h-2 w-2 rounded-full" style={{ backgroundColor: item.hex || '#9ca3af' }} />
          )}
          {item.label}
        </span>
      ))}
    </div>
  )
}

export default function TechStack() {
  return (
    <div className="space-y-8">
      <PageHeader
        title="Skills"
        lede="Support skills I’m building, plus the tools I used for PRISM and this website."
      />
      <div className="space-y-8">
        {tech.map((group) => (
          <section key={group.title}>
            <h2 className="text-sm font-semibold tracking-wide text-gray-900 uppercase dark:text-white">{group.title}</h2>
            {group.items && <SkillChips items={group.items} />}
            {group.groups?.map((subgroup) => (
              <div key={subgroup.title} className="mt-4">
                <h3 className="text-sm font-medium text-gray-500 dark:text-gray-400">{subgroup.title}</h3>
                <SkillChips items={subgroup.items} />
              </div>
            ))}
          </section>
        ))}
      </div>
    </div>
  )
}
