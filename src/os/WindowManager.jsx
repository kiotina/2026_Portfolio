import { useRef, useState } from 'react'
import { DESKTOP_SCALE } from '../lib/screen.js'

// 창 하나. 제목줄을 잡고 끌 수 있고, 누르면 맨 앞으로 온다.
export function Window({ title, icon, x, y, width, height, z, hidden, onFocus, onClose, onMinimize, children }) {
  const [pos, setPos] = useState({ x, y })
  const drag = useRef(null)

  const onPointerDown = (e) => {
    if (e.target.closest('button')) return
    onFocus()
    // 바탕화면이 DESKTOP_SCALE배로 줄어 있어서, 마우스가 움직인 거리를 배율로 나눠야 창이 마우스를 따라온다
    drag.current = { cx: e.clientX, cy: e.clientY, x: pos.x, y: pos.y }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e) => {
    if (!drag.current) return
    const d = drag.current
    setPos({ x: Math.max(0, d.x + (e.clientX - d.cx) / DESKTOP_SCALE), y: Math.max(0, d.y + (e.clientY - d.cy) / DESKTOP_SCALE) })
  }
  const onPointerUp = () => { drag.current = null }

  return (
    <section
      className="window"
      style={{ left: pos.x, top: pos.y, width, height, zIndex: z, display: hidden ? 'none' : 'flex' }}
      onMouseDown={onFocus}
      aria-label={title}
    >
      <header className="window-bar" onPointerDown={onPointerDown} onPointerMove={onPointerMove} onPointerUp={onPointerUp}>
        <span className="window-title">{icon}<span>{title}</span></span>
        <span className="window-buttons">
          <button type="button" aria-label="최소화" onClick={onMinimize}>─</button>
          <button type="button" aria-label="닫기" onClick={onClose}>×</button>
        </span>
      </header>
      <div className="window-body">{children}</div>
    </section>
  )
}
