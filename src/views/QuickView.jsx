import { fs, renderMarkdown } from '../lib/fs.js'
import { groupByYear } from '../apps/LogViewer.jsx'

// 폰 화면이자 PC의 '빠르게 보기' 화면. 단말기 연출 없이 내용만 한 페이지에 보여준다.
export default function QuickView({ onOpenTerminal }) {
  const folder = (id) => fs.folders.find((f) => f.id === id)
  const profile = folder('profile').files[0]

  return (
    <main className="quick">
      <header className="quick-head">
        <p className="quick-label">CASE FILE</p>
        <h1>{fs.owner}</h1>
        {onOpenTerminal && <button type="button" onClick={onOpenTerminal}>단말기로 보기</button>}
      </header>

      <section className="md quick-card" dangerouslySetInnerHTML={{ __html: renderMarkdown(profile.src) }} />

      <section>
        <h2 className="quick-title">프로젝트</h2>
        {[...folder('projects').files].sort((a, b) => (a.rank ?? 999) - (b.rank ?? 999)).map((f) => (
          <details key={f.id} className="quick-card">
            <summary>
              <span className="report-no">{f.report.no} · {f.report.kind}</span>
              <strong>{f.report.title}</strong>
            </summary>
            <div className="md" dangerouslySetInnerHTML={{ __html: renderMarkdown(f.src) }} />
          </details>
        ))}
      </section>

      <section>
        <h2 className="quick-title">{folder('timeline').name}</h2>
        {groupByYear(folder('timeline').files[0].entries).map(([year, items]) => (
          <div key={year}>
            <h3 className="quick-year">{year}</h3>
            <ul className="quick-list">
              {items.map((e) => (
                <li key={e.date + e.title}><span className="quick-date">{e.date}</span><span>{e.title}{e.desc && <small>{e.desc}</small>}</span></li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      {['awards', 'acts'].map((id) => (
        <section key={id}>
          <h2 className="quick-title">{folder(id).name}</h2>
          <ul className="quick-list">
            {folder(id).files.map((f) => (
              <li key={f.id}><span className="quick-date">{f.date}</span><span>{f.title}{f.desc && <small>{f.desc}</small>}</span></li>
            ))}
          </ul>
        </section>
      ))}

      <footer className="quick-links">
        {folder('links').files.map((f) => <a key={f.id} href={f.url} target="_blank" rel="noopener">{f.name.replace('.url', '')}</a>)}
      </footer>
    </main>
  )
}
