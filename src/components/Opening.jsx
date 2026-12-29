import { useEffect, useRef, useState } from 'react'
import { gsap } from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { HERO } from '../data/content.js'
import { useNav } from '../App.jsx'
import { loadVideo, getVideoSource } from '../videoLoader.js'
import { isReduced, useMedia, MOBILE_QUERY } from '../lib.js'
import Fork from './Fork.jsx'
import './Opening.css'

gsap.registerPlugin(ScrollTrigger)

// 모바일: 0 ~ 0.7 영상 진행, 0.7 ~ 0.85 화면이 넓어져 갈림길 전체가 보임, 그 뒤 카드가 올라옴
const M_VIDEO_END = 0.7
const M_WIDE_END = 0.85
const ease = (t) => 1 - Math.pow(1 - t, 3)

// 세로 화면을 꽉 채운 영상(가운데만 보임) → 가로 폭에 맞춘 16:9 그림(위쪽 고정)
function placeMobileFrame(frame, shade, p) {
  if (!frame) return
  const W = frame.parentElement.clientWidth
  const H = frame.parentElement.clientHeight
  const coverW = Math.max(W, (H * 16) / 9)
  const coverH = (coverW * 9) / 16
  const x0 = (W - coverW) / 2
  const y0 = (H - coverH) / 2
  const topbar = parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--topbar-h')) || 64
  const y1 = topbar + 24
  const t = ease(Math.min(1, Math.max(0, (p - M_VIDEO_END) / (M_WIDE_END - M_VIDEO_END))))
  const s = 1 + (W / coverW - 1) * t
  const x = x0 + (0 - x0) * t
  const y = y0 + (y1 - y0) * t
  frame.style.width = `${coverW}px`
  frame.style.height = `${coverH}px`
  frame.style.transform = `translate(${x}px, ${y}px) scale(${s})`
  if (shade) shade.style.opacity = String(1 - t)
}

// ① 첫 화면 + 오프닝 영상.
// 화면 높이의 3배를 스크롤하는 동안 영상 시점이 처음부터 갈림길까지 옮겨 갑니다.
// 데스크톱은 영상 끝 장면 위에 갈림길(②)이 그대로 열립니다.
export default function Opening({ onWorkJump }) {
  const { introGo } = useNav()
  const mobile = useMedia(MOBILE_QUERY)
  const wrapRef = useRef(null)
  const videoRef = useRef(null)
  const textRef = useRef(null)
  const frameRef = useRef(null)
  const shadeRef = useRef(null)
  const target = useRef(0)
  const mobileRef = useRef(mobile)
  mobileRef.current = mobile
  const [src, setSrc] = useState(null)
  const [ended, setEnded] = useState(false)
  const [reduced] = useState(isReduced)
  const { poster } = getVideoSource()

  // 영상 받기 (로딩이 이미 시작했으면 같은 것을 씁니다)
  useEffect(() => {
    if (reduced) return
    let alive = true
    loadVideo().promise.then((url) => alive && setSrc(url))
    return () => {
      alive = false
    }
  }, [reduced])

  // 스크롤 비율 → 영상 시점
  useEffect(() => {
    if (reduced) return
    const st = ScrollTrigger.create({
      trigger: wrapRef.current,
      start: 'top top',
      end: 'bottom bottom',
      onUpdate: (self) => {
        const p = self.progress
        target.current = p
        if (textRef.current) {
          const o = Math.max(0, 1 - p / 0.1)
          textRef.current.style.opacity = o
          textRef.current.style.visibility = o === 0 ? 'hidden' : 'visible'
        }
        setEnded(mobileRef.current ? p >= M_WIDE_END : p > 0.995)
      },
    })
    let raf
    const tick = () => {
      const p = target.current
      const m = mobileRef.current
      if (m) placeMobileFrame(frameRef.current, shadeRef.current, p)
      else if (frameRef.current && frameRef.current.style.transform) {
        frameRef.current.style.cssText = ''
        if (shadeRef.current) shadeRef.current.style.opacity = ''
      }
      const v = videoRef.current
      if (v && v.duration && v.readyState >= 1) {
        // 모바일은 영상이 먼저 끝나고, 이어서 화면이 넓어지며 두 길이 보입니다.
        const vp = m ? Math.min(1, p / M_VIDEO_END) : p
        const want = vp * (v.duration - 0.05)
        if (Math.abs(v.currentTime - want) > 0.02 && !v.seeking) v.currentTime = want
      }
      raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => {
      st.kill()
      cancelAnimationFrame(raf)
    }
  }, [reduced])

  // iOS 사파리가 첫 프레임을 그리도록 한 번 깨웁니다.
  useEffect(() => {
    const v = videoRef.current
    if (!v || !src) return
    const p = v.play()
    if (p && p.then) p.then(() => v.pause()).catch(() => {})
  }, [src])

  const goWork = (e) => {
    e.preventDefault()
    onWorkJump()
  }

  return (
    <section className={`opening ${reduced ? 'is-still' : ''}`} ref={wrapRef} aria-label="첫 화면">
      <div className="opening__stage">
        <div className={`opening__frame ${mobile && !reduced ? 'is-moving' : ''}`} ref={frameRef}>
          {reduced || !src ? (
            <img className="opening__media" src={poster} alt="" />
          ) : (
            <video
              ref={videoRef}
              className="opening__media"
              src={src}
              poster={poster}
              muted
              playsInline
              preload="auto"
              aria-hidden="true"
              tabIndex={-1}
            />
          )}
        </div>
        <div className="opening__shade" ref={shadeRef} aria-hidden="true" />

        <div className={`opening__text ${introGo ? 'is-go' : ''}`} ref={textRef}>
          <h1 className="opening__title t-display">
            {HERO.lines.map((l, i) => (
              <span key={l} className="opening__line" style={{ '--i': i }}>
                <span>{l}</span>
              </span>
            ))}
          </h1>
          <p className="opening__intro" style={{ '--i': 3 }}>
            <span>{HERO.intro[0]}</span> <span>{HERO.intro[1]}</span>
          </p>
          <a href="#work" className="pill pill--light opening__cta" style={{ '--i': 4 }} onClick={goWork}>
            {HERO.cta}
          </a>
          <span className="opening__cue" aria-hidden="true" />
        </div>

        {!reduced && <Fork variant={mobile ? 'mobile-stage' : 'stage'} visible={ended} />}
      </div>
      {!reduced && <span id="work" className="opening__work-anchor" aria-hidden="true" />}
    </section>
  )
}
