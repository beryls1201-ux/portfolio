import { useLocation, useNavigate } from 'react-router-dom'
import { useNav } from '../App.jsx'
import { LINKS } from '../data/content.js'
import { scrollToId } from '../lib.js'
import FileLink from './FileLink.jsx'
import './FloatingButtons.css'

// 연락하기 · PDF. 첫 화면·영상 구간과 연락 섹션에서는 숨깁니다.
export default function FloatingButtons() {
  const { floating } = useNav()
  const location = useLocation()
  const navigate = useNavigate()

  const toContact = () => {
    if (location.pathname === '/') scrollToId('contact')
    else navigate('/', { state: { scrollTo: 'contact' } })
  }

  return (
    <div className={`floating ${floating ? 'is-shown' : ''}`} inert={!floating}>
      <button type="button" className="pill pill--dark" onClick={toContact}>
        연락하기
      </button>
      <FileLink href={LINKS.portfolioPdf} className="pill pill--light pill--line floating__pdf">
        PDF
      </FileLink>
    </div>
  )
}
