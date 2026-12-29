import { useEffect, useRef, useState } from 'react'
import './Flip.css'

// 엘리베이터 숫자판: 올라갈 때는 위로 밀려 바뀌고, 내려갈 때는 아래로 바뀝니다.
export default function Flip({ value, dir = 1, className = '' }) {
  const [items, setItems] = useState([{ v: value, k: 0, state: 'now' }])
  const key = useRef(0)
  const last = useRef(value)

  useEffect(() => {
    if (value === last.current) return
    last.current = value
    key.current += 1
    const k = key.current
    setItems((prev) => [
      ...prev.filter((p) => p.state === 'now').map((p) => ({ ...p, state: dir > 0 ? 'out-up' : 'out-down' })),
      { v: value, k, state: dir > 0 ? 'in-up' : 'in-down' },
    ])
    const raf = requestAnimationFrame(() =>
      requestAnimationFrame(() => setItems((prev) => prev.map((p) => (p.k === k ? { ...p, state: 'now' } : p)))),
    )
    const t = setTimeout(() => setItems((prev) => prev.filter((p) => p.k === k)), 450)
    return () => {
      cancelAnimationFrame(raf)
      clearTimeout(t)
    }
  }, [value, dir])

  return (
    <span className={`flip ${className}`}>
      <span className="flip__ghost" aria-hidden="true">
        {value}
      </span>
      {items.map((p) => (
        <span key={p.k} className={`flip__item is-${p.state}`} aria-hidden={p.state !== 'now'}>
          {p.v}
        </span>
      ))}
    </span>
  )
}
