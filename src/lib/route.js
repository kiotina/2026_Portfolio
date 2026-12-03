// 주소 규칙
//   #/                       바탕화면
//   #/projects               프로젝트 폴더가 열린 바탕화면
//   #/projects/case-001      그 파일까지 열린 바탕화면
//   #/quick                  빠르게 보기
export function readRoute() {
  const [folderId, fileId] = window.location.hash.replace(/^#\/?/, '').split('/')
  if (folderId === 'quick') return { quick: true }
  return { folderId: folderId || null, fileId: fileId || null }
}

export function setRoute(folderId, fileId) {
  const path = [folderId, fileId].filter(Boolean).join('/')
  window.history.replaceState(null, '', path ? `#/${path}` : '#/')
}
