# CASE FILE · 최수민 포트폴리오

수사 단말기 컨셉의 개인 포트폴리오 사이트입니다.

## 실행

```bash
npm install
npm run dev      # 개발 서버 (http://localhost:5173)
npm run build    # 배포용 빌드 → dist/
```

## 내용 고치기

코드를 건드리지 않고 `content/ko/` 만 고치면 됩니다.

- `filesystem.json` : 바탕화면 폴더, 폴더 안 파일 목록, 바탕화면 색(`wallpaper`)
- `profile.md` : 프로필 문서
- `cases/*.md` : 사건 보고서 본문 (머리말은 filesystem.json의 `report`)

파일의 `app` 값이 어떤 프로그램으로 열릴지 정합니다.

- 폴더에 `"open": "<파일 id>"`가 있으면 탐색기 없이 그 파일이 바로 열립니다 (프로필, 타임라인).
- 파일에 `"rank"`를 넣으면 작은 숫자가 목록 위로 올라갑니다 (프로젝트 순서).
- 사건 파일 이름은 `CASE-YYMMDD_이름.case`, 날짜는 사건 종결일입니다.

| app | 열리는 창 |
| --- | --- |
| `report` | 사건 보고서 (`src` 마크다운 + `report` 머리말) |
| `doc` | 일반 문서 (`src` 마크다운) |
| `record` | 짧은 기록 (`title`, `date`, `desc`) |
| `log` | 로그 보기 (`entries`를 연도별로) |
| `link` | 새 탭으로 `url` 열기 |

## 주소

| 주소 | 화면 |
| --- | --- |
| `/#/` | 로그인 → 바탕화면 |
| `/#/projects/case-261203` | 자동 로그인 후 그 파일이 열린 바탕화면 |
| `/#/quick` | 빠르게 보기 (폰에서는 항상 이 화면) |

## 구조

```
src/
├─ App.jsx           PC / 폰 / 빠르게 보기 분기
├─ os/               로그인, 바탕화면, 작업 표시줄, 창
├─ apps/             창 안에서 도는 프로그램 (index.jsx에 등록)
├─ views/            빠르게 보기
├─ lib/              파일 목록 읽기, 주소 처리, 아이콘
└─ styles/
content/ko/          글 (영어 버전은 content/en/ 을 같은 구조로 추가)
```

새 앱 추가: `src/apps/`에 컴포넌트를 만들고 `src/apps/index.jsx`에 등록한 뒤, `filesystem.json`의 파일에 `"app": "<이름>"`을 적습니다.
