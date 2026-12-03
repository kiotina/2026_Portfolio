// 아이콘은 이미지 파일 대신 SVG 코드로 둔다 (리소스 최소화).
export function FolderIcon({ size = 48 }) {
  return (
    <svg width={size} height={size * 0.82} viewBox="0 0 56 46" aria-hidden="true">
      <path d="M2 8a4 4 0 0 1 4-4h14l5 5h25a4 4 0 0 1 4 4v27a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4Z" fill="#e2c46f" />
      <path d="M2 15h52v25a4 4 0 0 1-4 4H6a4 4 0 0 1-4-4Z" fill="#f3dc94" />
    </svg>
  )
}

export function FileIcon({ size = 16 }) {
  return (
    <svg width={size} height={size * 1.12} viewBox="0 0 16 18" aria-hidden="true">
      <path d="M2 1h8l4 4v12H2Z" fill="#fff" stroke="#7a8296" />
      <path d="M10 1v4h4" fill="none" stroke="#7a8296" />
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
