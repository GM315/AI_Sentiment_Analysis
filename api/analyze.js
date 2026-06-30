import OpenAI from 'openai';
import { createClient } from '@supabase/supabase-js';

const labelMap = {
  positive: '긍정',
  negative: '부정',
  neutral: '중립'
};

function isValidResult(result) {
  return (
    result &&
    ['positive', 'negative', 'neutral'].includes(result.sentiment) &&
    Number.isInteger(result.confidence) &&
    result.confidence >= 0 &&
    result.confidence <= 100 &&
    typeof result.reason === 'string' &&
    result.reason.trim().length > 0
  );
}

export default async function handler(request, response) {
  if (request.method !== 'POST') {
    return response.status(405).json({ error: 'POST 요청만 사용할 수 있습니다.' });
  }

  let body = request.body;
  if (typeof body === 'string') {
    try {
      body = JSON.parse(body);
    } catch (e) {
      body = {};
    }
  }
  const { text } = body || {};

  if (!text || typeof text !== 'string' || !text.trim()) {
    return response.status(400).json({ error: '분석할 텍스트를 입력해 주세요.' });
  }

  if (!process.env.OPENAI_API_KEY) {
    return response.status(500).json({ error: '서버 환경변수가 설정되지 않았습니다.' });
  }

  try {
    const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        {
          role: 'system',
          content: '너는 텍스트 감성 분석기다. 반드시 JSON만 응답한다. sentiment는 positive, negative, neutral 중 하나다. confidence는 0부터 100까지의 정수다. reason은 한국어로 1~3문장 작성한다.'
        },
        {
          role: 'user',
          content: `다음 텍스트의 감성을 분석해줘.\n\n${text}`
        }
      ],
      response_format: { type: 'json_object' }
    });

    const rawContent = completion.choices[0]?.message?.content;
    const result = JSON.parse(rawContent);

    if (!isValidResult(result)) {
      return response.status(500).json({ error: 'AI 응답 형식이 올바르지 않습니다.' });
    }

    if (process.env.SUPABASE_URL && process.env.SUPABASE_SERVICE_ROLE_KEY) {
      const supabase = createClient(
        process.env.SUPABASE_URL,
        process.env.SUPABASE_SERVICE_ROLE_KEY
      );

      const { error } = await supabase.from('sentiment_logs').insert({
        input_text: text.trim(),
        sentiment: result.sentiment,
        confidence: result.confidence,
        reason: result.reason
      });

      if (error) {
        console.error('Supabase 저장 실패:', error.message);
      }
    }

    return response.status(200).json({
      sentiment: result.sentiment,
      label: labelMap[result.sentiment],
      confidence: result.confidence,
      reason: result.reason
    });
  } catch (error) {
    console.error('OPENAI / SUPABASE API EXECUTION ERROR:', error);
    return response.status(500).json({ error: 'AI 분석 요청에 실패했습니다.' });
  }
}
