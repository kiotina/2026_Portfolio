import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

// 사이트 주소: https://kiotina.github.io/2026_Portfolio/
// 나중에 sumin.kr 같은 내 도메인을 연결하면 base를 '/'로 바꿀 것.
export default defineConfig({
  base: '/2026_Portfolio/',
  plugins: [react()],
})
