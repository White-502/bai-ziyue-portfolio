import { useMemo, useRef, useState } from 'react'
import { filters, projects, stills } from '../data/site'
import { Play, Plus } from './Icons'
import ProjectModal from './ProjectModal'

function ProjectCard({ project, index, filtered, onOpen }) {
  const videoRef = useRef(null)
  const [hovered, setHovered] = useState(false)

  const handleEnter = () => {
    const video = videoRef.current
    if (!video) return
    setHovered(true)
    video.currentTime = 0
    const playPromise = video.play()
    if (playPromise) playPromise.catch(() => {})
  }

  const handleLeave = () => {
    const video = videoRef.current
    setHovered(false)
    if (!video) return
    video.pause()
    video.currentTime = 0
  }

  const style = filtered
    ? { '--card-order': index }
    : {
        '--cols': project.layout.columns,
        '--rows': project.layout.rows,
        '--card-order': index,
      }

  return (
    <article
      className={[
        'project-card',
        project.featured && !filtered ? 'project-card--featured' : '',
        `project-card--${project.orientation}`,
        hovered ? 'is-hovered' : '',
      ]
        .filter(Boolean)
        .join(' ')}
      style={style}
      role="button"
      tabIndex={0}
      aria-label={`播放项目：${project.title}`}
      onClick={() => onOpen(project)}
      onKeyDown={(event) => {
        if (event.key === 'Enter' || event.key === ' ') {
          event.preventDefault()
          onOpen(project)
        }
      }}
      onMouseEnter={handleEnter}
      onMouseLeave={handleLeave}
    >
      <img
        className="project-card__poster"
        src={project.poster}
        alt=""
        loading="lazy"
        decoding="async"
      />
      <video
        ref={videoRef}
        className="project-card__video"
        src={project.video}
        muted
        loop
        playsInline
        preload="none"
        aria-hidden="true"
      />
      <div className="project-card__wash" aria-hidden="true" />

      <div className="project-card__top">
        <span className="project-card__index">{project.index}</span>
        <span className="project-card__category">{project.categoryLabel}</span>
      </div>

      <div className="project-card__center">
        <span className="project-card__play">
          <Play size={17} />
          播放
        </span>
      </div>

      <div className="project-card__bottom">
        <div>
          <p className="project-card__type">{project.type}</p>
          <h3>{project.title}</h3>
          {project.featured && (
            <p className="project-card__featured-copy">{project.description}</p>
          )}
        </div>
        <div className="project-card__meta">
          <span>{project.duration}</span>
          <span>{project.orientation === 'portrait' ? '9:16' : '16:9'}</span>
        </div>
      </div>

      <span className="project-card__corner project-card__corner--tl" aria-hidden="true" />
      <span className="project-card__corner project-card__corner--tr" aria-hidden="true" />
      <span className="project-card__corner project-card__corner--bl" aria-hidden="true" />
      <span className="project-card__corner project-card__corner--br" aria-hidden="true" />
    </article>
  )
}

export default function Projects({ onOpenStill }) {
  const [activeFilter, setActiveFilter] = useState('all')
  const [selectedProject, setSelectedProject] = useState(null)

  const visibleProjects = useMemo(
    () =>
      activeFilter === 'all'
        ? projects
        : projects.filter((project) => project.category === activeFilter),
    [activeFilter],
  )

  const isFiltered = activeFilter !== 'all'
  const selectedIndex = selectedProject
    ? projects.findIndex((project) => project.id === selectedProject.id)
    : -1
  const nextProject =
    selectedIndex >= 0 ? projects[(selectedIndex + 1) % projects.length] : null

  const openNextProject = () => {
    if (nextProject) setSelectedProject(nextProject)
  }

  return (
    <>
      <section className="projects section" id="work" aria-labelledby="work-title">
        <div className="shell">
          <div className="section-heading section-heading--projects" data-reveal>
            <div className="section-heading__meta">
              <span className="section-kicker">
                <i>02</i>
                SELECTED WORK / 精选项目
              </span>
              <span className="section-heading__note">12 FILMS · 2024—2026</span>
            </div>
            <div className="projects__heading-row">
              <h2 id="work-title">
                精选<span>作品</span>
              </h2>
              <p>
                从品牌形象到产品卖点，从横屏叙事到竖屏信息流。
                <br />
                每一支片子，都从传播目标出发，再回到画面本身。
              </p>
            </div>
          </div>

          <div className="project-toolbar" data-reveal>
            <div className="project-filters" role="tablist" aria-label="作品分类">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  className={activeFilter === filter.id ? 'is-active' : ''}
                  type="button"
                  role="tab"
                  aria-selected={activeFilter === filter.id}
                  onClick={() => setActiveFilter(filter.id)}
                >
                  <span>{filter.label}</span>
                  <sup>{String(filter.count).padStart(2, '0')}</sup>
                </button>
              ))}
            </div>
            <p className="project-toolbar__hint">
              <i />
              悬停预览 · 点击播放
            </p>
          </div>

          <div
            className={`project-grid ${isFiltered ? 'project-grid--filtered' : ''}`}
            key={activeFilter}
            data-reveal
          >
            {visibleProjects.map((project, index) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={index}
                filtered={isFiltered}
                onOpen={setSelectedProject}
              />
            ))}
          </div>

          <div className="stills" id="stills">
            <div className="stills__heading" data-reveal>
              <div>
                <span className="section-kicker">
                  <i>STILLS</i>
                  IMAGE / 影像与静帧
                </span>
                <h3>
                  定格的瞬间，
                  <span>也保留片子的呼吸。</span>
                </h3>
              </div>
              <p>
                产品静物与影像静帧精选。点击画面可放大查看。
              </p>
            </div>
            <StillGrid onOpen={onOpenStill} />
          </div>
        </div>
      </section>

      <ProjectModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
        onNext={openNextProject}
        nextProject={nextProject}
      />
    </>
  )
}

function StillGrid({ onOpen }) {
  return (
    <div className="stills-grid" data-reveal>
      {stills.map((still, index) => (
        <button
          className="still-card"
          key={still.id}
          type="button"
          style={{
            '--span': still.span,
            '--ratio': still.ratio,
            '--position': still.position,
            '--card-order': index,
          }}
          onClick={() => onOpen(index)}
          aria-label={`查看大图：${still.title}`}
        >
          <img src={still.image} alt={still.title} loading="lazy" decoding="async" />
          <span className="still-card__veil" aria-hidden="true" />
          <span className="still-card__info">
            <span>
              <small>{still.meta}</small>
              <strong>{still.title}</strong>
            </span>
            <span className="still-card__plus">
              <Plus />
            </span>
          </span>
        </button>
      ))}
    </div>
  )
}
