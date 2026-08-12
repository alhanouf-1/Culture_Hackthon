/* ==========================================================================
   مآثر | Ma'ather — Cultural Minigames Engine (Dynamic Culture Data)
   ========================================================================== */

const MaatherGames = (function () {
  let currentGameId = 'guess_dish';
  let questionsData = [];
  let currentQuestionIndex = 0;

  function init() {
    bindTabs();
    fetchGameQuestions(currentGameId);
  }

  function bindTabs() {
    const tabs = document.querySelectorAll('.game-tab-btn');
    tabs.forEach(tab => {
      tab.addEventListener('click', (e) => {
        tabs.forEach(t => t.classList.remove('active'));
        e.currentTarget.classList.add('active');

        currentGameId = e.currentTarget.getAttribute('data-game');
        currentQuestionIndex = 0;
        fetchGameQuestions(currentGameId);
      });
    });
  }

  async function fetchGameQuestions(gameId) {
    const container = document.getElementById('game-question-arena');
    if (container) {
      const lang = typeof MaatherI18n !== 'undefined' ? MaatherI18n.getLang() : 'ar';
      container.innerHTML = `
        <div style="text-align: center; padding: 3rem; color: #5C6B64; font-weight: 700;">
          <span style="font-size: 2rem; display: block; margin-bottom: 0.5rem;" class="map-pin-pulse">✨</span>
          ${lang === 'en' ? 'Loading authentic cultural questions...' : 'جاري تحميل أسئلة الألعاب التراثية الموثقة...'}
        </div>
      `;
    }

    try {
      const res = await fetch(`/api/games/questions?game_id=${gameId}`);
      const data = await res.json();

      if (data.status === 'success' && data.questions && data.questions.length > 0) {
        questionsData = data.questions;
        loadQuestion();
      } else {
        renderFallbackMessage();
      }
    } catch (err) {
      console.error('Error fetching game questions:', err);
      renderFallbackMessage();
    }
  }

  function renderFallbackMessage() {
    const container = document.getElementById('game-question-arena');
    if (!container) return;
    const lang = typeof MaatherI18n !== 'undefined' ? MaatherI18n.getLang() : 'ar';
    container.innerHTML = `
      <div style="text-align: center; padding: 3rem; color: #8C4A32; font-weight: 700;">
        ${lang === 'en' ? 'Cultural data is under verification' : 'بيانات الألعاب قيد التوثيق الميداني'}
      </div>
    `;
  }

  function loadQuestion() {
    const container = document.getElementById('game-question-arena');
    if (!container || questionsData.length === 0) return;

    const lang = typeof MaatherI18n !== 'undefined' ? MaatherI18n.getLang() : 'ar';
    const q = questionsData[currentQuestionIndex % questionsData.length];

    const questionText = lang === 'en' ? (q.question_en || q.question_ar) : q.question_ar;
    const options = lang === 'en' ? (q.options_en || q.options_ar) : q.options_ar;
    const trivia = lang === 'en' ? (q.trivia_en || q.trivia_ar) : q.trivia_ar;
    const source = lang === 'en' ? (q.source_en || q.source_ar) : q.source_ar;

    let mediaHTML = '';

    if (currentGameId === 'listen_phrase') {
      const phraseText = lang === 'en' ? (q.phrase_en || q.phrase_ar) : q.phrase_ar;
      mediaHTML = `
        <div style="background: #0C3B2E; color: #E5C158; padding: 2rem; border-radius: 16px; font-family: 'Amiri', serif; font-size: 1.8rem; text-align: center; margin-bottom: 1.5rem; border: 2px solid #C5A059; box-shadow: 0 8px 24px rgba(12,59,46,0.15);">
          💬 "${phraseText}"
        </div>
      `;
    } else if (q.image && q.image.trim() !== '') {
      const altText = lang === 'en' ? (q.image_alt_en || q.image_alt) : q.image_alt;
      mediaHTML = `
        <div class="game-media-frame" style="position: relative; overflow: hidden; border-radius: 16px; margin-bottom: 1.5rem; background: #FAF6EE; border: 2px solid rgba(197,160,89,0.3);">
          <img src="${q.image}" 
               alt="${altText}" 
               style="width: 100%; height: 320px; object-fit: cover; display: block;" 
               loading="lazy" 
               onerror="MaatherGames.handleImageError(this, '${lang}')" />
          <span style="position: absolute; bottom: 12px; right: 12px; background: rgba(12,59,46,0.85); color: #FAF6EE; padding: 4px 12px; border-radius: 999px; font-size: 0.75rem; font-weight: 700;">
            ✓ ${lang === 'en' ? 'Verified — ' : 'محتوى موثق — '}${source || ''}
          </span>
        </div>
      `;
    } else {
      mediaHTML = '';
    }

    container.innerHTML = `
      <div class="game-question-card">
        ${mediaHTML}
        <h3 class="game-question-text" style="font-size: 1.35rem; color: #0C3B2E; line-height: 1.5; margin-bottom: 1.25rem;">${questionText}</h3>

        <div class="game-options-grid">
          ${options.map((opt, idx) => `
            <button class="game-option-btn" onclick="MaatherGames.checkAnswer(${idx})">
              ${opt}
            </button>
          `).join('')}
        </div>

        <div class="game-trivia-popup" id="game-trivia-box">
          <div class="trivia-title">💡 ${lang === 'en' ? 'Correct Answer! +10 XP' : 'أحسنت إجابة صحيحة! +10 XP'}</div>
          <div class="trivia-text">${trivia}</div>
          <button class="btn-primary-explore" style="margin-top: 1rem; font-size: 0.9rem; padding: 0.55rem 1.5rem;" onclick="MaatherGames.nextQuestion()">
            ${lang === 'en' ? 'Next Question →' : 'السؤال التالي ←'}
          </button>
        </div>
      </div>
    `;
  }

  function handleImageError(imgEl, lang) {
    if (!imgEl) return;
    const parentFrame = imgEl.parentElement;
    if (parentFrame) {
      parentFrame.innerHTML = `
        <div class="unverified-image-box" style="height: 220px;">
          <span style="font-size: 2rem;">📷</span>
          <div>${lang === 'en' ? 'Image Under Verification' : 'الصورة قيد التوثيق'}</div>
        </div>
      `;
    }
  }

  function checkAnswer(selectedIdx) {
    if (questionsData.length === 0) return;
    const lang = typeof MaatherI18n !== 'undefined' ? MaatherI18n.getLang() : 'ar';
    const q = questionsData[currentQuestionIndex % questionsData.length];
    const optionBtns = document.querySelectorAll('.game-option-btn');
    const triviaBox = document.getElementById('game-trivia-box');

    optionBtns.forEach((btn, idx) => {
      btn.disabled = true;
      if (idx === q.correct) {
        btn.classList.add('correct');
      } else if (idx === selectedIdx) {
        btn.classList.add('incorrect');
      }
    });

    if (selectedIdx === q.correct) {
      if (triviaBox) triviaBox.classList.add('visible');

      if (typeof MaatherPassport !== 'undefined') {
        MaatherPassport.addXP(10, lang === 'en' ? 'Correct Game Answer 🎮' : 'إجابة صحيحة في اللعبة الثقافية 🎮');
      }
    } else {
      setTimeout(() => {
        alert(lang === 'en' ? 'Incorrect choice.. try again!' : 'إجابة خاطئة.. حاول مرة أخرى!');
        loadQuestion();
      }, 1200);
    }
  }

  function nextQuestion() {
    currentQuestionIndex++;
    loadQuestion();
  }

  return {
    init,
    fetchGameQuestions,
    loadQuestion,
    checkAnswer,
    nextQuestion,
    handleImageError
  };
})();

document.addEventListener('DOMContentLoaded', MaatherGames.init);
