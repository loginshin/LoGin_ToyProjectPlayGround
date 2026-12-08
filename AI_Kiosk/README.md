# AI 음성 주문 키오스크

[시연 영상](./AI%20키오스크.mp4)처럼 말하는 동안 자막을 띄우고, 한 문장이 끝나면 메뉴나 장바구니를 갱신하는 웹 키오스크 구현 가이드다.

## 필요한 기술과 API

| 기능 | 추천 기술 | 익혀둘 내용 |
| --- | --- | --- |
| 메뉴와 장바구니 | HTML, CSS, JavaScript, Fetch API | 버튼 이벤트 처리, 서버 응답으로 수량과 합계 갱신 |
| 실시간 한국어 자막 | 브라우저 Web Speech API의 [SpeechRecognition](https://developer.mozilla.org/en-US/docs/Web/API/SpeechRecognition/interimResults) | `lang = "ko-KR"`, `interimResults = true`로 중간 자막 표시. 브라우저 지원 여부를 확인하고 키보드 입력도 제공 |
| 마이크 파형 (선택) | Web Audio API의 [AnalyserNode](https://developer.mozilla.org/en-US/docs/Web/API/AnalyserNode), Canvas | 마이크 입력을 읽어 프레임마다 파형 그리기. 마이크는 localhost 또는 HTTPS에서 권한을 받아 사용 |
| 주문 해석 | Claude Messages API의 [도구 호출](https://platform.claude.com/docs/en/agents-and-tools/tool-use/overview), [Anthropic Java SDK](https://github.com/anthropics/anthropic-sdk-java) | 메뉴 검색·추가·변경·취소를 도구로 정의. API 키는 서버 환경 변수 `ANTHROPIC_API_KEY`에 설정 |
| 주문 서버 | Java, Spring Boot, Spring Web | REST API, 세션별 장바구니 관리, 메뉴·옵션 검증과 가격 계산 |

## 구현 순서

1. **텍스트 주문부터 연결한다.** 입력창에서 “따뜻한 라떼 두 잔”을 보내면 `POST /api/order/interpret`가 문장을 받는다. 서버는 메뉴와 현재 장바구니를 Claude에 전달하고, 반환된 동작을 검증한 뒤 수량과 합계를 계산해 화면에 돌려준다.
2. **메뉴 탐색과 정정을 붙인다.** “빵 있어?”로 크루아상 하나를 보여준 뒤 “그거 하나 줘”라고 하면 한 개가 담겨야 한다. 이를 위해 직전 검색 결과를 주문 해석에 함께 전달한다. 후보가 여러 개면 어떤 메뉴인지 되묻는다.
3. **음성을 같은 API에 연결한다.** 말하는 동안에는 중간 자막만 교체한다. 발화가 끝나면 확정된 텍스트를 모아 한 번 전송한다. “아메리카노 하나… 아니, 라떼 두 잔”이라고 말했을 때 최종 장바구니에는 라떼 두 잔만 담기는지 확인한다.
