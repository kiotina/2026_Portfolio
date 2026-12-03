// 화면 배율과 '모니터' 크기.
// LOGIN_SCALE: 로그인 화면 배율, DESKTOP_SCALE: 바탕화면(아이콘·창·작업 표시줄) 배율.
// 화면이 아주 크면 사이트를 모니터 크기(MAX_W × MAX_H)로 제한하고 바깥에 벽과 받침을 보여준다.
// 크기를 바꾸면 os.css의 .stage.is-framed 부분 숫자도 같이 바꿀 것.
export const LOGIN_SCALE = 0.8
export const DESKTOP_SCALE = 0.9
export const MAX_W = 1280
export const MAX_H = 800
export const STAND = 56 // 모니터 받침 높이
const BEZEL_X = 26 // 테두리 좌우 합 (13 + 13)
const BEZEL_Y = 42 // 테두리 위아래 합 (13 + 29)

export const isFramed = () => window.innerWidth > MAX_W || window.innerHeight > MAX_H + STAND

// 바탕화면 크기 (바탕화면 안쪽 좌표 기준 = 화면 픽셀 ÷ 배율)
export function desktopSize() {
  const framed = isFramed()
  const w = framed ? Math.min(window.innerWidth, MAX_W) - BEZEL_X : window.innerWidth
  const h = framed ? Math.min(window.innerHeight - STAND, MAX_H) - BEZEL_Y : window.innerHeight
  return { w: w / DESKTOP_SCALE, h: h / DESKTOP_SCALE }
}
