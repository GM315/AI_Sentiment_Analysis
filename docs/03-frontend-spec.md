# 03. 프론트엔드 구현 명세

## 파일 구성
- `index.html`: 화면 구조
- `styles.css`: 스타일
- `script.js`: 사용자 이벤트와 API 호출

## 주요 DOM 요소
| 요소 | id | 설명 |
|---|---|---|
| 입력창 | sentimentInput | 사용자가 텍스트를 입력하는 영역 |
| 분석 버튼 | analyzeBtn | 분석 요청 버튼 |
| 오류 영역 | errorMessage | 오류 메시지 표시 |
| 모달 | resultModal | 분석 결과 모달 |
| 결과 라벨 | resultLabel | 긍정/부정/중립 표시 |
| 신뢰도 | resultConfidence | 신뢰도 표시 |
| 분석 이유 | resultReason | 분석 이유 표시 |
| 닫기 버튼 | closeModalBtn | 모달 닫기 |

## 기능 구현
### 입력 검증
- 입력값 앞뒤 공백을 제거한다.
- 입력값이 비어 있으면 API를 호출하지 않는다.
- 오류 메시지: `분석할 텍스트를 입력해 주세요.`

### API 호출
- `fetch('/api/analyze')`를 사용한다.
- Method는 `POST`다.
- Header는 `Content-Type: application/json`을 사용한다.

### 로딩 처리
- 요청 중에는 버튼 텍스트를 `Analyzing...`으로 변경한다.
- 요청 중에는 버튼을 비활성화한다.
- 요청 완료 후 버튼을 원래 상태로 복구한다.

### 결과 표시
- 응답의 `label`, `confidence`, `reason` 값을 모달에 표시한다.
- 모달에 `is-open` 클래스를 추가하여 화면에 보여준다.

### 오류 처리
- API 응답이 실패하면 응답의 `error`를 표시한다.
- 알 수 없는 오류는 `분석 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.`로 표시한다.

## 완료 기준
- 버튼 클릭 시 API 요청이 발생한다.
- 빈 입력값은 요청하지 않는다.
- 정상 응답은 모달로 표시된다.
- 실패 응답은 오류 영역에 표시된다.
