# coffee (옛 주소 넘김 페이지)

**커피 레시피 앱은 2026-12-11 허브 저장소로 옮겨 갔습니다.**

- 새 주소: https://shiroleestudio.com/coffee/
- 소스: [shiroleestudio/shiroleestudio.github.io](https://github.com/shiroleestudio/shiroleestudio.github.io) 의 `apps/coffee/`
- 이 저장소의 옛 코드와 기록은 git 이력에 그대로 있습니다.

## 이 저장소가 하는 일

옛 주소 https://coffee.shiroleestudio.com 에 넘김 페이지(`redirect/`)만 올립니다(`.github/workflows/deploy.yml`).

브라우저 저장소는 주소마다 따로라서, 옛 주소에서 쓰던 레시피·기록·원두·설정은 새 주소에서 보이지 않습니다.
넘김 페이지는 그 브라우저에 저장된 `mcr:` 키를 전부 읽어 새 주소의 `#mcr-import=` 뒤에 실어 보냅니다.
`#` 뒤는 서버로 가지 않습니다. 새 앱의 `src/lib/migrate.ts` 가 받아 합칩니다(형식도 거기에 있습니다).

- 한 번 보낸 뒤에는 `mcr-moved` 표시를 남겨 다음부터 데이터 없이 넘깁니다(새 주소에서 지운 항목이 되살아나지 않게).
  다시 보내려면 `https://coffee.shiroleestudio.com/?again` 으로 엽니다. 옛 데이터는 지우지 않습니다.
- 데이터가 너무 커서 주소에 실을 수 없으면(1.5 MB 넘음) 백업 파일 받기 단추를 보여 줍니다. 새 주소의 설정 → 백업 → 불러오기로 넣습니다.
- `redirect/sw.js` 는 옛 앱의 서비스 워커를 끄고 캐시를 지웁니다.
- `404.html` 은 `index.html` 과 같은 파일입니다(옛 주소의 어떤 경로로 와도 넘김).

## 이름

이 저장소 이름은 `coffee` 가 아니어야 합니다(`coffee-redirect` 권장). GitHub Pages 는 조직 사이트의 `/<저장소이름>/` 경로를
같은 이름의 프로젝트 사이트로 넘기므로, 이름이 `coffee` 이면 shiroleestudio.com/coffee/ 가 이 넘김 페이지로 되돌아와 빙빙 돕니다.

## 언제 없애나

옛 주소로 들어오는 사람이 없어지면(옛 데이터를 다 옮겼다고 확인되면) 이 저장소를 보관(archive)합니다. 보관해도 Pages 는 남지만,
coffee.shiroleestudio.com DNS 레코드(허브 `STUDIO.md`)를 지우면 그때 끝납니다. 서두르지 않습니다 — 지우면 옛 데이터를 옮길 길이 사라집니다.
