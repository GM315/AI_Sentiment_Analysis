# 05. Supabase 데이터베이스 명세

## 테이블 목적
사용자가 감성 분석을 요청한 기록을 저장한다.

## 테이블명
`sentiment_logs`

## SQL 생성문
```sql
create table if not exists sentiment_logs (
  id uuid primary key default gen_random_uuid(),
  input_text text not null,
  sentiment text not null check (sentiment in ('positive', 'negative', 'neutral')),
  confidence int not null check (confidence >= 0 and confidence <= 100),
  reason text not null,
  created_at timestamptz not null default now()
);
```

## 컬럼 설명
| 컬럼명 | 설명 |
|---|---|
| id | 각 분석 기록을 구분하는 고유값 |
| input_text | 사용자가 입력한 원문 |
| sentiment | AI가 판단한 감성 결과 |
| confidence | AI가 판단한 신뢰도 |
| reason | 감성 판단 이유 |
| created_at | 기록 생성 시간 |

## 보안 기준
- 브라우저에서 직접 insert하지 않는다.
- 서버 API에서만 저장한다.
- `SUPABASE_SERVICE_ROLE_KEY`는 Vercel 환경변수에만 저장한다.

## 검증 기준
- 분석 성공 후 Supabase 테이블에 데이터가 1건 추가된다.
- sentiment 값은 positive, negative, neutral 중 하나다.
- confidence 값은 0~100 범위다.
