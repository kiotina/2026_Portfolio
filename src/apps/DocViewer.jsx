import { renderMarkdown } from '../lib/fs.js'

export default function DocViewer({ file }) {
  return (
    <div className="paper-bg">
      <article className="paper md" dangerouslySetInnerHTML={{ __html: renderMarkdown(file.src) }} />
    </div>
  )
}
