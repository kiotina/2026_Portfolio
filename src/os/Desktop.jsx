import { useState } from 'react'
import { Window } from './WindowManager.jsx'
import Taskbar from './Taskbar.jsx'
import Explorer from '../apps/Explorer.jsx'
import { openWith } from '../apps/index.jsx'
import { FolderIcon, FileIcon, fileKind } from '../lib/icons.jsx'
import { fs, findFile, findFolder } from '../lib/fs.js'
import { setRoute } from '../lib/route.js'
import { desktopSize } from '../lib/screen.js'

let zCounter = 10

// 바탕화면 아이콘 위치: filesystem.json의 "pos": [열, 줄] (0부터). 없으면 세로로 차례대로.
const ICON_GRID = 100
function iconPosition(pos, i) {
  const [col, row] = pos || [0, i]
  return { left: 16 + col * ICON_GRID, top: 16 + row * ICON_GRID }
}

// 새 창은 지금 바탕화면 크기 기준 가운데에 뜬다. 여러 개면 24px씩 비켜서.
// 화면이 작으면 창 크기도 화면 안에 들어가게 줄인다. (44px = 작업 표시줄)
const TASKBAR = 44
function placeWindow(width, height, i) {
  const { w: W, h: full } = desktopSize()
  const H = full - TASKBAR
  const w = Math.min(width, W - 16)
  const h = Math.min(height, H - 16)
  return {
    width: w,
    height: h,
    x: Math.max(8, Math.round((W - w) / 2) + i * 24),
    y: Math.max(8, Math.round((H - h) / 2) + i * 24),
  }
}

// 창 목록: 폴더 창은 key가 'dir:<폴더>', 파일 창은 'file:<폴더>/<파일>'
function initialWindows({ folderId, fileId }) {
  const list = []
  const folder = findFolder(folderId)
  // 'open'이 있는 폴더(프로필, 타임라인)는 탐색기 없이 그 파일을 바로 연다
  if (folder?.open) fileId = fileId || folder.open
  else if (folder) list.push({ key: `dir:${folderId}`, folderId, z: ++zCounter })
  const file = findFile(folderId, fileId)
  if (file && file.app !== 'link') list.push({ key: `file:${folderId}/${fileId}`, folderId, fileId, z: ++zCounter })
  return list
}

export default function Desktop({ initial, onQuickView, onLogout }) {
  const [windows, setWindows] = useState(() => initialWindows(initial))
  const [selected, setSelected] = useState(null)

  const focus = (key) => setWindows((ws) => ws.map((w) => (w.key === key ? { ...w, z: ++zCounter, min: false } : w)))

  const open = (win) => {
    setWindows((ws) => (ws.some((w) => w.key === win.key)
      ? ws.map((w) => (w.key === win.key ? { ...w, z: ++zCounter, min: false } : w))
      : [...ws, { ...win, z: ++zCounter }]))
    setRoute(win.folderId, win.fileId)
  }

  const openFolder = (folderId) => {
    const folder = findFolder(folderId)
    if (folder.open) return openFile(folderId, folder.open)
    open({ key: `dir:${folderId}`, folderId })
  }

  const openFile = (folderId, fileId) => {
    const file = findFile(folderId, fileId)
    if (file.app === 'link') return window.open(file.url, '_blank', 'noopener')
    open({ key: `file:${folderId}/${fileId}`, folderId, fileId })
  }

  const close = (key) => {
    setWindows((ws) => ws.filter((w) => w.key !== key))
    setRoute(null)
  }

  const toggleMin = (key) => setWindows((ws) => ws.map((w) => (w.key === key ? { ...w, min: !w.min, z: ++zCounter } : w)))

  return (
    <div className="desktop" style={{ background: fs.wallpaper }}>
      <nav className="desktop-icons" aria-label="바탕화면">
        {fs.folders.map((f, i) => (
          <button
            key={f.id}
            type="button"
            className={`desktop-icon ${selected === f.id ? 'is-selected' : ''}`}
            style={iconPosition(f.pos, i)}
            onClick={() => setSelected(f.id)}
            onDoubleClick={() => openFolder(f.id)}
            onKeyDown={(e) => e.key === 'Enter' && openFolder(f.id)}
          >
            <FolderIcon badge={f.id} />
            <span>{f.name}</span>
          </button>
        ))}
      </nav>

      {windows.map((w, i) => {
        const folder = findFolder(w.folderId)
        const file = w.fileId ? findFile(w.folderId, w.fileId) : null
        const common = { z: w.z, hidden: w.min, onFocus: () => focus(w.key), onClose: () => close(w.key), onMinimize: () => toggleMin(w.key) }
        return file ? (
          <Window key={w.key} title={file.name} icon={<FileIcon kind={fileKind(file)} />} {...placeWindow(620, file.app === 'record' ? 280 : 540, i)} {...common}>
            {openWith(file)}
          </Window>
        ) : (
          <Window key={w.key} title={`${folder.name} — 파일 탐색기`} icon={<FolderIcon size={18} badge={folder.id} />} {...placeWindow(640, 420, i)} {...common}>
            <Explorer folder={folder} onOpen={(fileId) => openFile(folder.id, fileId)} />
          </Window>
        )
      })}

      <Taskbar windows={windows} onToggle={toggleMin} onQuickView={onQuickView} onLogout={onLogout} />
    </div>
  )
}
