# 새 프로젝트에서 HTML 한 파일 만들기

이미 만들어진 HTML은 브라우저로 바로 엽니다. 제작 도구를 실행할 때는 Node.js 22 이상을 권장합니다. 추가 패키지 설치는 필요 없습니다.

## 1. 시작 양식 복사

설치된 스킬의 `SKILL.md`가 있는 폴더를 기준으로 실행합니다. 저장소를 받았다면 `skills/mobile-mockup`으로 이동하세요. 아래의 `../../../output/room`은 저장소 최상위의 `output/room`에 해당합니다. 별도 설치 환경에서는 이 경로를 쓰기 가능한 작업 폴더의 절대 경로로 바꾸세요.

```sh
node scripts/mockup.mjs init ../../../output/room
```

`init`은 이미 있는 폴더를 덮어쓰지 않습니다. 생성된 폴더의 파일 세 개만 앱에 맞게 바꿉니다.

| 파일 | 무엇을 정하나요? |
| --- | --- |
| [project.json](../templates/starter/project.json) | 탭 제목 `title`, 앱 이름 `project`, 예시 안내 `notice`, 화면 목록 `screens`, 조정 항목 `controls` |
| [app.js](../templates/starter/app.js) | 예시 데이터, 선택값, 화면 그리기, 다음 단계로 이동하는 조건 |
| [app.css](../templates/starter/app.css) | 앱 안의 색, 여백과 크기. 공통 검토 패널을 유지하려면 `.device` 아래로 한정합니다. |

## 2. 화면과 동작 연결

예를 들어 회의실 선택 뒤에 ‘장비 선택’을 추가하려면 다음 순서로 작업하세요.

1. `screens`의 `room` 다음에 아래 항목을 추가합니다. `key`는 화면마다 다르게 지정합니다. 같은 `group`은 전체 보기에서 한 탭으로 묶입니다.

   ```json
   { "key": "equipment", "group": "회의실 예약", "title": "장비 선택", "note": "장비를 선택하고 다음 화면에 반영되는지 확인하세요." }
   ```

2. `app.js`의 `views`에 `equipment(m)`을 정의해 화면 HTML을 반환합니다. 함수가 받는 `m`은 현재 상태 또는 전체 보기용 예시입니다. 그리는 동안 상태를 바꾸지 않습니다. 입력값은 `escapeText`로 처리합니다.
3. `selectRoom`의 목적지를 `openScreen('equipment')`로 바꿉니다. 장비를 고르면 선택값을 저장하고 `openScreen('time')`을 호출합니다. 시간 화면의 뒤로 가기와 마지막 예약 결과에도 장비 선택을 연결합니다.
4. `startOver()`에 초기값을 넣고 방을 바꾸면 이전 방의 장비를 유지할지 결정합니다. `example(i)`에서 별도 예시가 필요하면 중첩된 값까지 복사합니다. `jump(i)`는 검토 화면에서 해당 단계로 직접 이동할 때 사용합니다.
5. `controls`에 설정을 추가하면 `opts[키]`에 선택지 순번이 0부터 들어갑니다. `deviceClass()`나 화면 함수에서 실제 모양과 동작에 반영합니다. 각 화면에 `more()`를 두어 휴대폰에서도 설정을 엽니다. 역할이 하나라면 `roleControl()`은 빈 문자열을 반환합니다.

## 3. 검사와 출력

```sh
node scripts/mockup.mjs check ../../../output/room
node scripts/mockup.mjs build ../../../output/room ../../../output/room.html
```

기존 결과를 갱신하려면 마지막 명령 뒤에 `--replace`를 붙이세요. 앱 코드와 스타일은 HTML에 그대로 들어가므로 신뢰하는 소스와 공개 가능한 예시 데이터만 사용합니다.

`check`는 필수 문구, 중복 키, 선택지, 일부 외부 참조, JavaScript 문법을 확인합니다. 앱을 실행하지 않으므로 빠진 화면 함수나 잘못 연결된 동작은 결과 파일을 열어 [검수표](../Mobile-Review-Guide.md)에 따라 점검합니다. 전달할 파일은 완성한 HTML 한 개입니다.
