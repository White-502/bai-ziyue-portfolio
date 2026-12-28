import { experiences, profile, stats } from '../data/site'
import { ArrowUpRight, SparkMark } from './Icons'

export default function About() {
  return (
    <section className="about section" id="about" aria-labelledby="about-title">
      <div className="shell">
        <div className="about__meta section-heading__meta" data-reveal>
          <span className="section-kicker">
            <i>01</i>
            PROFILE / 个人经历
          </span>
          <span className="section-heading__note">9 YEARS IN MOTION</span>
        </div>

        <div className="about__intro">
          <div className="about__copy" data-reveal>
            <SparkMark className="about__spark" />
            <h2 id="about-title">
              <span>欢迎来到</span>
              <span>我的个人主页</span>
            </h2>

            <p className="about__quote">
              <span className="about__quote-mark">“</span>
              {profile.intro}
              <span className="about__quote-mark">”</span>
            </p>

            <p className="about__signature">
              <strong>{profile.name}</strong>
              <i />
              视频剪辑 / 拍摄剪辑
            </p>
          </div>

          <div className="about__photos about__photos--single" data-reveal>
            <figure className="about-photo about-photo--original">
              <div className="about-photo__image">
                <img
                  src="./assets/images/portrait-original.jpg"
                  alt="白子跃人物照"
                  loading="lazy"
                  decoding="async"
                />
              </div>
            </figure>
          </div>
        </div>

        <div className="about__details" data-reveal>
          <div className="stats">
            {stats.map((item) => (
              <div className="stat" key={item.label}>
                <div className="stat__value">
                  {item.value}
                  <span>{item.unit}</span>
                </div>
                <p>{item.label}</p>
              </div>
            ))}
          </div>

          <div className="about__contact-line">
            <div className="about__contact-copy">
              <span className="about__contact-label">CONTACT / 联系</span>
              <p>
                现居 {profile.location} · {profile.availability}
                <br />
                可接受出差与异地拍摄项目
              </p>
            </div>
            <a className="round-link" href="#contact" aria-label="前往联系方式">
              <ArrowUpRight size={20} />
            </a>
          </div>
        </div>

        <div className="career" data-reveal>
          <div className="career__heading">
            <span>EXPERIENCE MAP</span>
            <h3>工作轨迹</h3>
            <p>从人像摄影到品牌内容，从单点执行到全流程交付。</p>
          </div>

          <div className="career__list">
            {experiences.map((item, index) => (
              <article className="career-row" key={`${item.company}-${item.period}`}>
                <span className="career-row__index">{String(index + 1).padStart(2, '0')}</span>
                <span className="career-row__period">{item.period}</span>
                <div className="career-row__company">
                  <h4>{item.company}</h4>
                  <span>{item.role}</span>
                </div>
                <p className="career-row__summary">{item.summary}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
