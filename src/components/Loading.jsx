import { useEffect, useRef, useState } from 'react'
import { loadVideo } from '../videoLoader.js'
import { STATIONS } from '../data/content.js'
import './Loading.css'

const MIN = 1200
const MAX = 3000
const SCENE = 1000

// 검은 화면 가운데 3F 이름표, 아래로 신호색 선이 실제 진행률만큼 차오릅니다.
export default function Loading({ onShrinkStart, onDone }) {
  const [progress, setProgress] = useState(0)
  const [leaving, setLeaving] = useState(false)
  const started = useRef(performance.now())
  const ended = useRef(false)
  const labelRef = useRef(null)
  const [labelMove, setLabelMove] = useState(null)

  const finish = () => {
    if (ended.current) return
    ended.current = true
    // 3F 이름표를 상단 바 이름표 자리로 옮깁니다.
    const target = document.querySelector('.topbar__logo')
    const label = labelRef.current
    if (target && label) {
      const a = label.getBoundingClientRect()
      const b = target.getBoundingClientRect()
      const scale = b.height / a.height
      setLabelMove(
        `translate(${b.left + b.width / 2 - (a.left + a.width / 2)}px, ${b.top + b.height / 2 - (a.top + a.height / 2)}px) scale(${scale})`,
      )
    }
    setLeaving(true)
    onShrinkStart()
    setTimeout(onDone, SCENE)
  }

  useEffect(() => {
    const v = loadVideo()
    const off = v.subscribe(setProgress)
    const tMax = setTimeout(finish, MAX)
    v.promise.then(() => {
      const wait = Math.max(0, MIN - (performance.now() - started.current))
      setTimeout(finish, wait)
    })
    const onKey = (e) => e.key === 'Escape' && finish()
    window.addEventListener('keydown', onKey)
    return () => {
      off()
      clearTimeout(tMax)
      window.removeEventListener('keydown', onKey)
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  const shown = leaving ? 1 : progress

  return (
    <div className={`loading ${leaving ? 'is-leaving' : ''}`} role="status" aria-live="polite">
      <button type="button" className="loading__skip" onClick={finish}>
        건너뛰기
      </button>
      <div className="loading__center">
        <span className="loading__label" ref={labelRef} style={labelMove ? { transform: labelMove } : undefined}>
          3F
        </span>
        <div className="loading__track">
          <span className="loading__fill" style={{ transform: `scaleX(${shown})` }} />
          <ol className="loading__stations">
            {STATIONS.map((s, i) => (
              <li key={s.id} className={shown >= (i + 1) / 4 - 0.001 ? 'is-on' : ''}>
                <span className="loading__dot" />
                <span className="loading__name">{s.label}</span>
              </li>
            ))}
          </ol>
        </div>
      </div>
    </div>
  )
}
