import { useEffect, useRef, useState } from 'react'
import { FLOORS, STEPS } from '../data/content.js'
import Flip from './Flip.jsx'
import './FloorBand.css'

// 모바일 층 띠: "1F · 2F · 3F | 03 화면 설계". 상세에서는 ▾로 5단계 목록을 펼칩니다.
export default function FloorBand({ visible, index, dir, onPick }) {
  const [open, setOpen] = useState(false)
  const listRef = useRef(null)
  const step = STEPS[Math.max(0, index)]
  const canPick = Boolean(onPick)

  useEffect(() => {
    if (!visible) setOpen(false)
  }, [visible])

  useEffect(() => {
    if (!open) return
    const onKey = (e) => e.key === 'Escape' && setOpen(false)
    document.addEventListener('keydown', onKey)
    return () => document.removeEventListener('keydown', onKey)
  }, [open])

  const content = (
    <>
      <span className="band__floors t-label">
        {FLOORS.map((f, i) => (
          <span key={f.floor} className={f.floor === step.floor ? 'is-now' : ''}>
            {i > 0 && <span className="band__sep"> · </span>}
            {f.floor}
          </span>
        ))}
      </span>
      <span className="band__bar" aria-hidden="true" />
      <span className="band__step">
        <Flip value={`${step.no} ${step.title}`} dir={dir} />
      </span>
      {canPick && (
        <span className={`band__caret ${open ? 'is-open' : ''}`} aria-hidden="true">
          ▾
        </span>
      )}
    </>
  )

  return (
    <div className={`band ${visible ? 'is-visible' : ''}`} inert={!visible}>
      {canPick ? (
        <button type="button" className="band__row" aria-expanded={open} aria-controls="band-list" onClick={() => setOpen((v) => !v)}>
          {content}
        </button>
      ) : (
        <div className="band__row">{content}</div>
      )}
      {canPick && (
        <ol id="band-list" ref={listRef} className={`band__list ${open ? 'is-open' : ''}`} inert={!open}>
          {STEPS.map((s, i) => (
            <li key={s.no}>
              <button
                type="button"
                className={i === index ? 'is-now' : ''}
                onClick={() => {
                  setOpen(false)
                  onPick(i)
                }}
              >
                <span className="t-label">
                  {s.floor} {s.floorName} · {s.no}
                </span>{' '}
                {s.title}
              </button>
            </li>
          ))}
        </ol>
      )}
    </div>
  )
}
