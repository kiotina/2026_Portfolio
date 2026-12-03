import { useEffect, useState } from 'react'
import { ShieldIcon } from '../lib/icons.jsx'
import { fs, findFile, findFolder } from '../lib/fs.js'

const AUTO_PASSWORD = 'evidence'

// 비밀번호는 아무거나 한 글자 이상 입력하면 통과.
// 브라우저의 '비밀번호 저장' 창이 뜨지 않도록 type="password" 대신 글자만 가리는 일반 입력칸을 쓴다.
// 파일 링크로 들어오면(target에 폴더가 있으면) 비밀번호가 저절로 입력되고 자동 로그인된다.
export default function LoginScreen({ target, onLogin }) {
  const auto = Boolean(target?.folderId)
  const [password, setPassword] = useState('')
  const [error, setError] = useState(false)

  useEffect(() => {
    if (!auto) return
    let i = 0
    const timer = setInterval(() => {
      i += 1
      setPassword(AUTO_PASSWORD.slice(0, i))
      if (i >= AUTO_PASSWORD.length) {
        clearInterval(timer)
        setTimeout(onLogin, 500)
      }
    }, 90)
    return () => clearInterval(timer)
  }, [auto, onLogin])

  const submit = (e) => {
    e.preventDefault()
    if (password.length === 0) return setError(true)
    onLogin()
  }

  const request = target?.fileId ? findFile(target.folderId, target.fileId)?.name : findFolder(target?.folderId)?.name

  return (
    <div className="login">
      <div className="login-avatar"><ShieldIcon /></div>
      <h1 className="login-name">{fs.owner}</h1>
      <p className="login-sub">DIGITAL FORENSICS WORKSTATION</p>
      {auto && request && <p className="login-request">'{request}' 열람 요청 확인 중…</p>}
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
        <button type="submit">로그인</button>
      </form>
      <p className={`login-hint ${error ? 'is-error' : ''}`} role="status">
        {error ? '비밀번호를 입력하세요' : '힌트: 아무거나'}
      </p>
      <p className="login-notice">본 단말기는 인가된 사용자만 사용할 수 있습니다.<br />모든 접속 기록은 저장됩니다.</p>
    </div>
  )
}
