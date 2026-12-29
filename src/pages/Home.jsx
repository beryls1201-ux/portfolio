import { useEffect, useLayoutEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Opening from '../components/Opening.jsx'
import Fork from '../components/Fork.jsx'
import About from '../components/About.jsx'
import Process from '../components/Process.jsx'
import Contact from '../components/Contact.jsx'
import { useNav } from '../App.jsx'
import { STATIONS } from '../data/content.js'
import { useMedia, MOBILE_QUERY, isReduced } from '../lib.js'
import './Home.css'

const topOf = (id) => {
  const el = document.getElementById(id)
  return el ? el.getBoundingClientRect().top + window.scrollY : Infinity
}

export default function Home() {
  const { setActive, setFloating, setTone } = useNav()
  const mobile = useMedia(MOBILE_QUERY)
  const [reduced] = useState(isReduced)
  const location = useLocation()
  const navigate = useNavigate()
  const [arrive, setArrive] = useState(false)

  // 지금 보는 역, 떠 있는 버튼, 상단 바 색
  useEffect(() => {
    const update = () => {
      const probe = window.scrollY + window.innerHeight * 0.5
      let a = -1
      STATIONS.forEach((s, i) => {
        if (topOf(s.id) <= probe) a = i
      })
      setActive(a)
      setFloating(a >= 0 && a <= 2)
      const bar = window.scrollY + 32
      const lightFrom = topOf('about')
      const darkFrom = topOf('contact')
      setTone(bar >= lightFrom && bar < darkFrom ? 'light' : 'dark')
    }
    update()
    window.addEventListener('scroll', update, { passive: true })
    window.addEventListener('resize', update)
    return () => {
      window.removeEventListener('scroll', update)
      window.removeEventListener('resize', update)
    }
  }, [setActive, setFloating, setTone, mobile])

  // 다른 페이지에서 역을 눌러 왔거나 "작업으로 돌아가기"로 왔을 때: 바로 이동
  useLayoutEffect(() => {
    const id = location.state?.scrollTo
    if (!id) {
      window.scrollTo(0, 0)
      return
    }
    ScrollTrigger.refresh()
    window.scrollTo(0, topOf(id))
    if (!reduced) setArrive('normal')
    navigate('.', { replace: true, state: null })
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // 작업 보기: 영상을 건너뛰고 갈림길로 (장면 전환)
  const jumpToWork = () => {
    window.scrollTo(0, topOf('work'))
    if (!reduced) {
      setArrive(false)
      requestAnimationFrame(() => setArrive('scene'))
    }
  }

  return (
    <div className={`home ${arrive ? `is-arrive is-arrive--${arrive}` : ''}`} onAnimationEnd={() => setArrive(false)}>
      <Opening onWorkJump={jumpToWork} />
      {mobile && !reduced && <div id="fork-cards-slot" className="fork-slot" />}
      {reduced && (
        <section id="work" aria-label="작업">
          <Fork variant={mobile ? 'section' : 'static'} />
        </section>
      )}
      <About />
      <Process />
      <Contact />
    </div>
  )
}
