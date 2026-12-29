import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { createPortal } from 'react-dom'
import { useNavigate } from 'react-router-dom'
import { CASES } from '../data/content.js'
import { media, isReduced, useMedia, HOVER_QUERY } from '../lib.js'
import './Fork.css'

// 갈림길 이미지(1920×1080) 안에서 두 길의 소실점 위치(비율)
const IMG = { w: 1920, h: 1080 }
const VP = { left: { x: 0.34, y: 0.49 }, right: { x: 0.67, y: 0.49 } }
const SIDES = ['left', 'right']
const CASE_BY_SIDE = { left: CASES.suwon, right: CASES.onsum }

function coverPoint(box, fx, fy) {
  const s = Math.max(box.w / IMG.w, box.h / IMG.h)
  const dw = IMG.w * s
  const dh = IMG.h * s
  return { x: (box.w - dw) / 2 + fx * dw, y: (box.h - dh) / 2 + fy * dh }
}

/*
  variant
  - stage: 데스크톱. 영상 마지막 장면 위에 그대로 열립니다(visible로 나타남).
  - static: 데스크톱 + 동작 줄이기. 화면 하나짜리 섹션.
  - section: 모바일 + 동작 줄이기. 위에 갈림길 그림, 아래 카드 2장.
  - mobile-stage: 모바일. 영상이 넓어져 멈춘 자리에 갈림길 그림이 그대로 남고,
    카드 2장은 영상 구간 바로 아래(#fork-cards-slot)에서 올라옵니다.
*/
export default function Fork({ variant, visible = true }) {
  const navigate = useNavigate()
  const canHover = useMedia(HOVER_QUERY)
  const imgBoxRef = useRef(null)
  const [box, setBox] = useState({ w: 1, h: 1 })
  const [hover, setHover] = useState(null)
  const [going, setGoing] = useState(null) // 'line' → 'zoom'
  const [side, setSide] = useState(null)
  const isSection = variant === 'section' || variant === 'mobile-stage'
  const [slot, setSlot] = useState(null)
  useEffect(() => {
    if (variant === 'mobile-stage') setSlot(document.getElementById('fork-cards-slot'))
  }, [variant])

  useLayoutEffect(() => {
    const el = imgBoxRef.current
    if (!el) return
    const ro = new ResizeObserver(() => setBox({ w: el.clientWidth || 1, h: el.clientHeight || 1 }))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])

  const vp = {
    left: coverPoint(box, VP.left.x, VP.left.y),
    right: coverPoint(box, VP.right.x, VP.right.y),
  }

  const go = (s) => {
    if (going) return
    const to = `/work/${CASE_BY_SIDE[s].slug}`
    if (isReduced()) {
      navigate(to)
      return
    }
    setSide(s)
    setHover(s)
    setGoing('line')
    setTimeout(() => setGoing('zoom'), 200)
    setTimeout(() => navigate(to, { state: { fromFork: true } }), 1200)
  }

  useEffect(() => () => setGoing(null), [])

  const active = side || hover
  const lineLen = going ? 1 : active ? 0.6 : 0
  const origin = active ? `${vp[active].x}px ${vp[active].y}px` : '50% 50%'
  const showCards = !canHover

  const halfProps = (s) => ({
    href: `${import.meta.env.BASE_URL}work/${CASE_BY_SIDE[s].slug}`,
    onClick: (e) => {
      e.preventDefault()
      go(s)
    },
    onMouseEnter: () => canHover && !going && setHover(s),
    onMouseLeave: () => canHover && !going && setHover(null),
    onFocus: () => !going && setHover(s),
    onBlur: () => !going && setHover(null),
  })

  const cardsEl = (
        <div className="fork__cards wrap">
          {SIDES.map((s) => {
            const c = CASE_BY_SIDE[s]
            return (
              <a key={s} className="fork__mcard plate" {...halfProps(s)}>
                <span className="t-label">{`${c.no} · ${c.kind}`}</span>
                <span className="fork__name t-sub">{c.name}</span>
                <span className="fork__goal">{c.goal}</span>
                <span className="t-small">{c.role}</span>
                <img className="fork__shot" src={media(`case/${c.hero}`)} alt="" loading="lazy" />
                <span className="fork__more t-label">자세히 보기 →</span>
              </a>
            )
          })}
        </div>
  )

  return (
    <div
      className={`fork fork--${variant} ${visible ? 'is-visible' : ''} ${active ? `is-${active}` : ''} ${going ? `is-going is-${going}` : ''}`}
      aria-hidden={!visible}
      inert={!visible}
    >
      <div className="fork__picture" ref={imgBoxRef}>
        <div className="fork__zoom" style={{ transformOrigin: origin }}>
          {SIDES.map((s) => (
            <div key={s} className={`fork__half fork__half--${s}`}>
              <img
                className="fork__img"
                src={media(isSection ? 'fork-mobile.webp' : 'fork-desktop.webp')}
                alt=""
                style={{ transformOrigin: `${vp[s].x}px ${vp[s].y}px` }}
              />
              <span className="fork__dim" />
            </div>
          ))}
          <svg className="fork__lines" width={box.w} height={box.h} aria-hidden="true">
            <line className="fork__stub" x1={box.w / 2} y1={box.h} x2={box.w / 2} y2={box.h - 64} />
            {SIDES.map((s) => (
              <line
                key={s}
                className={`fork__line ${active === s ? 'is-on' : ''}`}
                x1={box.w / 2}
                y1={box.h}
                x2={vp[s].x}
                y2={vp[s].y}
                pathLength="1"
                style={{ strokeDashoffset: active === s ? 1 - lineLen : 1 }}
              />
            ))}
          </svg>
        </div>

        {isSection &&
          SIDES.map((s) => (
            <a key={s} className={`fork__tap fork__tap--${s}`} {...halfProps(s)} aria-label={`${CASE_BY_SIDE[s].no} ${CASE_BY_SIDE[s].name} 자세히 보기`}>
              <span className="fork__tag t-label">{s === 'left' ? `← ${CASE_BY_SIDE[s].no}` : `${CASE_BY_SIDE[s].no} →`}</span>
            </a>
          ))}
      </div>

      {!isSection && (
        <div className="fork__plates">
          {SIDES.map((s) => {
            const c = CASE_BY_SIDE[s]
            return (
              <a key={s} className={`fork__side fork__side--${s}`} {...halfProps(s)}>
                <span className={`fork__card plate ${showCards || active === s ? 'is-open' : ''}`}>
                  <span className="fork__goal">{c.goal}</span>
                  <span className="t-small">{c.role}</span>
                  <img className="fork__shot" src={media(`case/${c.hero}`)} alt="" loading="lazy" />
                </span>
                <span className="fork__plate plate">
                  <span className="t-label">{s === 'left' ? `← ${c.no} · ${c.kind}` : `${c.no} · ${c.kind}`}</span>
                  <span className="fork__name t-sub">{c.name}</span>
                  <span className="fork__more t-label">자세히 보기 →</span>
                </span>
              </a>
            )
          })}
        </div>
      )}

      {variant === 'section' && cardsEl}
      {variant === 'mobile-stage' && slot && createPortal(cardsEl, slot)}

      <span className="fork__white" aria-hidden="true" />
    </div>
  )
}
