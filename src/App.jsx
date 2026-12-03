import { useEffect, useState } from 'react'
import LoginScreen from './os/LoginScreen.jsx'
import Desktop from './os/Desktop.jsx'
import QuickView from './views/QuickView.jsx'
import { readRoute } from './lib/route.js'
import { isFramed, LOGIN_SCALE, DESKTOP_SCALE } from './lib/screen.js'
import { Scaled } from './os/Scaled.jsx'

const MOBILE_WIDTH = 768

export default function App() {
  const [route] = useState(readRoute)
  const [screen, setScreen] = useState(route.quick ? 'quick' : 'login')
  const [isMobile, setIsMobile] = useState(window.innerWidth < MOBILE_WIDTH)
  const [framed, setFramed] = useState(isFramed)

  useEffect(() => {
    const onResize = () => { setIsMobile(window.innerWidth < MOBILE_WIDTH); setFramed(isFramed()) }
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // 폰에서는 항상 목록 화면
  if (isMobile) return <QuickView />

  if (screen === 'quick') {
    return <QuickView onOpenTerminal={() => { window.history.replaceState(null, '', '#/'); setScreen('desktop') }} />
  }
  // 큰 화면이면 모니터 크기로 제한해서 가운데에 두고, 바깥에 벽과 받침을 보여준다
  const stage = (content) => (
    <div className={`stage ${framed ? 'is-framed' : ''}`}>
      <div className="stage-screen">{content}</div>
      {framed && <div className="stage-stand" aria-hidden="true" />}
    </div>
  )

  if (screen === 'login') {
    return stage(<Scaled scale={LOGIN_SCALE}><LoginScreen target={route} onLogin={() => setScreen('desktop')} onQuickView={() => { window.history.replaceState(null, '', '#/quick'); setScreen('quick') }} /></Scaled>)
  }
  const desktop = (
    <Desktop
      initial={route}
      onQuickView={() => { window.history.replaceState(null, '', '#/quick'); setScreen('quick') }}
      onLogout={() => setScreen('login')}
    />
  )
  // 큰 화면에서는 바탕화면도 모니터 테두리 안에 (창 크기를 바꿔도 열린 창이 사라지지 않게 같은 구조 유지)
  return stage(
    <div className={framed ? 'monitor monitor-small' : 'plain'}>
      <Scaled scale={DESKTOP_SCALE}>{desktop}</Scaled>
      {framed && <span className="monitor-led" aria-hidden="true" />}
    </div>,
  )
}
