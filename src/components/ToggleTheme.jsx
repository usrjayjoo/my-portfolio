import { useCallback, useRef } from 'react'
import { flushSync } from 'react-dom'
import { MoonIcon, SunIcon } from './Icons'
import { useTheme } from '../theme'

const VIEW_TRANSITION_STYLE = `
  ::view-transition-old(root),
  ::view-transition-new(root) {
    animation: none;
    mix-blend-mode: normal;
  }
`

export function ToggleTheme({
  className = '',
  duration = 400,
  animationType = 'circle-spread',
}) {
  const { dark, toggle } = useTheme()
  const buttonRef = useRef(null)

  const applyTheme = useCallback(() => {
    const next = !dark
    document.documentElement.classList.toggle('dark', next)
    localStorage.setItem('theme', next ? 'dark' : 'light')
    flushSync(() => {
      toggle()
    })
  }, [dark, toggle])

  const toggleTheme = useCallback(async () => {
    const button = buttonRef.current
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches
    if (!button || reduce || animationType === 'none' || !document.startViewTransition) {
      applyTheme()
      return
    }

    const transition = document.startViewTransition(() => {
      applyTheme()
    })
    const timeout = window.setTimeout(() => transition.skipTransition(), duration + 300)
    transition.finished.finally(() => window.clearTimeout(timeout))

    try {
      await transition.ready
    } catch {
      window.clearTimeout(timeout)
      return
    }

    const { top, left, width, height } = button.getBoundingClientRect()
    const x = left + width / 2
    const y = top + height / 2
    const maxRadius = Math.hypot(
      Math.max(left, window.innerWidth - left),
      Math.max(top, window.innerHeight - top),
    )
    const viewportWidth = window.innerWidth
    const viewportHeight = window.innerHeight

    switch (animationType) {
      case 'circle-spread':
        document.documentElement.animate(
          {
            clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${maxRadius}px at ${x}px ${y}px)`],
          },
          { duration, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' },
        )
        break
      case 'round-morph':
        document.documentElement.animate(
          [
            { opacity: 0, transform: 'scale(0.8) rotate(5deg)' },
            { opacity: 1, transform: 'scale(1) rotate(0deg)' },
          ],
          {
            duration: duration * 1.2,
            easing: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
            pseudoElement: '::view-transition-new(root)',
          },
        )
        break
      case 'swipe-left':
        document.documentElement.animate(
          { clipPath: [`inset(0 0 0 ${viewportWidth}px)`, 'inset(0 0 0 0)'] },
          { duration, easing: 'cubic-bezier(0.2, 0, 0, 1)', pseudoElement: '::view-transition-new(root)' },
        )
        break
      case 'swipe-right':
        document.documentElement.animate(
          { clipPath: [`inset(0 ${viewportWidth}px 0 0)`, 'inset(0 0 0 0)'] },
          { duration, easing: 'cubic-bezier(0.2, 0, 0, 1)', pseudoElement: '::view-transition-new(root)' },
        )
        break
      case 'swipe-up':
        document.documentElement.animate(
          { clipPath: [`inset(${viewportHeight}px 0 0 0)`, 'inset(0 0 0 0)'] },
          { duration, easing: 'cubic-bezier(0.2, 0, 0, 1)', pseudoElement: '::view-transition-new(root)' },
        )
        break
      case 'swipe-down':
        document.documentElement.animate(
          { clipPath: [`inset(0 0 ${viewportHeight}px 0)`, 'inset(0 0 0 0)'] },
          { duration, easing: 'cubic-bezier(0.2, 0, 0, 1)', pseudoElement: '::view-transition-new(root)' },
        )
        break
      case 'diag-down-right':
        document.documentElement.animate(
          { clipPath: ['polygon(0 0, 0 0, 0 0, 0 0)', 'polygon(0 0, 100% 0, 100% 100%, 0 100%)'] },
          {
            duration: duration * 1.5,
            easing: 'cubic-bezier(0.4, 0, 0.2, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        )
        break
      case 'fade-in-out':
        document.documentElement.animate(
          { opacity: [0, 1] },
          { duration: duration * 0.5, easing: 'ease-in-out', pseudoElement: '::view-transition-new(root)' },
        )
        break
      case 'shrink-grow':
        document.documentElement.animate(
          [
            { transform: 'scale(0.9)', opacity: 0 },
            { transform: 'scale(1)', opacity: 1 },
          ],
          {
            duration: duration * 1.2,
            easing: 'cubic-bezier(0.19, 1, 0.22, 1)',
            pseudoElement: '::view-transition-new(root)',
          },
        )
        document.documentElement.animate(
          [
            { transform: 'scale(1)', opacity: 1 },
            { transform: 'scale(1.05)', opacity: 0 },
          ],
          {
            duration: duration * 1.2,
            easing: 'cubic-bezier(0.19, 1, 0.22, 1)',
            pseudoElement: '::view-transition-old(root)',
          },
        )
        break
      case 'wave-ripple':
        document.documentElement.animate(
          { clipPath: ['circle(0% at 50% 50%)', `circle(${maxRadius}px at 50% 50%)`] },
          {
            duration: duration * 1.5,
            easing: 'cubic-bezier(0.68, -0.55, 0.265, 1.55)',
            pseudoElement: '::view-transition-new(root)',
          },
        )
        break
      default:
        break
    }
  }, [animationType, applyTheme, duration])

  return (
    <>
      <button
        ref={buttonRef}
        type="button"
        onClick={toggleTheme}
        aria-label={dark ? 'Switch to light' : 'Switch to dark'}
        className={`rounded-md p-1.5 text-gray-500 transition-colors hover:bg-gray-100 hover:text-gray-900 dark:text-gray-400 dark:hover:bg-gray-800 dark:hover:text-white ${className}`}
      >
        {dark ? <MoonIcon /> : <SunIcon />}
      </button>
      {animationType !== 'flip-x-in' && <style>{VIEW_TRANSITION_STYLE}</style>}
    </>
  )
}
