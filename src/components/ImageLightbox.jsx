import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { stills } from '../data/site'
import { useBodyLock } from '../hooks'
import { ArrowLeft, ArrowRight, Close } from './Icons'

export default function ImageLightbox({ index, onClose, onChange }) {
  const isOpen = index !== null
  useBodyLock(isOpen)

  useEffect(() => {
    if (!isOpen) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowLeft') {
        onChange((index - 1 + stills.length) % stills.length)
      }
      if (event.key === 'ArrowRight') {
        onChange((index + 1) % stills.length)
      }
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [index, isOpen, onChange, onClose])

  if (!isOpen) return null

  const current = stills[index]

  return createPortal(
    <div
      className="lightbox"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <button className="lightbox__close" type="button" onClick={onClose} aria-label="关闭大图">
        <Close />
      </button>
      <button
        className="lightbox__arrow lightbox__arrow--prev"
        type="button"
        onClick={() => onChange((index - 1 + stills.length) % stills.length)}
        aria-label="上一张"
      >
        <ArrowLeft />
      </button>

      <figure className="lightbox__figure" role="dialog" aria-modal="true" aria-label={current.title}>
        <img src={current.image} alt={current.title} />
        <figcaption>
          <span>{String(index + 1).padStart(2, '0')} / {String(stills.length).padStart(2, '0')}</span>
          <div>
            <small>{current.meta}</small>
            <strong>{current.title}</strong>
          </div>
        </figcaption>
      </figure>

      <button
        className="lightbox__arrow lightbox__arrow--next"
        type="button"
        onClick={() => onChange((index + 1) % stills.length)}
        aria-label="下一张"
      >
        <ArrowRight />
      </button>
    </div>,
    document.body,
  )
}
