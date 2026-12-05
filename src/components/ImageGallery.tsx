import { useState } from 'react'

interface ImageGalleryProps {
  images: string[]
  name: string
}

/** Galeria da página de produto: miniaturas + imagem principal com navegação. */
export default function ImageGallery({ images, name }: ImageGalleryProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const total = images.length

  function step(direction: number) {
    setActiveIndex((current) => (current + direction + total) % total)
  }

  return (
    <div className="flex flex-col-reverse gap-3 md:flex-row">
      <div className="flex gap-2 overflow-x-auto md:flex-col md:overflow-visible">
        {images.map((image, index) => (
          <button
            key={`${image}-${index}`}
            type="button"
            onClick={() => setActiveIndex(index)}
            aria-label={`Ver imagem ${index + 1} de ${total}`}
            aria-pressed={index === activeIndex}
            className={`h-20 w-16 shrink-0 overflow-hidden rounded-lg border-2 transition-colors ${
              index === activeIndex ? 'border-neutral-900' : 'border-transparent hover:border-neutral-300'
            }`}
          >
            <img src={image} alt="" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>

      <div className="relative flex-1 overflow-hidden rounded-xl bg-neutral-100">
        <img
          src={images[activeIndex]}
          alt={`${name} — imagem ${activeIndex + 1} de ${total}`}
          className="aspect-[4/5] w-full object-cover"
        />
        {total > 1 && (
          <>
            <button
              type="button"
              onClick={() => step(-1)}
              aria-label="Imagem anterior"
              className="absolute left-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow transition-colors hover:bg-white"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M15 6l-6 6 6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
            <button
              type="button"
              onClick={() => step(1)}
              aria-label="Próxima imagem"
              className="absolute right-3 top-1/2 -translate-y-1/2 rounded-full bg-white/90 p-2 shadow transition-colors hover:bg-white"
            >
              <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M9 6l6 6-6 6" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </>
        )}
      </div>
    </div>
  )
}
