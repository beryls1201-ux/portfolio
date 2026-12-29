import { useEffect, useState } from 'react'

export const BASE = import.meta.env.BASE_URL // '/portfolio/'
export const media = (name) => `${BASE}media/${name}`

export const MOBILE_QUERY = '(max-width: 767px)'
export const REDUCED_QUERY = '(prefers-reduced-motion: reduce)'
export const HOVER_QUERY = '(hover: hover) and (pointer: fine)'

export function useMedia(query) {
  const [match, setMatch] = useState(() => window.matchMedia(query).matches)
  useEffect(() => {
    const mq = window.matchMedia(query)
    const on = () => setMatch(mq.matches)
    mq.addEventListener('change', on)
    return () => mq.removeEventListener('change', on)
  }, [query])
  return match
}

export const isReduced = () => window.matchMedia(REDUCED_QUERY).matches

// 동작 줄이기면 바로 점프, 아니면 부드럽게 스크롤
export function scrollToY(y) {
  window.scrollTo({ top: y, behavior: isReduced() ? 'auto' : 'smooth' })
}

export function scrollToId(id) {
  const el = document.getElementById(id)
  if (!el) return
  const y = el.getBoundingClientRect().top + window.scrollY - (Number(el.dataset.offset) || 0)
  scrollToY(y)
}

// 처음 한 번만 나타나기
export function useRevealOnce(ref, options = { threshold: 0.2 }) {
  const [shown, setShown] = useState(false)
  useEffect(() => {
    if (!ref.current || shown) return
    if (isReduced()) {
      setShown(true)
      return
    }
    const io = new IntersectionObserver(([e]) => {
      if (e.isIntersecting) {
        setShown(true)
        io.disconnect()
      }
    }, options)
    io.observe(ref.current)
    return () => io.disconnect()
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [shown])
  return shown
}
