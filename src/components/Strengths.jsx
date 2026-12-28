import { strengths, toolkit } from '../data/site'
import { CutMark, FrameMark, LightMark, LinkMark } from './Icons'

const marks = {
  '01': FrameMark,
  '02': CutMark,
  '03': LightMark,
  '04': LinkMark,
}

export default function Strengths() {
  return (
    <section className="strengths section" id="strengths" aria-labelledby="strengths-title">
      <div className="strengths__ambient" aria-hidden="true" />
      <div className="shell">
        <div className="section-heading section-heading--light" data-reveal>
          <div className="section-heading__meta">
            <span className="section-kicker">
              <i>03</i>
              CAPABILITIES / 个人优势
            </span>
            <span className="section-heading__note">BEYOND THE TIMELINE</span>
          </div>
          <div className="strengths__heading-row">
            <h2 id="strengths-title">
              不只把片子剪完，
              <span>更在意它为什么成立。</span>
            </h2>
            <p>
              从现场到时间线，从审美判断到商业目标，
              <br />
              我的优势是把这些环节连接起来。
            </p>
          </div>
        </div>

        <div className="strength-grid">
          {strengths.map((item, index) => {
            const Mark = marks[item.id]
            return (
              <article
                className={`strength-card strength-card--${item.size}`}
                key={item.id}
                data-reveal
                style={{ '--reveal-delay': `${index * 70}ms` }}
              >
                <div className="strength-card__top">
                  <span className="strength-card__number">{item.id}</span>
                  <span className="strength-card__kicker">{item.kicker}</span>
                  <Mark className="strength-card__mark" />
                </div>
                <div className="strength-card__body">
                  <h3>{item.title}</h3>
                  <p>{item.text}</p>
                </div>
                <div className="strength-card__tags">
                  {item.tags.map((tag) => (
                    <span key={tag}>{tag}</span>
                  ))}
                </div>
                <span className="strength-card__rule" aria-hidden="true" />
              </article>
            )
          })}
        </div>

        <div className="toolkit" data-reveal>
          <div className="toolkit__title">
            <span>TOOLKIT</span>
            <strong>日常工作流</strong>
          </div>
          <div className="toolkit__items" aria-label="工具与技能">
            {toolkit.map((tool, index) => (
              <span key={tool}>
                <i>{String(index + 1).padStart(2, '0')}</i>
                {tool}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
