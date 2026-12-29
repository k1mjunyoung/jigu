# jigu

로켓 발사 일정을 한국 시간과 한국어로 보여 주는 서비스 (https://www.jigu.dev)

## 구조

- `client/`: Next.js 화면. Vercel에 배포한다
- `server/`: Spring Boot API. 개인 서버에 Docker Compose로 배포한다
- 외부 API(LL2)는 `server/`의 수집기만 호출한다. 화면은 `server/`의 API로만 데이터를 조회한다
- 실행과 배포 방법은 `README.md`, LL2 응답 형식은 `EXTERNAL_API.md`에 있다

## 설명 방식

- 왜 필요한지부터 설명한다 (왜, 무엇을, 어떻게 순서)
- 전체 흐름을 먼저 보여 주고 세부로 들어간다
- 가장 단순한 버전에서 시작해, 불편한 점을 짚으며 단계별로 개선한다
- 실무에서 쓰는 방법을 기준으로 한다

## 클라이언트(`client/`) 개발 규칙

- UI는 **shadcn/ui 컴포넌트를 최대한 활용**합니다. 코드를 보여줄 때도 같습니다.
- `<button>`, `<input>`, `<textarea>`, `<label>` 같은 기본 태그를 직접 꾸미지 않고 `src/components/ui/`의 컴포넌트를 씁니다.
- 필요한 컴포넌트가 없으면 `npx shadcn@latest add <이름>`으로 추가합니다. 기존 파일은 덮어쓰지 않습니다.
- `cn`은 `@/lib/utils`의 것을 씁니다. 추가한 파일이 다른 곳에서 가져오면 바꿉니다.
- 대응하는 컴포넌트가 없는 마크업(목록, 레이아웃 등)에는 기본 태그를 씁니다.
