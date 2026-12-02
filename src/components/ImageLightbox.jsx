import { useEffect } from 'react'
import { CloseIcon } from './Icons'

export default function ImageLightbox({ src, alt, label, onClose, onPrev, onNext }) {
  useEffect(() => {
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') onPrev?.()
      if (event.key === 'ArrowRight') onNext?.()
    }
    window.addEventListener('keydown', onKey)
    return () => {
      document.body.style.overflow = previous
      window.removeEventListener('keydown', onKey)
    }
  }, [onClose, onPrev, onNext])

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center overflow-y-auto bg-black/80 p-4 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label={label || alt || 'Image preview'}
      onClick={onClose}
    >
      <div className="relative my-auto flex w-full max-w-3xl items-center gap-2 sm:gap-5" onClick={(event) => event.stopPropagation()}>
        {onPrev && (
          <button
            type="button"
            onClick={onPrev}
            aria-label="Previous image"
            className="hidden h-11 w-11 shrink-0 place-items-center rounded-full border border-gray-200 bg-white/95 text-gray-500 shadow-lg sm:grid dark:border-gray-700 dark:bg-ink/95 dark:text-gray-200"
          >
            ‹
          </button>
        )}
        <div className="relative min-w-0 flex-1">
          <button
            type="button"
            onClick={onClose}
            aria-label="Close image preview"
            className="absolute -top-10 right-0 text-white transition hover:text-gray-300"
          >
            <CloseIcon />
          </button>
          <img src={src} alt={alt || ''} className="max-h-[80vh] w-full rounded-xl border border-white/10 object-contain shadow-2xl" />
        </div>
        {onNext && (
          <button
            type="button"
            onClick={onNext}
            aria-label="Next image"
            className="hidden h-11 w-11 shrink-0 place-items-center rounded-full border border-gray-200 bg-white/95 text-gray-500 shadow-lg sm:grid dark:border-gray-700 dark:bg-ink/95 dark:text-gray-200"
          >
            ›
          </button>
        )}
      </div>
    </div>
  )
}
