# 04. 백엔드 API 구현 명세

## API 파일
`api/analyze.js`

## 역할
프론트엔드에서 받은 텍스트를 OpenAI API로 보내 감성 분석 결과를 받아오고, Supabase에 저장한 뒤 프론트엔드로 반환한다.

## 요청 형식
```json
{
  "text": "오늘 하루가 정말 행복했어요."
}
```

## 응답 형식
```json
{
  "sentiment": "positive",
  "label": "긍정",
  "confidence": 95,
  "reason": "행복했다는 표현이 직접적으로 포함되어 긍정적인 감정으로 판단됩니다."
}
```

## OpenAI 응답 규칙
OpenAI에는 반드시 JSON 형식으로만 응답하도록 요청한다.

필수 키는 다음과 같다.
- `sentiment`: `positive`, `negative`, `neutral` 중 하나
- `confidence`: 0~100 사이 정수
- `reason`: 한글 분석 이유

## 환경변수
| 이름 | 설명 |
|---|---|
| OPENAI_API_KEY | OpenAI API Key |
| SUPABASE_URL | Supabase 프로젝트 URL |
| SUPABASE_SERVICE_ROLE_KEY | Supabase 서버 전용 키 |

## 오류 처리
| 상황 | 응답 메시지 |
|---|---|
| 텍스트 없음 | 분석할 텍스트를 입력해 주세요. |
| OpenAI API Key 없음 | 서버 환경변수가 설정되지 않았습니다. |
| OpenAI 호출 실패 | AI 분석 요청에 실패했습니다. |
| 응답 파싱 실패 | AI 응답 형식이 올바르지 않습니다. |

## 제약 조건
- API Key를 클라이언트로 반환하지 않는다.
- OpenAI 응답이 지정된 형식이 아니면 실패로 처리한다.
- Supabase 저장 실패는 분석 결과 응답을 막지 않는다. 단, 서버 로그에는 남긴다.

## 완료 기준
- POST 요청만 허용한다.
- 정상 요청 시 JSON 결과가 반환된다.
- 잘못된 요청에는 400 상태 코드를 반환한다.
- 서버 오류에는 500 상태 코드를 반환한다.
