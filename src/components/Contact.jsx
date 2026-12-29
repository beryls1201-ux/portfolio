import { useRef, useState } from 'react'
import { CONTACT, LINKS } from '../data/content.js'
import { media, useRevealOnce, scrollToY } from '../lib.js'
import FileLink from './FileLink.jsx'
import './Contact.css'

// ⑤ 연락 (3F 도착). 들어올 때 바닥의 신호색 선이 문 안으로 그려집니다(한 번만).
export default function Contact() {
  const ref = useRef(null)
  const shown = useRevealOnce(ref, { threshold: 0.35 })
  const [copied, setCopied] = useState(false)

  const copy = async () => {
    if (!LINKS.email) return
    try {
      await navigator.clipboard.writeText(LINKS.email)
    } catch {
      return
    }
    setCopied(true)
    setTimeout(() => setCopied(false), 2000)
  }

  return (
    <section id="contact" className={`contact ${shown ? 'is-shown' : ''}`} ref={ref} aria-labelledby="contact-title">
      <div className="contact__scene" aria-hidden="true">
        <picture>
          <source media="(max-width: 767px)" srcSet={media('door-3f-mobile.webp')} />
          <img src={media('door-3f-desktop.webp')} alt="" className="contact__img" />
        </picture>
        <span className="contact__floorline" />
      </div>
      <div className="contact__body">
        <p className="t-label contact__small">{CONTACT.small}</p>
        <h2 id="contact-title" className="t-big">
          {CONTACT.big}
        </h2>
        <div className="contact__plates">
          <button type="button" className="plate contact__plate" onClick={copy} aria-disabled={!LINKS.email}>
            <span className="t-label">이메일</span>
            <span className="contact__value">{copied ? '복사됨' : LINKS.email || ''}</span>
          </button>
          <FileLink href={LINKS.github} className="plate contact__plate">
            <span className="t-label">GitHub</span>
            <span className="contact__value">{LINKS.github ? LINKS.github.replace('https://', '') : ''}</span>
          </FileLink>
        </div>
        <div className="contact__buttons">
          <FileLink href={LINKS.portfolioPdf} className="pill pill--light">
            포트폴리오 PDF
          </FileLink>
          <FileLink href={LINKS.resume} className="pill pill--line">
            이력서
          </FileLink>
        </div>
        <p className="contact__foot t-small">
          © 홍정민 ·{' '}
          <button type="button" className="contact__top" onClick={() => scrollToY(0)}>
            처음으로
          </button>
        </p>
      </div>
      <span className="sr-only" aria-live="polite">
        {copied ? '복사됨' : ''}
      </span>
    </section>
  )
}
