import { useEffect, useRef, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { PROCESS, FLOORS } from '../data/content.js'
import { useMedia, MOBILE_QUERY } from '../lib.js'
import Flip from './Flip.jsx'
import FloorBand from './FloorBand.jsx'
import StopLine from './StopLine.jsx'
import './Process.css'

// 단계가 바뀔 때 번호와 방향을 알려 줍니다. 위로 되돌아가면 dir = -1
export function useStepTracker(stepRefs, sectionRef) {
  const [index, setIndex] = useState(0)
  const [dir, setDir] = useState(1)
  const [inside, setInside] = useState(false)
  useEffect(() => {
    const triggers = stepRefs.current.map((el, i) =>
      ScrollTrigger.create({
        trigger: el,
        start: 'top 45%',
        end: 'bottom 45%',
        onEnter: () => {
          setDir(1)
          setIndex(i)
        },
        onEnterBack: () => {
          setDir(-1)
          setIndex(i)
        },
      }),
    )
    const sec = ScrollTrigger.create({
      trigger: sectionRef.current,
      start: 'top top+=64',
      end: 'bottom top+=108',
      onToggle: (self) => setInside(self.isActive),
    })
    return () => {
      triggers.forEach((t) => t.kill())
      sec.kill()
    }
  }, [stepRefs, sectionRef])
  return { index, dir, inside }
}

// ④ 일하는 방식 (엘리베이터)
export default function Process() {
  const mobile = useMedia(MOBILE_QUERY)
  const sectionRef = useRef(null)
  const stepRefs = useRef([])
  const { index, dir, inside } = useStepTracker(stepRefs, sectionRef)
  const step = PROCESS[index]
  const floor = FLOORS.find((f) => f.floor === step.floor)

  return (
    <section id="process" className="process" ref={sectionRef} aria-labelledby="process-title">
      <div className="wrap">
        <p className="station t-label" id="process-title">
          일하는 방식
        </p>
        <div className="process__grid">
          <div className="process__panel" aria-hidden="true">
            <div className="process__floor t-label">
              <Flip value={`${floor.floor} ${floor.name}`} dir={dir} />
            </div>
            <div className="process__num">
              <Flip value={step.no} dir={dir} />
            </div>
            <StopLine items={PROCESS} index={index} />
          </div>
          <ol className="process__steps">
            {PROCESS.map((s, i) => {
              const f = FLOORS.find((x) => x.floor === s.floor)
              return (
                <li key={s.no} ref={(el) => (stepRefs.current[i] = el)} className={`process__step ${i === index ? 'is-now' : ''}`}>
                  <p className="t-label process__meta">
                    {f.floor} {f.name} · {s.no}
                  </p>
                  <h3 className="t-step">{s.title}</h3>
                  <p className="process__text">{s.text}</p>
                </li>
              )
            })}
          </ol>
        </div>
      </div>
      {mobile && <FloorBand visible={inside} index={index} dir={dir} />}
    </section>
  )
}
