import { useEffect, useRef, useState } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { CASES, STEPS } from '../data/content.js'
import { useStepTracker } from '../components/Process.jsx'
import StopLine from '../components/StopLine.jsx'
import FloorBand from '../components/FloorBand.jsx'
import FileLink from '../components/FileLink.jsx'
import { useMedia, MOBILE_QUERY, scrollToY, media } from '../lib.js'
import SIZES from '../data/caseSizes.json'
import './CasePage.css'

const ratio = (file) => {
  const [w, h] = SIZES[file] || [4, 3]
  return w / h
}

function Img({ name, alt, className = '' }) {
  const [w, h] = SIZES[name] || []
  return <img className={`cs-img ${className}`} src={media(`case/${name}`)} alt={alt} width={w} height={h} loading="lazy" decoding="async" />
}

function Block({ b }) {
  switch (b.t) {
    case 'lead':
      return <p className="t-sub cs-lead">{b.text}</p>
    case 'p':
      return <p className="cs-p">{b.text}</p>
    case 'small':
      return <p className="t-small cs-p">{b.text}</p>
    case 'labeled':
      return (
        <div className="cs-labeled">
          <p className="t-label cs-label">{b.label}</p>
          <p>{b.text}</p>
        </div>
      )
    case 'list':
      return (
        <div className="cs-list">
          <p className="t-label cs-label">{b.title}</p>
          <ul>
            {b.items.map((x) => (
              <li key={x}>{x}</li>
            ))}
          </ul>
        </div>
      )
    case 'hypo':
      return (
        <div className="cs-hypo">
          <p className="t-label cs-label">가설</p>
          <p className="t-big">
            <span className="cs-hypo__k">IF</span> {b.if}
          </p>
          <p className="t-big">
            <span className="cs-hypo__k">THEN</span> {b.then}
          </p>
        </div>
      )
    case 'big':
      return (
        <div className="cs-big">
          <p className="t-label cs-label">{b.title}</p>
          <ul>
            {b.items.map((x) => (
              <li key={x} className="t-sub">
                {x}
              </li>
            ))}
          </ul>
        </div>
      )
    case 'pair':
      if (!b.before) {
        return (
          <div className="cs-labeled">
            <p className="t-label cs-label">개선 전후</p>
            <p>{b.caption}</p>
          </div>
        )
      }
      return (
        <figure className="cs-pair">
          <div>
            <p className="t-label cs-label">개선 전</p>
            <Img name={b.before} alt={b.alt[0]} />
          </div>
          <div>
            <p className="t-label cs-label">개선 후</p>
            <Img name={b.after} alt={b.alt[1]} />
          </div>
          <figcaption>{b.caption}</figcaption>
        </figure>
      )
    case 'frames':
      return (
        <ul className={`cs-frames ${b.tall ? 'is-tall' : ''}`} tabIndex={0} aria-label="와이어프레임">
          {b.items.map(([label, file]) => (
            <li key={label}>
              <Img name={file} alt={`와이어프레임 · ${label}`} className="cs-frame" />
              <p className="t-small">{label}</p>
            </li>
          ))}
        </ul>
      )
    case 'shots':
      return (
        <figure className="cs-shots">
          {b.rows.map((row, r) => (
            <div key={r} className="cs-shots__row">
              {row.map(([file, alt]) => (
                <div key={file} style={{ flex: ratio(file) }}>
                  <Img name={file} alt={alt} />
                </div>
              ))}
            </div>
          ))}
          <figcaption>{b.caption}</figcaption>
        </figure>
      )
    default:
      return null
  }
}

export default function CasePage({ slug }) {
  const c = CASES[slug]
  const other = CASES[c.end.to]
  const mobile = useMedia(MOBILE_QUERY)
  const navigate = useNavigate()
  const location = useLocation()
  const bodyRef = useRef(null)
  const stepRefs = useRef([])
  const { index, dir, inside } = useStepTracker(stepRefs, bodyRef)
  const [shown, setShown] = useState(false)

  useEffect(() => {
    window.scrollTo(0, 0)
    setShown(false)
    const r = requestAnimationFrame(() => setShown(true))
    document.title = `${c.name} · 3F 홍정민 포트폴리오`
    return () => cancelAnimationFrame(r)
  }, [slug, c.name, location.key])

  const goStep = (i) => {
    const el = stepRefs.current[i]
    if (!el) return
    const offset = mobile ? 64 + 44 + 16 : 64 + 40
    scrollToY(el.getBoundingClientRect().top + window.scrollY - offset)
  }

  const backToWork = () => navigate('/', { state: { scrollTo: 'work' } })
  const toContact = () => navigate('/', { state: { scrollTo: 'contact' } })

  return (
    <article className={`case ${shown ? 'is-shown' : ''}`} key={slug}>
      <header className="case__summary wrap">
        <p className="t-label reveal" style={{ '--i': 0 }}>
          {c.no} · {c.kind}
        </p>
        <h1 className="t-big reveal" style={{ '--i': 0 }}>
          {c.name}
        </h1>
        <p className="t-sub case__goal reveal" style={{ '--i': 1 }}>
          {c.goal}
        </p>
        <dl className="case__facts reveal" style={{ '--i': 2 }}>
          <div>
            <dt className="t-label">역할</dt>
            <dd>{c.role}</dd>
          </div>
          <div>
            <dt className="t-label">도구</dt>
            <dd>{c.tools}</dd>
          </div>
          <div>
            <dt className="t-label">기간</dt>
            <dd>{c.period}</dd>
          </div>
          <div>
            <dt className="t-label">링크</dt>
            <dd className="case__links">
              <FileLink href={c.links.figma} className="pill pill--line">
                Figma
              </FileLink>
              <FileLink href={c.links.github} className="pill pill--line">
                GitHub
              </FileLink>
              <FileLink href={c.links.site} className="pill pill--dark">
                사이트 보기
              </FileLink>
            </dd>
          </div>
        </dl>
        <img className="case__hero reveal" style={{ '--i': 3 }} src={media(`case/${c.hero}`)} alt={`${c.name} 대표 화면`} width="1000" height="1080" />
      </header>

      <div className="case__body wrap" ref={bodyRef}>
        <nav className="case__toc" aria-label="단계">
          <StopLine items={STEPS} index={index} onPick={goStep} labels />
        </nav>
        <div className="case__steps">
          {c.steps.map((blocks, i) => {
            const s = STEPS[i]
            return (
              <section key={s.no} ref={(el) => (stepRefs.current[i] = el)} className="case__step" aria-labelledby={`step-${s.no}`}>
                <h2 id={`step-${s.no}`} className="t-step">
                  <span className="t-label case__step-floor">
                    {s.floor} {s.floorName} · {s.no}
                  </span>
                  {s.title}
                </h2>
                {blocks.map((b, j) => (
                  <Block key={j} b={b} />
                ))}
              </section>
            )
          })}
        </div>
      </div>

      <footer className="case__end wrap">
        <Link to={`/work/${other.slug}`} className="plate case__next">
          <span className="t-label">
            {c.end.label} · {other.no} {other.name}
          </span>
          <span className="t-sub">{c.end.line}</span>
          <span className="case__next-arrow" aria-hidden="true">
            {c.end.label === '다음 케이스' ? '→' : '←'}
          </span>
        </Link>
        <div className="case__end-actions">
          <button type="button" className="pill pill--line" onClick={backToWork}>
            작업으로 돌아가기
          </button>
          <button type="button" className="pill pill--dark" onClick={toContact}>
            연락
          </button>
        </div>
      </footer>

      {mobile && <FloorBand visible={inside} index={index} dir={dir} onPick={goStep} />}
    </article>
  )
}
