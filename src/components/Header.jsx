import { useEffect, useState } from 'react'
import { ArrowUpRight } from './Icons'

const navigation = [
  { id: 'home', label: '首页' },
  { id: 'about', label: '经历' },
  { id: 'work', label: '作品' },
  { id: 'strengths', label: '优势' },
  { id: 'contact', label: '联系' },
]

export default function Header() {
  const [scrolled, setScrolled] = useState(false)
  const [active, setActive] = useState('home')

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36)
    handleScroll()
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const sections = navigation
      .map((item) => document.getElementById(item.id))
      .filter(Boolean)

    const observer = new IntersectionObserver(
      (entries) => {
        const visible = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]
        if (visible) setActive(visible.target.id)
      },
      { rootMargin: '-28% 0px -58% 0px', threshold: [0, 0.1, 0.3, 0.6] },
    )

    sections.forEach((section) => observer.observe(section))
    return () => observer.disconnect()
  }, [])

  return (
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="site-header__inner">
        <a className="brand" href="#home" aria-label="白子跃作品集首页">
          <span className="brand__letters">BZY</span>
          <span className="brand__dot">®</span>
          <span className="brand__descriptor">VIDEO EDITOR</span>
        </a>

        <nav className="main-nav" aria-label="主导航">
          {navigation.map((item) => (
            <a
              key={item.id}
              href={`#${item.id}`}
              className={active === item.id ? 'is-active' : ''}
            >
              {item.label}
            </a>
          ))}
        </nav>

        <a className="header-cta" href="#contact">
          <span>合作咨询</span>
          <ArrowUpRight size={16} />
        </a>
      </div>
    </header>
  )
}
