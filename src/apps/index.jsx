// 파일의 "app" 값에 따라 어떤 프로그램으로 열지 정하는 곳.
// 새 앱(예: 피아노)을 추가할 때는 여기 한 줄 + apps/ 에 파일 하나를 만들면 된다.
import ReportViewer from './ReportViewer.jsx'
import DocViewer from './DocViewer.jsx'
import RecordViewer from './RecordViewer.jsx'
import LogViewer from './LogViewer.jsx'

const apps = {
  report: ReportViewer,
  doc: DocViewer,
  record: RecordViewer,
  log: LogViewer,
}

export function openWith(file) {
  const App = apps[file.app]
  return App ? <App file={file} /> : <p className="empty">이 파일을 열 수 있는 프로그램이 없습니다.</p>
}
