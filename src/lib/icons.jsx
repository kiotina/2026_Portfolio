// 아이콘은 이미지 파일 대신 SVG 코드로 둔다 (리소스 최소화).
// 선 대신 면으로 칠하고, 종이 파일만 연회색 얇은 선을 쓴다.

const W = '#ffffff'
const round = { strokeLinecap: 'round', strokeLinejoin: 'round', fill: 'none' }

// 폴더 배지: filesystem.json의 폴더 id에 맞춰 붙는다. 없는 id면 배지 없이 폴더만.
const BADGES = {
  profile: (
    <>
      <circle cx="43" cy="34" r="9" fill="#5b8fd9" />
      <circle cx="43" cy="31.2" r="2.6" fill={W} />
      <path d="M38.8 39c.9-2.6 2.3-3.8 4.2-3.8s3.3 1.2 4.2 3.8" stroke={W} strokeWidth="1.8" {...round} />
    </>
  ),
  projects: (
    <>
      <circle cx="43" cy="34" r="9" fill="#d9665b" />
      <circle cx="42" cy="33" r="3.2" stroke={W} strokeWidth="1.8" fill="none" />
      <path d="M44.4 35.4l2.4 2.4" stroke={W} strokeWidth="1.8" {...round} />
    </>
  ),
  timeline: (
    <>
      <circle cx="43" cy="34" r="9" fill="#4d5674" />
      <circle cx="43" cy="34" r="4.8" stroke={W} strokeWidth="1.6" fill="none" />
      <path d="M43 31.3v2.9l1.9 1.2" stroke={W} strokeWidth="1.6" {...round} />
    </>
  ),
  awards: (
    <>
      <circle cx="43" cy="34" r="9" fill="#e59a52" />
      <path d="M40.4 27.8l2.6 3.8 2.6-3.8" stroke={W} strokeWidth="1.6" {...round} />
      <circle cx="43" cy="35.4" r="3.2" fill={W} />
    </>
  ),
  acts: (
    <>
      <circle cx="43" cy="34" r="9" fill="#4fa97a" />
      <path d="M40.2 39V28.6" stroke={W} strokeWidth="1.8" {...round} />
      <path d="M40.2 29h5.6c.5 0 .7.5.4.9l-1.2 1.4 1.2 1.4c.3.4.1.9-.4.9h-5.6Z" fill={W} />
    </>
  ),
  links: (
    <>
      <circle cx="43" cy="34" r="9" fill="#8a7bd3" />
      <path d="M41 36l4-4M42.6 30.6l1-1a2.6 2.6 0 0 1 3.7 3.7l-1 1M43.4 37.4l-1 1a2.6 2.6 0 0 1-3.7-3.7l1-1" stroke={W} strokeWidth="1.6" {...round} />
    </>
  ),
}

export function FolderIcon({ size = 48, badge }) {
  return (
    <svg width={size} height={size * 0.82} viewBox="0 0 56 46" aria-hidden="true">
      <path d="M2 8a4 4 0 0 1 4-4h14l5 5h25a4 4 0 0 1 4 4v27a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4Z" fill="#e2c46f" />
      <path d="M2 15h52v25a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4Z" fill="#f3dc94" />
      {BADGES[badge]}
    </svg>
  )
}

// 파일 종류 정하기: app과 확장자를 보고 고른다.
export function fileKind(file) {
  const ext = file.name.split('.').pop().toLowerCase()
  if (file.app === 'link') return 'url'
  if (file.app === 'log') return 'log'
  if (file.app === 'doc') return 'profile'
  if (ext === 'pdf' || ext === 'txt') return ext
  return 'case'
}

const paper = (
  <>
    <path d="M7 2h19l11 11v31a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Z" fill={W} stroke="#7a8296" strokeWidth="1.4" />
    <path d="M26 2v9a2 2 0 0 0 2 2h9" fill="none" stroke="#7a8296" strokeWidth="1.4" />
  </>
)

const FILES = {
  case: {
    box: '0 0 42 48',
    body: (
      <>
        {paper}
        <path d="M11 18h12M11 22h18" stroke="#d3d7e0" strokeWidth="2" strokeLinecap="round" />
        <g transform="rotate(-8 21 34)">
          <rect x="11" y="29" width="20" height="10" rx="2" fill="none" stroke="#d9665b" strokeWidth="1.6" />
          <text x="21" y="36.4" fontSize="6" fontWeight="700" textAnchor="middle" fill="#d9665b" fontFamily="sans-serif">CASE</text>
        </g>
      </>
    ),
  },
  pdf: {
    box: '0 0 42 48',
    body: (
      <>
        {paper}
        <rect x="2" y="26" width="24" height="11" rx="3" fill="#d9665b" />
        <text x="14" y="34.2" fontSize="7.5" fontWeight="700" textAnchor="middle" fill={W} fontFamily="sans-serif">PDF</text>
      </>
    ),
  },
  txt: {
    box: '0 0 42 48',
    body: (
      <>
        {paper}
        <path d="M11 20h20M11 25h20M11 30h20M11 35h12" stroke="#c3c8d4" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
  },
  log: {
    box: '0 0 48 48',
    body: (
      <>
        <rect x="4" y="8" width="40" height="32" rx="5" fill="#2f3650" />
        <rect x="4" y="8" width="40" height="7" rx="3" fill="#4d5674" />
        <path d="M11 22l4 3-4 3" stroke="#f3dc94" strokeWidth="1.8" {...round} />
        <path d="M18 28h8M11 34h20" stroke="#a9b2cc" strokeWidth="1.8" strokeLinecap="round" />
      </>
    ),
  },
  url: {
    box: '0 0 48 48',
    body: (
      <>
        <circle cx="23" cy="23" r="16" fill="#5b8fd9" />
        <ellipse cx="23" cy="23" rx="6.5" ry="16" fill="none" stroke="#d6e4fa" strokeWidth="1.4" />
        <path d="M7 23h32M9.5 15h27M9.5 31h27" stroke="#d6e4fa" strokeWidth="1.4" />
        <rect x="28" y="29" width="15" height="15" rx="3.5" fill={W} />
        <path d="M32 40l7-7M34.5 33H39v4.5" stroke="#4d5674" strokeWidth="1.6" {...round} />
      </>
    ),
  },
  profile: {
    box: '0 0 48 48',
    body: (
      <>
        <rect x="5" y="9" width="38" height="30" rx="4" fill={W} stroke="#7a8296" strokeWidth="1.4" />
        <circle cx="17" cy="21" r="4.5" fill="#c9d6ef" />
        <path d="M10 33.5c1-3.5 3.6-5.5 7-5.5s6 2 7 5.5Z" fill="#c9d6ef" />
        <path d="M28 19h10M28 24h10M28 29h6" stroke="#c3c8d4" strokeWidth="2" strokeLinecap="round" />
      </>
    ),
  },
}

export function FileIcon({ size = 16, kind = 'case' }) {
  const f = FILES[kind] || FILES.case
  return (
    <svg width={size} height={size} viewBox={f.box} aria-hidden="true">
      {f.body}
    </svg>
  )
}

export function ShieldIcon({ size = 44 }) {
  return (
    <svg width={size} height={size * 1.14} viewBox="0 0 44 50" aria-hidden="true">
      <path d="M22 2 40 9v15c0 12-8 20-18 24C12 44 4 36 4 24V9Z" fill="none" stroke="currentColor" strokeWidth="3" />
      <path d="m15 25 5 5 10-11" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
