import { useCallback, useState } from 'react'
import { Link } from 'react-router-dom'
import PageHeader from '../components/PageHeader'
import ImageLightbox from '../components/ImageLightbox'
import { ArrowUpRight } from '../components/Icons'
import { communityEvents, eventPhotos } from '../data/content'

const filters = ['All', 'Hackathons', 'Speaking', 'Community Events']
const previewPhotos = eventPhotos.slice(-6, -3)

const facts = [
  ['Role', 'role'],
  ['Location', 'location'],
  ['Event', 'event'],
  ['Audience', 'audience'],
]

export default function Community() {
  const [filter, setFilter] = useState('All')
  const [preview, setPreview] = useState(null)
  const close = useCallback(() => setPreview(null), [])
  const visible = communityEvents.filter((event) => filter === 'All' || event.kind === filter)

  return (
    <div className="space-y-8">
      <PageHeader
        title="Community & Involvement"
        lede="Community events will be listed here when I have my own to share."
      />
      <Link
        to="/events"
        className="group inline-flex items-center gap-2 rounded-lg border border-gray-200 px-3.5 py-2 text-sm text-gray-600 transition-colors hover:border-gray-400 hover:text-gray-900 dark:border-gray-700 dark:text-gray-300 dark:hover:border-gray-500 dark:hover:text-white"
      >
        Browse Event Photos
        <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
      </Link>
      <div className="flex flex-wrap gap-2 border-b border-dashed border-gray-200 py-3 dark:border-gray-700" role="group" aria-label="Filter community involvement">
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
      <div className="space-y-7" aria-live="polite">
        {visible.map((event) => (
          <article
            key={event.id}
            className="grid gap-5 border-b border-dashed border-gray-200 pb-7 last:border-b-0 last:pb-1 sm:grid-cols-[minmax(0,0.42fr)_minmax(0,0.58fr)] sm:items-start sm:gap-7 dark:border-gray-700"
          >
            <button
              type="button"
              onClick={() => setPreview(event)}
              aria-label={`View ${event.title} image`}
              className="group overflow-hidden rounded-xl border border-gray-200 bg-gray-100 text-left transition-transform duration-300 hover:-translate-y-0.5 dark:border-gray-700 dark:bg-black/20"
            >
              <img
                src={event.image}
                alt={event.alt}
                className={`aspect-[4/3] h-full w-full transition-transform duration-500 group-hover:scale-[1.02] ${event.certificate ? 'bg-white object-contain' : 'object-cover'}`}
              />
            </button>
            <div className="flex min-w-0 flex-col justify-center">
              <p className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1 text-[11px] font-bold tracking-[0.2em] text-gray-400 uppercase dark:text-gray-500">
                <span>{event.kind}</span>
                <span className="text-gray-300 dark:text-gray-600" aria-hidden="true">·</span>
                <span>{event.when}</span>
              </p>
              <h2 className="text-xl leading-tight font-light tracking-tight text-gray-900 sm:text-2xl dark:text-white">{event.title}</h2>
              <p className="mt-1 text-sm font-medium text-gray-700 dark:text-gray-300">{event.org}</p>
              <div className="mt-3 space-y-0.5">
                {facts.map(([label, key]) =>
                  event[key] ? (
                    <p key={key} className="text-sm leading-6 text-gray-500 dark:text-gray-400">
                      <span className="font-medium text-gray-700 dark:text-gray-300">{label}:</span> {event[key]}
                    </p>
                  ) : null,
                )}
              </div>
              {event.description && <p className="mt-3 max-w-xl text-sm leading-6 text-gray-500 dark:text-gray-400">{event.description}</p>}
              <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-3">
                {event.certificate && (
                  <button
                    type="button"
                    onClick={() => setPreview(event)}
                    className="group inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-gray-500 uppercase hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                  >
                    View certificate
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </button>
                )}
                {event.href && (
                  <Link
                    to={event.href}
                    className="group inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] text-gray-500 uppercase hover:text-gray-900 dark:text-gray-400 dark:hover:text-white"
                  >
                    {event.linkLabel}
                    <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>
                )}
              </div>
            </div>
          </article>
        ))}
      </div>
      <section className="border-t border-dashed border-gray-200 pt-8 dark:border-gray-700" aria-labelledby="event-gallery-heading">
        <div className="flex items-end justify-between gap-4">
          <div>
            <h2 id="event-gallery-heading" className="text-xl font-light tracking-tight text-gray-900 sm:text-2xl dark:text-white">
              Event Gallery
            </h2>
            <p className="mt-1 text-sm text-gray-500 dark:text-gray-400">Event photos will be added when I have my own to share.</p>
          </div>
          <Link to="/events" className="group inline-flex shrink-0 items-center gap-1 text-sm text-gray-400 transition-colors hover:text-gray-900 dark:hover:text-white">
            View All
            <ArrowUpRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
          </Link>
        </div>
        <Link to="/events" className="mt-5 grid grid-cols-3 gap-2 sm:gap-3" aria-label="Open the event photo gallery">
          {previewPhotos.map((file) => (
            <img
              key={file}
              src={`/images/events/${file}`}
              alt=""
              className="aspect-square w-full rounded-lg border border-gray-200 object-cover transition-transform duration-300 hover:-translate-y-0.5 dark:border-gray-700"
            />
          ))}
        </Link>
      </section>
      {preview && (
        <ImageLightbox
          src={preview.certificate || preview.image}
          alt={preview.alt}
          label={`${preview.title} image preview`}
          onClose={close}
        />
      )}
    </div>
  )
}
