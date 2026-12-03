import { useEffect, useRef, useState } from 'react'
import { fs, findFile, findFolder } from '../lib/fs.js'
import { EASTER_EGGS, toKeys, hasHangul } from '../lib/easterEggs.js'
import { LOGIN_SCALE } from '../lib/screen.js'

const AUTO_PASSWORD = 'evidence'
const WELCOME_MS = 1400 // 로그인 후 '환영합니다' 화면을 보여주는 시간

// 로그인 화면: 화면을 꽉 채운 모니터 + 베젤에 붙은 포스트잇.
// 비밀번호는 아무거나 한 글자 이상 입력하면 통과.
// 브라우저의 '비밀번호 저장' 창이 뜨지 않도록 type="password" 대신 글자만 가리는 일반 입력칸을 쓴다.
// 파일 링크로 들어오면(target에 폴더가 있으면) 비밀번호가 저절로 입력되고 자동 로그인된다.
export default function LoginScreen({ target, onLogin, onQuickView }) {
  const auto = Boolean(target?.folderId)
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)
  const [welcome, setWelcome] = useState(false)
  const [egg, setEgg] = useState(null)
  const [showOptions, setShowOptions] = useState(false)

  // 윈도우처럼 잠깐 '환영합니다'를 보여준 뒤 바탕화면으로
  const enter = () => {
    setWelcome(true)
    setTimeout(onLogin, WELCOME_MS)
  }

  useEffect(() => {
    if (!auto) return
    let i = 0
    const timer = setInterval(() => {
      i += 1
      setPassword(AUTO_PASSWORD.slice(0, i))
      if (i >= AUTO_PASSWORD.length) {
        clearInterval(timer)
        setTimeout(enter, 400)
      }
    }, 90)
    return () => clearInterval(timer)
  }, [auto]) // eslint-disable-line react-hooks/exhaustive-deps

  const submit = (e) => {
    e.preventDefault()
    if (password.length === 0) return setError(true)
    const found = EASTER_EGGS[toKeys(password)]
    if (found) return setEgg(found)
    enter()
  }

  const request = target?.fileId ? findFile(target.folderId, target.fileId)?.name : findFolder(target?.folderId)?.name

  return (
    <div className="monitor">
      {egg === 'bsod' && <BlueScreen onDone={() => { setEgg(null); setPassword('') }} />}
      <div className="login">
        {welcome ? (
          <div className="login-center" role="status">
            <span className="login-spinner" aria-hidden="true"><i /><i /><i /><i /><i /></span>
            <p className="login-welcome">환영합니다</p>
          </div>
        ) : (
        <div className="login-center">
          <div className="login-avatar" aria-hidden="true">
            <svg width="96" height="96" viewBox="0 0 92 92"><circle cx="46" cy="36" r="17" fill="#9aa4ad" /><path d="M14 92c3-22 16-33 32-33s29 11 32 33Z" fill="#9aa4ad" /></svg>
          </div>
          <h1 className="login-name">{fs.owner}</h1>
          {auto && request && <p className="login-request">'{request}' 여는 중…</p>}
          <form className="login-form" onSubmit={submit}>
            <label className="sr-only" htmlFor="pw">비밀번호</label>
            <input
              id="pw"
              type="text"
              className="login-password"
              autoComplete="off"
              spellCheck={false}
              placeholder="비밀번호"
              value={password}
              autoFocus={!auto}
              readOnly={auto}
              onChange={(e) => { setPassword(e.target.value); setError(false) }}
            />
            <button type="submit" aria-label="로그인">
              <svg width="16" height="16" viewBox="0 0 14 14" aria-hidden="true"><path d="M2 7h10M8 3l4 4-4 4" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round" /></svg>
            </button>
          </form>
          <p className={`login-hint ${error ? 'is-error' : ''}`} role="status">
            {error ? '비밀번호를 입력하세요' : hasHangul(password) ? '한글로 입력되고 있어요 (한/영 키 확인)' : ''}
          </p>
          <button type="button" className="login-options" aria-expanded={showOptions} onClick={() => setShowOptions((v) => !v)}>
            로그인 옵션
          </button>
          {showOptions && (
            <p className="login-options-text">
              아무 비밀번호나 입력하면 들어갈 수 있어요.<br />
              그런데 어떤 비밀번호는… 다른 일이 생길지도?
            </p>
          )}
        </div>
        )}

        <div className="login-user" aria-hidden="true"><span className="login-user-dot" />{fs.owner}</div>
        <div className="login-tray" aria-hidden="true">
          <span>한</span>
          <svg width="18" height="16" viewBox="0 0 18 16"><path d="M1.5 5.5a11 11 0 0 1 15 0M4 8.5a7.4 7.4 0 0 1 10 0M6.6 11.4a3.6 3.6 0 0 1 4.8 0" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" /><circle cx="9" cy="14" r="1.2" fill="currentColor" /></svg>
          <svg width="16" height="16" viewBox="0 0 16 16"><circle cx="8" cy="2.6" r="1.6" fill="currentColor" /><path d="M2 5.6l6 1.4 6-1.4M8 7v3.6M5.6 15 8 10.6 10.4 15" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" /></svg>
          <svg width="16" height="16" viewBox="0 0 16 16"><path d="M8 1.5v6M4.4 3.8a6 6 0 1 0 7.2 0" fill="none" stroke="currentColor" strokeWidth="1.6" strokeLinecap="round" /></svg>
        </div>
        <div className="login-glare" aria-hidden="true" />
      </div>

      <span className="monitor-led" aria-hidden="true" />

      {/* 포스트잇: 처음 위치는 os.css의 .note-* 에서 조정. 노랑·하늘·초록은 끌어서 옮길 수 있다. 초록(admin1234)은 둘 뒤에 숨어 있다 */}
      <Note className="note-green">admin<br />1234</Note>
      <Note className="note-blue">보고서<br />마저 쓰기!</Note>
      <Note className="note-yellow">비번:<br />아무거나 ㅎ</Note>
      <button type="button" className="note note-pink" onClick={onQuickView}>바쁘면<br />→ 빠르게 보기</button>
    </div>
  )
}

// 끌어서 옮길 수 있는 포스트잇. 잡으면 맨 앞으로 오고, 새로고침하면 원래 자리로 돌아간다.
let noteZ = 10
function Note({ className, children }) {
  const ref = useRef(null)
  const drag = useRef(null)
  const [pos, setPos] = useState(null)
  const [z, setZ] = useState(null)

  const onPointerDown = (e) => {
    const el = ref.current
    // 로그인 화면이 LOGIN_SCALE배로 줄어 있어서 마우스 이동 거리를 배율로 나눈다
    drag.current = { cx: e.clientX, cy: e.clientY, x: el.offsetLeft, y: el.offsetTop, w: el.offsetParent.clientWidth, h: el.offsetParent.clientHeight }
    setZ(++noteZ)
    el.setPointerCapture(e.pointerId)
  }
  const onPointerMove = (e) => {
    const d = drag.current
    if (!d) return
    const el = ref.current
    const x = Math.min(Math.max(d.x + (e.clientX - d.cx) / LOGIN_SCALE, -el.offsetWidth / 2), d.w - el.offsetWidth / 2)
    const y = Math.min(Math.max(d.y + (e.clientY - d.cy) / LOGIN_SCALE, -el.offsetHeight / 2), d.h - el.offsetHeight / 2)
    setPos({ left: x, top: y })
  }
  const onPointerUp = () => { drag.current = null }

  return (
    <div
      ref={ref}
      className={`note note-drag ${className}`}
      style={{ ...pos, ...(z && { zIndex: z }) }}
      aria-hidden="true"
      onPointerDown={onPointerDown}
      onPointerMove={onPointerMove}
      onPointerUp={onPointerUp}
      onPointerCancel={onPointerUp}
    >
      {children}
    </div>
  )
}

// 이스터에그: admin1234 → 블루스크린. 몇 초 뒤(또는 클릭하면) 로그인 화면으로 돌아온다.
function BlueScreen({ onDone }) {
  const [percent, setPercent] = useState(0)

  useEffect(() => {
    const timer = setInterval(() => {
      setPercent((p) => {
        if (p >= 100) { clearInterval(timer); setTimeout(onDone, 700); return 100 }
        return Math.min(100, p + Math.ceil(Math.random() * 9))
      })
    }, 260)
    return () => clearInterval(timer)
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  return (
    <div className="bsod" role="alert" onClick={onDone}>
      <p className="bsod-face">:(</p>
      <p className="bsod-text">PC에 문제가 발생하여 다시 시작해야 합니다. 일부 오류 정보를 수집하고 있으며, 그런 다음 자동으로 다시 시작합니다.</p>
      <p className="bsod-text">{percent}% 완료</p>
      <p className="bsod-small">이 문제 및 가능한 해결 방법에 대한 자세한 내용은 나중에 온라인에서 다음 오류를 검색하세요.<br />중지 코드: WEAK_ADMIN_PASSWORD_DETECTED</p>
      <p className="bsod-small bsod-joke">관리자 비번이 admin1234라니… 보안 전공자는 이런 거 못 참지 ㅎ</p>
    </div>
  )
}
