import { createContext, useContext, useEffect, useState } from 'react'
import { Routes, Route, useLocation, Navigate } from 'react-router-dom'
import Home from './pages/Home.jsx'
import CasePage from './pages/CasePage.jsx'
import TopBar from './components/TopBar.jsx'
import FloatingButtons from './components/FloatingButtons.jsx'
import Loading from './components/Loading.jsx'
import { isReduced } from './lib.js'

// 지금 보는 역(-1: 첫 화면·영상)과 떠 있는 버튼 표시 여부
const NavContext = createContext(null)
export const useNav = () => useContext(NavContext)

const LOADED_KEY = '3f-loaded'

export default function App() {
  const location = useLocation()
  const isHome = location.pathname === '/' || location.pathname === ''
  const [active, setActive] = useState(-1)
  const [floating, setFloating] = useState(false)
  const [tone, setTone] = useState(isHome ? 'dark' : 'light')
  const [loading, setLoading] = useState(
    () => isHome && !sessionStorage.getItem(LOADED_KEY) && !isReduced(),
  )
  const [introGo, setIntroGo] = useState(!loading)

  useEffect(() => {
    if (!isHome) {
      setActive(0)
      setFloating(true)
      setTone('light')
    }
  }, [isHome])

  const finishLoading = () => {
    sessionStorage.setItem(LOADED_KEY, '1')
    setLoading(false)
  }

  return (
    <NavContext.Provider value={{ active, setActive, floating, setFloating, tone, setTone, introGo }}>
      <a className="skip-link" href="#main">본문으로 건너뛰기</a>
      <TopBar hidden={loading} />
      <main id="main">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/work/suwon" element={<CasePage slug="suwon" />} />
          <Route path="/work/onsum" element={<CasePage slug="onsum" />} />
          <Route path="*" element={<Navigate to="/" replace />} />
        </Routes>
      </main>
      <FloatingButtons />
      {loading && <Loading onShrinkStart={() => setIntroGo(true)} onDone={finishLoading} />}
    </NavContext.Provider>
  )
}
