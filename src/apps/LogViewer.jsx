// 수사일지.log: 기록을 연도별로 묶어 시간 순서대로 보여준다.
export function groupByYear(entries) {
  const groups = {}
  for (const e of entries) {
    const year = e.date.slice(0, 4)
    ;(groups[year] ||= []).push(e)
  }
  return Object.entries(groups).sort(([a], [b]) => a.localeCompare(b))
}

export default function LogViewer({ file }) {
  return (
    <div className="log">
      {groupByYear(file.entries).map(([year, items]) => (
        <section key={year}>
          <h3 className="log-year">── {year} ──────────────</h3>
          {items.map((e) => (
            <p key={e.date + e.title} className="log-line">
              <span className="log-date">[{e.date}]</span> {e.title}
              {e.desc && <span className="log-desc">{e.desc}</span>}
            </p>
          ))}
        </section>
      ))}
    </div>
  )
}
