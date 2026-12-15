# mobile-mockup

만들고 싶은 앱을 말로 설명하면 **휴대폰에서 직접 눌러 볼 수 있는 시안**을 HTML 파일 하나로 만들어 주는 Codex 스킬입니다.

**[설치 없이 체험하기 ↗](https://ps-neko.github.io/mobile-mockup/#studio)**　·　[설치 방법](#설치)　·　[예시 3종 다운로드](#예시)

[![공예 수업 예약 시안. 판화 수업을 고르고, 날짜와 인원을 정하고, 예약 내역을 확인하면 입장권이 나옵니다.](./docs/images/studio-flow.png)](https://ps-neko.github.io/mobile-mockup/#studio)

판화 수업에서 **일정 선택하기**를 누르고 인원을 2명에서 3명으로 늘려 보세요. 총액이 84,000원에서 **126,000원**으로 바뀌고, 입장권에도 3명과 총액이 표시됩니다.

## 설치

**1.** Codex 대화창에 아래 명령을 붙여 넣으세요.

```text
$skill-installer Install the mobile-mockup skill from https://github.com/Ps-Neko/mobile-mockup/tree/main/skills/mobile-mockup
```

**2.** 설치 후 **어떤 앱을 만들지**, **무엇을 누르면 어떻게 바뀔지** 적어 보세요.

```text
$mobile-mockup 공예 수업 예약 시안을 만들어 줘.
인원을 바꾸면 총액을 다시 계산하고, 입장권에 인원과 총액을 표시해 줘.
```

완성된 HTML을 브라우저에서 열면 됩니다. PC에서는 여러 화면을 비교하고 글자 크기와 색상을 바꿀 수 있습니다.

[![자재 입고 시안에서 네이비를 딥그린으로 바꾸고, 글자를 키운 다음 전체 화면을 비교하는 과정](./docs/images/controls.gif)](https://ps-neko.github.io/mobile-mockup/#inventory)

<details>
<summary>Codex CLI로 플러그인 전체 설치하기</summary>

위의 스킬 설치 명령 대신 아래 명령을 사용하세요.

```sh
git clone https://github.com/Ps-Neko/mobile-mockup.git
cd mobile-mockup
codex plugin marketplace add .
codex plugin add mobile-mockup@ps-neko-mobile
```

이 저장소에서 제공하는 로컬 마켓플레이스입니다. 저장소 경로를 옮기면 새 위치에서 다시 등록하세요.

</details>

## 예시

| 바로 체험하기 | 화면 수 | 원본 | HTML 파일 |
| --- | ---: | --- | --- |
| [회의실 예약 기본형](https://ps-neko.github.io/mobile-mockup/#starter) | 3 | [시작 템플릿](./skills/mobile-mockup/templates/starter/) | [다운로드](https://github.com/Ps-Neko/mobile-mockup/raw/refs/heads/main/docs/Meeting-Room.html) |
| [공예 수업 예약](https://ps-neko.github.io/mobile-mockup/#studio) | 4 | [예약과 금액 계산](./examples/studio/) | [다운로드](https://github.com/Ps-Neko/mobile-mockup/raw/refs/heads/main/docs/Studio-Booking.html) |
| [자재 입고 및 검토](https://ps-neko.github.io/mobile-mockup/#inventory) | 8 | [역할별 검토](./examples/inventory/) | [다운로드](https://github.com/Ps-Neko/mobile-mockup/raw/refs/heads/main/skills/mobile-mockup/Mobile-Review.html) |

가상 데이터로 체험합니다. 실제 예약·결제·입고는 처리되지 않으며 새로고침하면 초기화됩니다.

<details>
<summary>담당자와 관리자가 같은 건을 처리하는 과정 보기</summary>

[![오늘의 입고 목록, 11개 입력, 관리자 수량 차이 확인, 12개로 수정 후 승인한 결과](./docs/images/inventory-flow.png)](https://ps-neko.github.io/mobile-mockup/#inventory)

[자재 입고 시안](https://ps-neko.github.io/mobile-mockup/#inventory)에서 **고정 클램프**를 11개로 등록하고 관리자로 전환하세요. 재확인을 요청한 뒤 담당자로 돌아가 12개로 수정하면 관리자가 승인할 수 있습니다.

</details>

<details>
<summary>요청서와 제작 파일 찾기</summary>

| 하려는 일 | 시작할 곳 |
| --- | --- |
| 만들 앱을 설명하거나 수정 범위 정하기 | [신규 요청서](./skills/mobile-mockup/references/brief.md) · [수정 요청서](./skills/mobile-mockup/references/feedback.md) |
| 화면 순서·설명·조정 항목 바꾸기 | [project.json](./skills/mobile-mockup/templates/starter/project.json) |
| 선택·변경·완료 동작이나 디자인 바꾸기 | [app.js](./skills/mobile-mockup/templates/starter/app.js) · [app.css](./skills/mobile-mockup/templates/starter/app.css) |
| 모든 앱의 화면 목록·전체 보기·휴대폰 틀 수정 | [공통 코드](./skills/mobile-mockup/foundation/) |
| 직접 HTML 만들기 | [제작 방법](./skills/mobile-mockup/references/build.md) · [제작 도구](./skills/mobile-mockup/scripts/) |
| 예시 수정 후 동작 확인 | [기여 안내](./CONTRIBUTING.md) · [자동 테스트](./tests/) |

[스킬 지침](./skills/mobile-mockup/SKILL.md) · [제작·검토 기준](./skills/mobile-mockup/Mobile-Review-Guide.md) · [의견 남기기](https://github.com/Ps-Neko/mobile-mockup/issues/new/choose)

</details>

[Ps-Neko](https://github.com/Ps-Neko)가 검토 방식을 기획하고 ChatGPT와 함께 만든 개인 프로젝트입니다. [K스타일](https://github.com/vmc-inner-circle/k-style-ui-ux)은 선택 사항입니다.
