import { useEffect } from 'react'
import { createPortal } from 'react-dom'
import { useBodyLock } from '../hooks'
import { ArrowRight, Close } from './Icons'

export default function ProjectModal({ project, onClose, onNext, nextProject }) {
  useBodyLock(Boolean(project))

  useEffect(() => {
    if (!project) return undefined
    const handleKeyDown = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [project, onClose])

  if (!project) return null

  return createPortal(
    <div
      className="project-modal"
      role="presentation"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) onClose()
      }}
    >
      <div
        className={`project-modal__dialog is-${project.orientation}`}
        role="dialog"
        aria-modal="true"
        aria-labelledby="project-modal-title"
      >
        <button className="modal-close" type="button" onClick={onClose} aria-label="关闭视频">
          <Close />
        </button>

        <div className="project-modal__media">
          <video
            key={project.id}
            src={project.video}
            poster={project.poster}
            autoPlay
            controls
            playsInline
            preload="metadata"
          />
          <span className="project-modal__format">
            {project.orientation === 'portrait' ? '9:16 · VERTICAL' : '16:9 · LANDSCAPE'}
          </span>
        </div>

        <aside className="project-modal__info">
          <div className="project-modal__eyebrow">
            <span>{project.index} / {project.categoryLabel}</span>
            <span>{project.duration}</span>
          </div>

          <p className="project-modal__type">{project.type}</p>
          <h2 id="project-modal-title">{project.title}</h2>
          <p className="project-modal__detail">{project.detail}</p>

          <dl className="project-modal__facts">
            <div>
              <dt>品牌 / 项目</dt>
              <dd>{project.client}</dd>
            </div>
            <div>
              <dt>职责</dt>
              <dd>{project.role}</dd>
            </div>
            <div>
              <dt>画幅</dt>
              <dd>{project.orientation === 'portrait' ? '竖屏 9:16' : '横屏 16:9'}</dd>
            </div>
          </dl>

          <div className="project-modal__tags">
            {project.tags.map((tag) => (
              <span key={tag}>#{tag}</span>
            ))}
          </div>

          {nextProject && (
            <button className="project-modal__next" type="button" onClick={onNext}>
              <span>
                <small>NEXT PROJECT</small>
                下一个：{nextProject.title}
              </span>
              <ArrowRight />
            </button>
          )}
        </aside>
      </div>
    </div>,
    document.body,
  )
}
