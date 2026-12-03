import { useState } from 'react'
import { FileIcon, fileKind } from '../lib/icons.jsx'

// rank가 있으면 작은 숫자가 위로 (프로젝트 순서 정하기용)
const byRank = (a, b) => (a.rank ?? 999) - (b.rank ?? 999)

export default function Explorer({ folder, onOpen }) {
  const [selected, setSelected] = useState(null)
  const files = [...folder.files].sort(byRank)

  return (
    <div className="explorer">
      <div className="explorer-path">
        <span aria-hidden="true" className="explorer-arrows">‹ › ↑</span>
        <span className="explorer-address">내 PC › 바탕 화면 › {folder.name}</span>
      </div>
      <table className="explorer-table">
        <thead>
          <tr><th>이름</th><th>수정한 날짜</th><th>유형</th><th className="num">크기</th></tr>
        </thead>
        <tbody>
          {files.map((f) => (
            <tr
              key={f.id}
              className={selected === f.id ? 'is-selected' : ''}
              tabIndex={0}
              onClick={() => setSelected(f.id)}
              onDoubleClick={() => onOpen(f.id)}
              onKeyDown={(e) => e.key === 'Enter' && onOpen(f.id)}
            >
              <td><FileIcon kind={fileKind(f)} /> {f.name}</td>
              <td>{f.date}</td>
              <td>{f.type}</td>
              <td className="num">{f.size}</td>
            </tr>
          ))}
        </tbody>
      </table>
      <p className="explorer-status">항목 {folder.files.length}개 · 두 번 클릭하면 열립니다</p>
    </div>
  )
}
