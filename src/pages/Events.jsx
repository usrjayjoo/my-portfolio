import { useCallback, useState } from 'react'
import PageHeader from '../components/PageHeader'
import ImageLightbox from '../components/ImageLightbox'
import { eventPhotos } from '../data/content'

const heights = [210, 150, 260, 180, 240, 170, 200, 230, 160, 250, 190]

export default function Events() {
  const [active, setActive] = useState(null)
  const close = useCallback(() => setActive(null), [])
  const prev = useCallback(() => setActive((index) => (index - 1 + eventPhotos.length) % eventPhotos.length), [])
  const next = useCallback(() => setActive((index) => (index + 1) % eventPhotos.length), [])

  return (
    <div className="space-y-8">
      <PageHeader
        title="Events"
        lede="Event photos will be added when I have my own to share."
        backTo="/community"
        backLabel="Back to Community"
      />
      <div className="columns-2 gap-3 sm:columns-3">
        {eventPhotos.map((file, index) => (
          <button
            key={file}
            type="button"
            onClick={() => setActive(index)}
            className="mb-3 block w-full break-inside-avoid overflow-hidden rounded-lg border border-gray-200 dark:border-gray-700"
            style={{ height: heights[index % heights.length] }}
            aria-label={`Open event photo ${index + 1}`}
          >
            <img src={`/images/events/${file}`} alt="" className="h-full w-full object-cover transition-transform duration-300 hover:scale-[1.03]" />
          </button>
        ))}
      </div>
      {active !== null && (
        <ImageLightbox
          src={`/images/events/${eventPhotos[active]}`}
          alt=""
          label={`Event photo ${active + 1} of ${eventPhotos.length}`}
          onClose={close}
          onPrev={prev}
          onNext={next}
        />
      )}
    </div>
  )
}
