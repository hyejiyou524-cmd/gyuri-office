# Gyuri Office · 귤이 비서실

아이폰 사파리에서 앱처럼 쓰는 작은 오피스 대시보드입니다. 빌드 도구 없이 정적 파일만으로 동작하고, GitHub Pages에서 바로 열립니다.

## 구성

- `index.html` — 화면 구조 (오피스 · 회의실 · 작업실 · 현황 · 메모)
- `styles.css` — 화이트 카드 UI, 아이폰 세이프에어리어 대응
- `app.js` — 탭 전환, 파트 핀, 모션 토글, 내 메모(`localStorage`)
- `manifest.webmanifest`, `assets/icon-*.png` — 홈 화면에 추가할 때 쓰는 앱 정보와 아이콘
- `assets/office-3d.jpg` — 아이소메트릭 3D 오피스 일러스트 (라벨은 HTML 핀으로 얹음)

## 아이폰에서 앱처럼 쓰기

1. Safari로 이 페이지를 엽니다.
2. 공유 → **홈 화면에 추가**.
3. 홈 화면 아이콘으로 열면 주소창 없이 전체 화면으로 뜹니다.

## 저장되는 것

- 내 메모는 그 브라우저의 `localStorage`에만 남습니다 (`gyuri-office:memos:v1`).
- 모션 설정도 기기에만 저장됩니다 (`gyuri-office:motion:v1`).
- 서버로 보내는 데이터는 없습니다.
