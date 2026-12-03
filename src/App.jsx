import { useEffect, useState } from 'react'
import LoginScreen from './os/LoginScreen.jsx'
import Desktop from './os/Desktop.jsx'
import QuickView from './views/QuickView.jsx'
import { readRoute } from './lib/route.js'

const MOBILE_WIDTH = 768

export default function App() {
  const [route] = useState(readRoute)
  const [screen, setScreen] = useState(route.quick ? 'quick' : 'login')
  const [isMobile, setIsMobile] = useState(window.innerWidth < MOBILE_WIDTH)

  useEffect(() => {
    const onResize = () => setIsMobile(window.innerWidth < MOBILE_WIDTH)
    window.addEventListener('resize', onResize)
    return () => window.removeEventListener('resize', onResize)
  }, [])

  // 폰에서는 항상 목록 화면
  if (isMobile) return <QuickView />

  if (screen === 'quick') {
    return <QuickView onOpenTerminal={() => { window.history.replaceState(null, '', '#/'); setScreen('desktop') }} />
  }
  if (screen === 'login') {
    return <LoginScreen target={route} onLogin={() => setScreen('desktop')} />
  }
  return (
    <Desktop
      initial={route}
      onQuickView={() => { window.history.replaceState(null, '', '#/quick'); setScreen('quick') }}
      onLogout={() => setScreen('login')}
    />
  )
}
