import { useEffect, useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { STATIONS } from '../data/content.js'
import { useNav } from '../App.jsx'
import { scrollToId, scrollToY } from '../lib.js'
import './TopBar.css'

export default function TopBar({ hidden }) {
  const { active, tone } = useNav()
  const location = useLocation()
  const navigate = useNavigate()
  const isHome = location.pathname === '/'
  const [open, setOpen] = useState(false)
  const menuRef = useRef(null)
  const burgerRef = useRef(null)

  const go = (id) => {
    setOpen(false)
    if (isHome) scrollToId(id)
    else navigate('/', { state: { scrollTo: id } })
  }
  const goTop = () => {
    setOpen(false)
    if (isHome) scrollToY(0)
    else navigate('/')
  }

  // 메뉴: Esc로 닫기, 열린 동안 초점은 메뉴 안에만
  useEffect(() => {
    if (!open) return
    const menu = menuRef.current
    const items = () => menu.querySelectorAll('button, a')
    items()[0]?.focus()
    const onKey = (e) => {
      if (e.key === 'Escape') {
        setOpen(false)
        burgerRef.current?.focus()
      }
      if (e.key === 'Tab') {
        const list = items()
        const first = list[0]
        const last = list[list.length - 1]
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault()
          last.focus()
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault()
          first.focus()
        }
      }
    }
    document.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => {
      document.removeEventListener('keydown', onKey)
      document.body.style.overflow = ''
    }
  }, [open])

  const pct = active < 0 ? 0 : (active / (STATIONS.length - 1)) * 100

  return (
    <header className={`topbar topbar--${tone} ${active >= 0 ? 'is-solid' : ''} ${hidden ? 'is-hidden' : ''}`}>
      <div className="topbar__inner">
        <button type="button" className="topbar__logo" onClick={goTop} aria-label="3F, 맨 위로">
          3F
        </button>

        <nav className="topbar__route" aria-label="섹션">
          <span className="topbar__rail" aria-hidden="true">
            <span className="topbar__rail-fill" style={{ width: `${pct}%` }} />
            <span
              className={`topbar__marker ${active < 0 ? 'is-off' : ''}`}
              style={{ left: `${pct}%` }}
            />
          </span>
          <ol className="topbar__stations">
            {STATIONS.map((s, i) => (
              <li key={s.id} style={{ left: `${(i / (STATIONS.length - 1)) * 100}%` }}>
                <button
                  type="button"
                  className={`topbar__station ${i === active ? 'is-now' : ''} ${i < active ? 'is-passed' : ''}`}
                  aria-current={i === active ? 'location' : undefined}
                  onClick={() => go(s.id)}
                >
                  {s.label}
                </button>
              </li>
            ))}
          </ol>
        </nav>

        <button
          type="button"
          ref={burgerRef}
          className={`topbar__burger ${open ? 'is-open' : ''}`}
          aria-label={open ? '메뉴 닫기' : '메뉴 열기'}
          aria-expanded={open}
          aria-controls="mobile-menu"
          onClick={() => setOpen((v) => !v)}
        >
          <span />
          <span />
        </button>
      </div>

      <div
        id="mobile-menu"
        ref={menuRef}
        className={`menu ${open ? 'is-open' : ''}`}
        role="dialog"
        aria-modal="true"
        aria-label="메뉴"
        inert={!open}
      >
        <ol className="menu__list">
          {STATIONS.map((s, i) => (
            <li key={s.id} style={{ '--i': i }}>
              <span className={`menu__dot ${i === active ? 'is-now' : ''}`} aria-hidden="true" />
              <button type="button" className="menu__item" onClick={() => go(s.id)} aria-current={i === active ? 'location' : undefined}>
                {s.label}
              </button>
            </li>
          ))}
        </ol>
        <button type="button" className="menu__close" onClick={() => { setOpen(false); burgerRef.current?.focus() }} aria-label="메뉴 닫기">
          <span />
          <span />
        </button>
      </div>
    </header>
  )
}
