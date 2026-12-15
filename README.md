# mobile-mockup · 모바일 시안 제작

모바일 앱의 여러 화면을 직접 눌러 볼 수 있는 **HTML 파일 하나**로 만드는 스킬입니다. PC에서는 화면을 나란히 비교하고, 휴대폰에서는 실제 사용 순서대로 입력과 결과를 확인합니다.

[실행 예시 다운로드](https://github.com/Ps-Neko/mobile-mockup/raw/refs/heads/main/skills/mobile-mockup/Mobile-Review.html) · [제작·검토 기준](./skills/mobile-mockup/Mobile-Review-Guide.md) · [스킬 지침](./skills/mobile-mockup/SKILL.md)

## 설치 없이 예시 둘러보기

[Mobile-Review.html](./skills/mobile-mockup/Mobile-Review.html)을 다운로드한 뒤 브라우저에서 여세요. 별도 서버나 로그인이 필요하지 않습니다.

1. **오늘의 입고**에서 고정 클램프를 선택합니다. 예정 수량은 12개입니다.
2. **실제 수량 입력**에서 11개를 등록합니다. 등록 결과에 수량 차이가 −1개로 표시됩니다.
3. **관리자로 전환**한 뒤 고정 클램프를 열어 **재확인 요청**을 누릅니다. 휴대폰에서는 상단 설정 버튼으로 역할을 바꿉니다.
4. 입고 담당자로 돌아가 12개로 수정한 뒤 다시 등록합니다. 관리자로 승인하면 **처리 이력**에 12개와 승인 완료가 함께 표시됩니다.

8개 화면과 자재 정보는 모두 예시입니다. 입력 내용은 서버로 전송되지 않으며 초기화하거나 새로고침하면 사라집니다.

## Codex에 설치하기

스킬 설치 기능을 사용할 수 있는 Codex에서 아래 문장을 입력합니다.

```text
$skill-installer Install the mobile-mockup skill from https://github.com/Ps-Neko/mobile-mockup/tree/main/skills/mobile-mockup
```

직접 설치할 때는 [skills/mobile-mockup](./skills/mobile-mockup) 폴더 전체를 사용하세요. 지침, HTML 예시, 검토 기준서가 함께 있어야 합니다.

## 요청 예시

```text
$mobile-mockup 회의실 예약 앱 시안을 만들어 줘.
빈 시간 조회부터 예약, 변경, 취소까지 연결하고, 시간 표시 방식을 바꿔 볼 수 있게 해 줘.
```

```text
$mobile-mockup 첨부한 앱에서 로그인 화면만 수정해 줘.
입력 방식을 두 가지로 비교하고 나머지 화면과 이동 순서는 유지해 줘.
```

| 검토 위치 | 할 수 있는 일 |
| --- | --- |
| PC 왼쪽 | 업무별 화면 목록에서 원하는 단계로 이동 |
| PC 가운데 | 390 × 844 기준의 휴대폰에서 앱 조작, 이전·다음 시안 확인 |
| PC 오른쪽 | 현재 화면 설명 확인, 옵션 변경, 초기화, 역할 전환 |
| 전체 시안 보기 | 한 흐름을 최대 4열로 비교하고 원하는 화면을 선택해 조작 |
| 화면 폭 680px 이하 | 검토 패널과 휴대폰 테두리를 숨기고 앱을 전체 화면으로 사용 |

## 제작 배경

[Ps-Neko](https://github.com/Ps-Neko)가 모바일 시안 검토 방식과 요구사항을 정하고 ChatGPT의 도움을 받아 지침과 예시 코드를 만들었습니다. 개인 프로젝트이며 OpenAI 공식 배포 스킬은 아닙니다.

K스타일의 `go`와 `max`는 별도로 설치한 경우 함께 사용할 수 있습니다. 이 저장소에는 K스타일 코드가 포함되어 있지 않으며 기본 시안 제작에는 K스타일이 필요하지 않습니다.
