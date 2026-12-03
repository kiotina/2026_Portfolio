import { renderMarkdown } from '../lib/fs.js'

// 사건 보고서: 머리말(사건번호, 제목, 도장)은 filesystem.json에서, 본문은 .md에서 가져온다.
export default function ReportViewer({ file }) {
  const r = file.report
  return (
    <div className="paper-bg">
      <article className="paper">
        <header className="report-head">
          <div>
            <p className="report-no">{r.no} · {r.kind}</p>
            <h2>{r.title}</h2>
          </div>
          <span className="stamp">{r.stamp}</span>
        </header>
        <dl className="report-meta">
          {r.meta.map(([k, v]) => <div key={k}><dt>{k}</dt><dd>{v}</dd></div>)}
        </dl>
        <div className="md" dangerouslySetInnerHTML={{ __html: renderMarkdown(file.src) }} />
      </article>
    </div>
  )
}
