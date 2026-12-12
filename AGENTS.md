# 작업 안내 (사람과 AI 공용)

이 저장소는 옛 주소 coffee.shiroleestudio.com 의 **넘김 페이지**만 둔다. 커피 앱은 허브 저장소
(shiroleestudio/shiroleestudio.github.io)의 `apps/coffee/` 로 옮겨 갔다(2026-12-11). 앱을 고치려면 그쪽에서 한다.
설명은 `README.md`.

- `redirect/index.html` 과 `redirect/404.html` 은 같은 파일이다. 하나를 고치면 다른 하나에 복사한다.
- 데이터 형식(`#mcr-import=` + base64url(JSON `{v:1, items}`))을 바꾸면 허브의 `apps/coffee/src/lib/migrate.ts` 도 함께 바꾼다.
- 저장소 이름을 `coffee` 로 되돌리지 않는다(README '이름').

## 공통 규칙 (이시로스튜디오 모든 저장소)

- **5~10년 운영 원칙.** 단순·표준·문서화·저의존성을 고른다. 사람이 혼자, 또는 다른 AI 도구로도 읽고 고칠 수 있어야 한다.
- **실명 금지.** 코드·커밋·문서·문구 어디에도 개인 실명·소속·직업을 넣지 않는다. 표시명은 '아기토끼 시로' 또는 '이시로스튜디오'. 커밋 작성자는 `시로 <231594769+dooholee96-code@users.noreply.github.com>`.
- **변경 전 확인.** 코드 변경·PR 은 소유자에게 먼저 확인하고, 변경은 PR 로 한다. `main` 머지는 소유자가 "머지해줘"라고 할 때만 한다.
- 계정·도메인·정기 점검은 허브 저장소의 `STUDIO.md`.
