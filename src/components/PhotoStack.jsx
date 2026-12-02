import { useState } from 'react'

export default function PhotoStack({ cards }) {
  const [front, setFront] = useState(0)

  return (
    <div className="relative mx-auto h-72 w-64 sm:h-80 sm:w-72">
      {cards.map((card, index) => {
        const active = index === front
        return (
          <button
            key={card.label}
            type="button"
            onClick={() => setFront(index)}
            className="absolute inset-x-6 top-4 overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-lg transition duration-300 dark:border-gray-700 dark:bg-ink"
            style={{
              transform: `rotate(${card.rot}deg) translateY(${index * 8}px)`,
              zIndex: active ? 20 : index + 1,
            }}
          >
            <img src={card.src} alt={card.label} className="h-52 w-full object-cover sm:h-60" />
            <span className="block px-3 py-2 text-left text-xs font-medium text-gray-700 dark:text-gray-200">{card.label}</span>
          </button>
        )
      })}
    </div>
  )
}
