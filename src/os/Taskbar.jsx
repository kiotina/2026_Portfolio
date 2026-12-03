import { useEffect, useState } from 'react'
import { fs, findFile, findFolder } from '../lib/fs.js'

function useClock() {
  const [now, setNow] = useState(new Date())
  useEffect(() => {
    const t = setInterval(() => setNow(new Date()), 30000)
    return () => clearInterval(t)
  }, [])
  return now
}

export default function Taskbar({ windows, onToggle, onQuickView, onLogout }) {
  const now = useClock()
  const time = now.toLocaleTimeString('ko-KR', { hour: '2-digit', minute: '2-digit' })
  const date = now.toLocaleDateString('ko-KR')

  return (
    <footer className="taskbar">
      <button type="button" className="taskbar-start" onClick={onLogout}>로그아웃</button>
      <div className="taskbar-windows">
        {windows.map((w) => (
          <button key={w.key} type="button" className={w.min ? '' : 'is-active'} onClick={() => onToggle(w.key)}>
            {w.fileId ? findFile(w.folderId, w.fileId).name : findFolder(w.folderId).name}
          </button>
        ))}
      </div>
      <button type="button" className="taskbar-quick" onClick={onQuickView}>빠르게 보기</button>
      <div className="taskbar-clock">
        <span>{fs.owner}</span>
        <span>{date} {time}</span>
      </div>
    </footer>
  )
}
