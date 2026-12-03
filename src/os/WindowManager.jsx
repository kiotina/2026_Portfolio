import { useRef, useState } from 'react'

// 창 하나. 제목줄을 잡고 끌 수 있고, 누르면 맨 앞으로 온다.
export function Window({ title, x, y, width, height, z, hidden, onFocus, onClose, onMinimize, children }) {
  const [pos, setPos] = useState({ x, y })
  const drag = useRef(null)

  const onPointerDown = (e) => {
    if (e.target.closest('button')) return
    onFocus()
    drag.current = { dx: e.clientX - pos.x, dy: e.clientY - pos.y }
    e.currentTarget.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e) => {
    if (!drag.current) return
    setPos({ x: Math.max(0, e.clientX - drag.current.dx), y: Math.max(0, e.clientY - drag.current.dy) })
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
        <span className="window-title">{title}</span>
        <span className="window-buttons">
          <button type="button" aria-label="최소화" onClick={onMinimize}>─</button>
          <button type="button" aria-label="닫기" onClick={onClose}>×</button>
        </span>
      </header>
      <div className="window-body">{children}</div>
    </section>
  )
}
