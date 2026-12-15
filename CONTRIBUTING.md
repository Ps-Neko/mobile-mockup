# 예시 수정과 검증

가상 데이터로 재현되는 문제를 [이슈에 남겨 주세요](https://github.com/Ps-Neko/mobile-mockup/issues/new/choose). 실제 업무 파일, 회사 로고, 연락처가 들어간 캡처는 올리지 마세요.

## 어떤 파일을 수정하나요?

| 변경 범위 | 수정할 원본 | 다시 생성되는 파일 |
| --- | --- | --- |
| 회의실 예약 | [시작 템플릿](./skills/mobile-mockup/templates/starter/) | `docs/Meeting-Room.html` |
| 공예 수업 예약 | [studio](./examples/studio/) | `docs/Studio-Booking.html` |
| 자재 입고 | [inventory](./examples/inventory/) | `docs/Mobile-Review.html`과 스킬 폴더의 `Mobile-Review.html` |
| 공통 틀 | [foundation](./skills/mobile-mockup/foundation/) | 위 HTML 전체 |
| 체험 페이지의 탭과 주소 | [docs/index.html](./docs/index.html) | 직접 수정 |

각 앱은 [제작 방법](./skills/mobile-mockup/references/build.md)의 파일 구성을 따릅니다. 개인 작업은 저장소 루트의 `output/`에 두면 커밋 대상에서 빠집니다.

## 저장소 루트에서 검사하기

Node.js 22 이상에서 다음 명령을 실행하세요.

```sh
node scripts/demos.mjs
node scripts/demos.mjs --check
node --test
```

첫 명령은 배포용 HTML을 갱신합니다. 두 번째는 원본에서 만든 HTML과 배포본의 일치 여부만 확인합니다. 원본과 다시 만든 HTML을 함께 커밋하세요.

[테스트](./tests/)는 잘못된 설정, 스킬 설치 경로, 로컬 문서 링크, 화면 이동과 처리 결과를 검사합니다. 클릭 테스트는 JavaScript와 간단한 모의 화면을 사용합니다. 간격이나 잘림은 브라우저에서 별도로 확인하세요.

## 화면을 확인할 때

- PC에서 화면 번호와 안내가 일치하는지 확인하고, 전체 보기에서 다른 단계를 연 뒤 값이 유지되는지 봅니다.
- 휴대폰에서 글자를 크게 설정하고 앱 안의 버튼만으로 완료까지 진행합니다. 입력 화면에서 키보드가 버튼을 가리지 않는지 봅니다.
- 체험 페이지는 `docs/`를 정적 서버로 열어 `#studio`, `#inventory`, `#starter`를 각각 확인합니다. 대표 화면이 달라지면 README 그림과 설명도 함께 갱신합니다.
- 변경한 동작, 실행한 명령, 브라우저에서 본 결과, 미확인 범위를 구분해 적습니다.
