import { FLOORS } from '../data/content.js'
import './StopLine.css'

// 한 줄 선과 정류 점 5개(층별로 묶음). 지금 위치는 점 크기(12 → 16px)로도 구분합니다.
export default function StopLine({ items, index, onPick, labels = false }) {
  return (
    <ol className="stops">
      {FLOORS.map((f) => (
        <li key={f.floor} className="stops__floor">
          <span className="stops__floor-name t-label">{f.floor}</span>
          <ol className="stops__group">
            {items.map((s, i) =>
              s.floor !== f.floor ? null : (
                <li key={s.no} className={`stops__stop ${i === index ? 'is-now' : ''} ${i < index ? 'is-passed' : ''}`}>
                  {onPick ? (
                    <button type="button" onClick={() => onPick(i)} aria-current={i === index ? 'step' : undefined}>
                      <span className="stops__dot" aria-hidden="true" />
                      {labels && (
                        <span className="stops__label">
                          <span className="t-label">{s.no}</span> {s.title}
                        </span>
                      )}
                    </button>
                  ) : (
                    <span className="stops__dot-row">
                      <span className="stops__dot" />
                    </span>
                  )}
                </li>
              ),
            )}
          </ol>
        </li>
      ))}
    </ol>
  )
}
