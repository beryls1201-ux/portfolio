import { useRef } from 'react'
import { ABOUT } from '../data/content.js'
import { useRevealOnce } from '../lib.js'
import './About.css'

// ③ 소개. 사진 → 문장 → 안내판이 차례로 나타납니다(처음 한 번만).
export default function About() {
  const ref = useRef(null)
  const shown = useRevealOnce(ref)
  return (
    <section id="about" className={`about ${shown ? 'is-shown' : ''}`} ref={ref} aria-labelledby="about-title">
      <div className="wrap about__wrap">
        <p className="station t-label" aria-hidden="true">
          소개
        </p>
        <div className="about__grid">
          <div className="about__photo slot reveal" style={{ '--i': 0 }} role="img" aria-label="프로필 사진" />
          <div className="about__body">
            <p className="about__name t-sub reveal" style={{ '--i': 1 }}>
              {ABOUT.name}
            </p>
            <h2 id="about-title" className="t-big reveal" style={{ '--i': 1 }}>
              {ABOUT.statement}
            </h2>
            <dl className="about__plates reveal" style={{ '--i': 2 }}>
              <div className="plate about__plate">
                <dt className="t-label">관심</dt>
                <dd>{ABOUT.interests}</dd>
              </div>
              <div className="plate about__plate">
                <dt className="t-label">도구</dt>
                <dd>
                  {ABOUT.tools.map(([k, v]) => (
                    <span key={k} className="about__tool">
                      <span className="about__tool-k t-label">{k}</span>
                      <span>{v}</span>
                    </span>
                  ))}
                </dd>
              </div>
            </dl>
          </div>
        </div>
      </div>
    </section>
  )
}
