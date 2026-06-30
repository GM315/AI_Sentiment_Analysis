# 06. 배포 및 테스트 가이드

## 로컬 실행 준비
```bash
npm install
```

## 환경변수 파일
프로젝트 루트에 `.env` 파일을 만들고 아래 값을 작성한다.

```env
OPENAI_API_KEY=your_openai_api_key
SUPABASE_URL=your_supabase_url
SUPABASE_SERVICE_ROLE_KEY=your_supabase_service_role_key
```

## 로컬 실행
Vercel Serverless Function을 로컬에서 테스트하려면 Vercel CLI를 사용한다.

```bash
npm install -g vercel
vercel dev
```

## Vercel 배포
1. GitHub에 프로젝트를 업로드한다.
2. Vercel에서 해당 저장소를 import한다.
3. 환경변수를 등록한다.
4. Deploy를 실행한다.

## 기능 테스트 체크리스트
- [ ] 페이지가 정상적으로 열린다.
- [ ] 텍스트 입력이 가능하다.
- [ ] 빈 입력값에서 오류 메시지가 표시된다.
- [ ] 분석 버튼 클릭 시 로딩 상태가 표시된다.
- [ ] 결과 모달이 열린다.
- [ ] 긍정/부정/중립 결과가 표시된다.
- [ ] 신뢰도 백분율이 표시된다.
- [ ] 분석 이유가 표시된다.
- [ ] Supabase에 분석 기록이 저장된다.
- [ ] OpenAI API Key가 브라우저 개발자도구에 노출되지 않는다.

## 완료 기준
- Vercel 배포 URL에서 전체 기능이 동작한다.
- 오류 상황에서도 화면이 멈추지 않는다.
- 비전공자가 README만 보고 실행 흐름을 이해할 수 있다.
