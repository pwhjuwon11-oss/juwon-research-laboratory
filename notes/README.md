# 연구노트 추가 방법

1. `notes/` 폴더에 `YYYY-MM-DD-짧은-이름.md` 파일을 만듭니다.
2. 파일 맨 위에 아래 정보를 적습니다.

```
---
title: 노트 제목
date: 2026-12-10
project: 프로젝트 이름 (예: 스마트폰 분광기)
summary: 목록에 보일 한 줄 요약
---
```

3. 그 아래에 본문을 마크다운으로 씁니다. 이미지는 `notes/images/`에 넣고 `![설명](images/파일이름.jpg)`로 넣습니다.
4. `notes/index.json` 목록에 파일 이름을 추가합니다.

## 영어 버전

같은 이름에 `.en.md`를 붙인 파일(예: `2026-11-eco2grid-school.en.md`)을 만들면, 사이트에서 EN을 눌렀을 때 그 내용이 보입니다. `index.json`에는 한국어 파일 이름만 적으면 됩니다. 영어 파일이 없으면 한국어 내용이 그대로 보입니다.
- YouTube 링크만 한 줄로 적으면 영상 플레이어로 바뀝니다.

## 수상 내역

`notes/awards.json`에 한 줄씩 추가합니다. `note`에 노트 파일 이름(확장자 제외)을 적으면 그 노트 제목 옆에 🏆 배지가 붙고, 수상 목록에서 노트로 연결됩니다.

## 미디어 영상

`notes/media.json`에 한 줄씩 추가합니다. `start`에 초 단위 시작 시간을 적으면 그 지점부터 재생됩니다.

## 화면이 이상할 때

JS/CSS를 고치면 HTML 파일 4개(index, notes, awards, media)의 `?v=날짜` 값을 새 날짜로 바꿉니다. 그래야 방문자 브라우저가 예전 파일을 쓰지 않습니다.

## 책

`notes/books.json`에 책을 추가합니다. 출판 예정이면 `"upcoming": true`를 넣으면 "출판 예정" 표시가 붙습니다.

## 읽고 싶은 책 (reading.json)

`notes/reading.json`에 책을 추가합니다. `status`는 `want`(읽고 싶음), `reading`(읽는 중), `done`(다 읽음).

```json
{"title":"책 제목","title_en":"English title","author":"저자","status":"want","why":{"ko":"읽고 싶은 이유","en":"Why"},"link":"https://..."}
```

## 이력 (history.json)

`notes/history.json`에 시기(period)별로 항목을 추가합니다. `when`을 `null`로 두면 "시기 확인 중"으로 표시됩니다. `link`를 넣으면 "자세히 ↗" 링크가 붙습니다.
