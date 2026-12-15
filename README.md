# mobile-mockup

만들고 싶은 앱을 말로 설명하면 **휴대폰에서 직접 눌러 볼 수 있는 HTML 시안 한 파일**을 만드는 Codex 스킬입니다.

> 공예 수업 예약 앱을 만들어 줘. 수업과 시간을 고르고 인원을 바꾸면, 바뀐 금액이 마지막 입장권에도 나오게 해 줘.

[![공예 수업 예약 시안. 판화 수업을 고르고, 날짜와 인원을 정하고, 예약 내역을 확인하면 입장권이 나옵니다.](./docs/images/studio-flow.png)](https://ps-neko.github.io/mobile-mockup/#studio)

**[공예 수업 예약 체험하기 ↗](https://ps-neko.github.io/mobile-mockup/#studio)**　·　[자재 입고 체험하기](https://ps-neko.github.io/mobile-mockup/#inventory)　·　[설치 방법](#설치)

그림을 누르면 바로 시작합니다. **일정 선택하기**에서 인원을 2명에서 3명으로 늘려 보세요. 판화 수업의 총액이 84,000원에서 126,000원으로 바뀌고 마지막 입장권에도 3명이 표시됩니다.

## 회의 중에 바로 바꿔 볼 수 있습니다

“글자가 더 크면 어떨까요?” PC 오른쪽에서 **크게**를 누르면 바로 비교할 수 있습니다. 왼쪽에서 **전체 시안 보기**를 누르면 여러 화면을 한눈에 보고, 그중 하나를 골라 해당 단계부터 다시 조작할 수 있습니다.

[![자재 입고 시안에서 네이비를 딥그린으로 바꾸고, 글자를 키운 다음 전체 화면을 비교하는 과정](./docs/images/controls.gif)](https://ps-neko.github.io/mobile-mockup/#inventory)

휴대폰으로 열면 좌우 패널이 사라지고 앱이 화면을 채웁니다. 시안을 파일로 받아 브라우저에서 열면 서버 없이도 같은 흐름을 확인할 수 있습니다.

## 담당자와 관리자가 같은 건을 처리한다면

> 입고 예정은 12개인데 11개만 도착했어. 관리자가 재확인을 요청하고 담당자가 수량을 고치면 승인할 수 있게 해 줘.

[![오늘의 입고 목록, 11개 입력, 관리자 수량 차이 확인, 12개로 수정 후 승인한 결과](./docs/images/inventory-flow.png)](https://ps-neko.github.io/mobile-mockup/#inventory)

[자재 입고 시안 열기 ↗](https://ps-neko.github.io/mobile-mockup/#inventory)에서 **고정 클램프**를 골라 11개를 등록한 뒤 **관리자로 전환**해 보세요. 관리자는 1개 차이를 보고 재확인을 요청할 수 있습니다. 같은 창에서 담당자로 돌아가 12개로 수정하면 승인 결과까지 확인할 수 있습니다.

세 예시는 가상 데이터를 씁니다. 실제 예약·결제·입고 처리는 일어나지 않으며, 입력값은 새로고침하면 초기화됩니다.

## 설치

Codex에서 아래 한 줄을 입력하세요.

```text
$skill-installer Install the mobile-mockup skill from https://github.com/Ps-Neko/mobile-mockup/tree/main/skills/mobile-mockup
```

Codex CLI로 저장소 전체를 플러그인으로 설치하려면 아래 방법을 사용하세요. 두 방법 중 하나만 선택하면 됩니다.

<details>
<summary>플러그인으로 설치하기</summary>

```sh
git clone https://github.com/Ps-Neko/mobile-mockup.git
cd mobile-mockup
codex plugin marketplace add .
codex plugin add mobile-mockup@ps-neko-mobile
```

이 저장소에서 제공하는 로컬 마켓플레이스입니다. 저장소 경로를 옮기면 새 위치에서 다시 등록하세요.

</details>

## 내 앱에 쓰기

만들 때는 **누가 어떤 작업을 끝내야 하는지**, 고칠 때는 **어디까지 바꿀지** 적으면 됩니다.

```text
$mobile-mockup 회의실 예약 앱을 만들어 줘. 직원이 빈 시간을 찾고,
방과 시작 시간을 고른 뒤 예약 결과에서 시간을 바꿀 수 있게 해 줘.
```

```text
$mobile-mockup 첨부한 앱의 로그인 화면만 수정해 줘.
사번 입력과 작업반 선택 방식을 비교하게 하고, 로그인 이후 화면은 유지해 줘.
```

| 예시 | 화면 수 | 원본 | HTML 파일 |
| --- | ---: | --- | --- |
| [회의실 예약 기본형](https://ps-neko.github.io/mobile-mockup/#starter) | 3 | [시작 템플릿](./skills/mobile-mockup/templates/starter/) | [다운로드](https://github.com/Ps-Neko/mobile-mockup/raw/refs/heads/main/docs/Meeting-Room.html) |
| 공예 수업 예약 | 4 | [예약과 금액 계산](./examples/studio/) | [다운로드](https://github.com/Ps-Neko/mobile-mockup/raw/refs/heads/main/docs/Studio-Booking.html) |
| 자재 입고 및 검토 | 8 | [역할별 검토](./examples/inventory/) | [다운로드](https://github.com/Ps-Neko/mobile-mockup/raw/refs/heads/main/skills/mobile-mockup/Mobile-Review.html) |

[스킬 지침](./skills/mobile-mockup/SKILL.md) · [제작·검토 기준](./skills/mobile-mockup/Mobile-Review-Guide.md) · [의견 남기기](https://github.com/Ps-Neko/mobile-mockup/issues/new/choose)

## 어디를 고치면 되나요?

새 앱은 [회의실 예약 기본형](https://ps-neko.github.io/mobile-mockup/#starter)에서 시작할 수 있습니다. **마루 → 15:00 → 예약 확정하기 → 시간 변경**을 눌러 보세요. 방은 유지하고 시간만 바꿀 수 있습니다.

| 하려는 일 | 시작할 곳 |
| --- | --- |
| 만들 앱을 설명하거나 수정 범위 정하기 | [신규 요청서](./skills/mobile-mockup/references/brief.md) · [수정 요청서](./skills/mobile-mockup/references/feedback.md) |
| 화면 순서·설명·조정 항목 바꾸기 | [project.json](./skills/mobile-mockup/templates/starter/project.json) |
| 선택·변경·완료 동작이나 디자인 바꾸기 | [app.js](./skills/mobile-mockup/templates/starter/app.js) · [app.css](./skills/mobile-mockup/templates/starter/app.css) |
| 모든 앱의 화면 목록·전체 보기·휴대폰 틀 수정 | [공통 코드](./skills/mobile-mockup/foundation/) |
| 직접 HTML 만들기 | [제작 방법](./skills/mobile-mockup/references/build.md) · [제작 도구](./skills/mobile-mockup/scripts/) |
| 예시 수정 후 동작 확인 | [기여 안내](./CONTRIBUTING.md) · [자동 테스트](./tests/) |

## 제작 배경

[Ps-Neko](https://github.com/Ps-Neko)가 시안 검토 방식과 요구사항을 정하고 ChatGPT의 도움을 받아 지침과 예시 코드를 만들었습니다. Ps-Neko가 관리하는 개인 프로젝트입니다.

[한국 앱 스타일의 화면을 만드는 K스타일](https://github.com/vmc-inner-circle/k-style-ui-ux)과 함께 쓸 수 있습니다. 두 스킬은 독립적으로 작동하며 이 저장소에는 K스타일의 코드나 이미지가 포함되어 있지 않습니다.
