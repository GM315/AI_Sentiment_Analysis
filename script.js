const sentimentInput = document.querySelector('#sentimentInput');
const analyzeBtn = document.querySelector('#analyzeBtn');
const errorMessage = document.querySelector('#errorMessage');
const resultModal = document.querySelector('#resultModal');
const resultLabel = document.querySelector('#resultLabel');
const resultConfidence = document.querySelector('#resultConfidence');
const resultReason = document.querySelector('#resultReason');
const closeModalBtn = document.querySelector('#closeModalBtn');

function openModal() {
  resultModal.classList.add('is-open');
  resultModal.setAttribute('aria-hidden', 'false');
}

function closeModal() {
  resultModal.classList.remove('is-open');
  resultModal.setAttribute('aria-hidden', 'true');
}

function showError(message) {
  errorMessage.textContent = message;
}

function clearError() {
  errorMessage.textContent = '';
}

async function analyzeSentiment() {
  const text = sentimentInput.value.trim();

  clearError();

  if (!text) {
    showError('분석할 텍스트를 입력해 주세요.');
    return;
  }

  analyzeBtn.disabled = true;
  analyzeBtn.textContent = 'Analyzing...';

  try {
    const response = await fetch('/api/analyze', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({ text })
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.error || '분석 요청에 실패했습니다.');
    }

    resultLabel.textContent = data.label;
    resultConfidence.textContent = `${data.confidence}%`;
    resultReason.textContent = data.reason;
    openModal();
  } catch (error) {
    showError(error.message || '분석 중 오류가 발생했습니다. 잠시 후 다시 시도해 주세요.');
  } finally {
    analyzeBtn.disabled = false;
    analyzeBtn.textContent = 'Analyze Sentiment';
  }
}

analyzeBtn.addEventListener('click', analyzeSentiment);
closeModalBtn.addEventListener('click', closeModal);

resultModal.addEventListener('click', (event) => {
  if (event.target === resultModal) {
    closeModal();
  }
});
