import { useState } from 'react'
import { profile } from '../data/site'
import HorizonBloom from './HorizonBloom'
import { ArrowUpRight, FrameMark } from './Icons'

export default function Contact() {
  const [copied, setCopied] = useState(false)

  const copyWechat = async () => {
    try {
      await navigator.clipboard.writeText(profile.wechat)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      setCopied(false)
    }
  }

  return (
    <section className="contact" id="contact" aria-labelledby="contact-title">
      <HorizonBloom />
      <div className="contact__ghost" aria-hidden="true">
        NEXT FRAME
      </div>

      <div className="contact__inner shell">
        <div className="contact__main">
          <span className="section-kicker section-kicker--light">
            <i>04</i>
            CONTACT / 联系我
          </span>

          <h2 id="contact-title">
            下一帧，
            <span>一起完成。</span>
          </h2>

          <p className="contact__lead">
            如果你正在寻找一位懂拍摄、懂内容，
            <br />
            也能把节奏剪准的视频剪辑师，欢迎聊聊。
          </p>

          <div className="contact__actions">
            <a className="button button--solid button--large" href="#work">
              <span>再看一遍作品</span>
              <ArrowUpRight size={18} />
            </a>
            <a className="contact__back-top" href="#home">
              <span>返回顶部</span>
              <i>↑</i>
            </a>
          </div>
        </div>

        <aside className="contact-card" data-reveal>
          <div className="contact-card__header">
            <div>
              <span>CONTACT CARD</span>
              <strong>{profile.name}</strong>
            </div>
            <FrameMark className="contact-card__mark" />
          </div>

          <div className="contact-card__list">
            <div className="contact-line">
              <span>地点</span>
              <strong>天津</strong>
            </div>
            <div className="contact-line">
              <span>工作项目</span>
              <strong>拍摄剪辑</strong>
            </div>
            <div className="contact-line contact-line--primary">
              <span>联系方式</span>
              <a href={`tel:${profile.phone}`}>{profile.phone}</a>
            </div>
            <div className="contact-line contact-line--primary">
              <span>微信（添加备注来意）</span>
              <div className="contact-line__wechat">
                <strong>{profile.wechat}</strong>
                <button type="button" onClick={copyWechat} aria-label="复制微信号">
                  {copied ? '已复制' : '复制'}
                </button>
              </div>
            </div>
          </div>
        </aside>
      </div>

      <footer className="site-footer shell">
        <div className="site-footer__brand">
          <span className="brand__letters">BZY</span>
          <span>BAI ZIYUE · VIDEO EDITOR</span>
        </div>
        <p>把时间的余韵，留在画面里。</p>
        <div className="site-footer__meta">
          <span>© 2026 白子跃</span>
          <span>REACT + VITE</span>
        </div>
      </footer>
    </section>
  )
}
