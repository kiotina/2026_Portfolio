// 폴더·파일 목록(filesystem.json)과 글(.md)을 읽어오는 곳.
// 영어 버전을 만들 때는 content/en/ 을 같은 구조로 추가하고 LANG만 바꾸면 된다.
import { marked } from 'marked'
import fsKo from '../../content/ko/filesystem.json'

const LANG = 'ko'
const filesystems = { ko: fsKo }

// content/<lang>/ 아래의 .md 파일을 빌드할 때 전부 문자열로 가져온다.
const markdown = import.meta.glob('../../content/**/*.md', { query: '?raw', import: 'default', eager: true })

export const fs = filesystems[LANG]

export function findFolder(folderId) {
  return fs.folders.find((f) => f.id === folderId)
}

export function findFile(folderId, fileId) {
  return findFolder(folderId)?.files.find((f) => f.id === fileId)
}

export function renderMarkdown(src) {
  const text = markdown[`../../content/${LANG}/${src}`]
  return text ? marked.parse(text) : '<p>파일을 찾을 수 없습니다.</p>'
}
