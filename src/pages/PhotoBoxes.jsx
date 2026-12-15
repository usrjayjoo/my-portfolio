import { useState } from 'react'
import PageHeader from '../components/PageHeader'

const counts = [4, 8, 12]

export default function PhotoBoxes() {
  const [count, setCount] = useState(8)

  return (
    <div className="space-y-8">
      <div className="no-print space-y-8">
        <PageHeader
          title="2 × 2 Photo Boxes"
          lede="Empty boxes, each 2 × 2 inches. Print the sheet, cut the boxes, and paste your physical photos inside."
        />

        <div className="flex flex-wrap items-center gap-3">
          <div className="flex flex-wrap gap-2" role="group" aria-label="Number of boxes">
            {counts.map((item) => (
              <button
                key={item}
                type="button"
                onClick={() => setCount(item)}
                aria-pressed={count === item}
                className={`rounded-full border px-3 py-1 text-xs transition-colors ${
                  count === item
                    ? 'border-ink bg-ink text-white dark:border-white dark:bg-white dark:text-black'
                    : 'border-gray-300 text-gray-500 hover:border-gray-500 hover:text-gray-900 dark:border-gray-700 dark:text-gray-400 dark:hover:border-gray-500 dark:hover:text-white'
                }`}
              >
                {item} boxes
              </button>
            ))}
          </div>

          <button
            type="button"
            onClick={() => window.print()}
            className="rounded-full border border-gray-300 px-3 py-1 text-xs text-gray-500 transition-colors hover:border-gray-500 hover:text-gray-900 dark:border-gray-700 dark:text-gray-400 dark:hover:border-gray-500 dark:hover:text-white"
          >
            Print sheet
          </button>
        </div>

        <p className="max-w-xl text-xs leading-5 text-gray-400 dark:text-gray-500">
          Set the print scale to 100% so the boxes stay 2 × 2 inches. Cut on the dashed lines.
        </p>
      </div>

      <div className="overflow-x-auto">
        <div className="photo-sheet">
          {Array.from({ length: count }, (_, index) => (
            <div key={index} className="photo-box">
              <span className="photo-box__label">2 × 2 in</span>
              <span className="photo-box__number">{index + 1}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  )
}
