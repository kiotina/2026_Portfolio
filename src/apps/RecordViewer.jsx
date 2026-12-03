// 타임라인·수상·대외활동처럼 짧은 기록 하나를 보여주는 창
export default function RecordViewer({ file }) {
  return (
    <div className="paper-bg">
      <article className="paper record">
        <p className="report-no">{file.date}</p>
        <h2>{file.title}</h2>
        {file.desc && <p>{file.desc}</p>}
      </article>
    </div>
  )
}
