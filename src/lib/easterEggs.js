// 로그인 이스터에그: 이 비밀번호를 입력하면 로그인 대신 해당 화면을 띄운다.
// 새로 추가하려면 '비밀번호': '화면 이름' 한 줄을 넣고, LoginScreen.jsx에 그 화면을 만든다.
export const EASTER_EGGS = {
  admin1234: 'bsod',
}

// 한/영 키가 '한'인 채로 치면 admin1234가 'ㅁ으ㅑㅜ1234'처럼 들어간다.
// 그래도 알아듣도록, 한글을 원래 누른 영문 자판으로 되돌려서 비교한다.
const CHO = 'r R s e E f a q Q t T d w W c z x v g'.split(' ')
const JUNG = 'k o i O j p u P h hk ho hl y n nj np nl b m ml l'.split(' ')
const JONG = ['', ...'r R rt s sw sg e f fr fa fq ft fx fv fg a q qt t T d w c z x v g'.split(' ')]
const JAMO = 'r R rt s sw sg e E f fr fa fq ft fx fv fg a q Q qt t T d w W c z x v g k o i O j p u P h hk ho hl y n nj np nl b m ml l'.split(' ')

export function toKeys(text) {
  let out = ''
  for (const ch of text) {
    const c = ch.charCodeAt(0)
    if (c >= 0xac00 && c <= 0xd7a3) {
      const i = c - 0xac00
      out += CHO[Math.floor(i / 588)] + JUNG[Math.floor((i % 588) / 28)] + JONG[i % 28]
    } else if (c >= 0x3131 && c <= 0x3163) {
      out += JAMO[c - 0x3131]
    } else {
      out += ch
    }
  }
  return out.trim().toLowerCase()
}

export const hasHangul = (text) => /[ㄱ-ㅣ가-힣]/.test(text)
