import {
  Css,
  Git,
  Github,
  Html5,
  Javascript,
  Mysql,
  Php,
  Tailwind,
  Vite,
  VisualStudioCode,
  Xampp,
  _React as ReactIcon,
} from '@dev.icons/react'

const skillIcons = {
  HTML: Html5,
  CSS: Css,
  JavaScript: Javascript,
  React: ReactIcon,
  'Tailwind CSS': Tailwind,
  Vite,
  PHP: Php,
  MySQL: Mysql,
  'XAMPP / LAMPP': Xampp,
  'VS Code': VisualStudioCode,
  'Git/GitHub': [Git, Github],
}

export function hasSkillIcon(name) {
  return Boolean(skillIcons[name])
}

export function SkillMark({ name, size = 16 }) {
  const icon = skillIcons[name]
  if (!icon) return null
  const icons = Array.isArray(icon) ? icon : [icon]
  return (
    <span className="inline-flex items-center gap-1" aria-hidden="true">
      {icons.map((Icon) => (
        <Icon key={Icon.displayName || Icon.name} size={size} />
      ))}
    </span>
  )
}
