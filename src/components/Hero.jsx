import { useEffect, useRef } from 'react'
import { ArrowDown, ArrowUpRight, SoundBars } from './Icons'

export default function Hero() {
  const videoRef = useRef(null)

  useEffect(() => {
    const video = videoRef.current
    if (!video) return

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    if (reduceMotion) {
      video.pause()
      return
    }

    const playPromise = video.play()
    if (playPromise) playPromise.catch(() => {})
  }, [])

  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <div className="hero__media" aria-hidden="true">
        <video
          ref={videoRef}
          className="hero__video"
          autoPlay
          muted
          loop
          playsInline
          preload="auto"
          poster="./assets/images/hero-poster.jpg"
        >
          <source src="./assets/videos/coffee-hero-full.mp4" type="video/mp4" />
        </video>
        <div className="hero__veil" />
        <div className="hero__grain" />
      </div>

      <div className="hero__frame hero__frame--top" aria-hidden="true">
        <span>REEL / 2026</span>
        <span>39°08′N · 117°12′E</span>
      </div>

      <div className="hero__content shell">
        <div className="hero__eyebrow">
          <span className="eyebrow-line" />
          <span>白子跃 · 视频剪辑 / 拍摄剪辑</span>
        </div>

        <h1 id="hero-title" className="hero__title">
          <span className="hero__title-line">让每一帧，</span>
          <span className="hero__title-line hero__title-line--accent">留下余韵。</span>
        </h1>

        <div className="hero__lower">
          <p className="hero__lead">
            剪辑不是把镜头接在一起，
            <br />
            而是让情绪在对的时刻发生。
          </p>

          <div className="hero__actions">
            <a className="button button--solid" href="#work">
              <span>查看精选作品</span>
              <ArrowDown size={17} />
            </a>
            <a className="button button--ghost" href="#contact">
              <span>与我合作</span>
              <ArrowUpRight size={17} />
            </a>
          </div>
        </div>
      </div>

      <div className="hero__footer shell">
        <a className="hero__scroll" href="#about" aria-label="向下滚动至个人经历">
          <span className="hero__scroll-circle">
            <ArrowDown size={17} />
          </span>
          <span>SCROLL TO EXPLORE</span>
        </a>

        <div className="hero__meta">
          <span className="hero__meta-item">
            <SoundBars className="sound-bars" />
            影像 / 品牌 / 产品 / 信息流
          </span>
          <span className="hero__meta-item">天津 · 可异地拍摄</span>
          <span className="hero__meta-item hero__meta-item--status">
            <i />
            AVAILABLE FOR PROJECTS
          </span>
        </div>
      </div>

      <div className="hero__side-index" aria-hidden="true">
        <span>01</span>
        <i />
        <span>05</span>
      </div>
    </section>
  )
}
