/* ==========================================================================
   مآثر | Ma'ather — Passport & XP Gamification Engine (Textual & Visual)
   ========================================================================== */

const MaatherPassport = (function () {
  const STORAGE_KEY = 'maather_user_passport_v1';

  let state = {
    xp: 0,
    level: 'مستكشف',
    discoveredCities: ['hail'], // Hail as featured primary destination
    discoveredItems: [],
    listenedSounds: [],
    earnedBadges: []
  };

  const LEVELS = [
    { minXp: 0, maxXp: 50, title_ar: 'مستكشف', title_en: 'Explorer' },
    { minXp: 51, maxXp: 150, title_ar: 'رحّالة', title_en: 'Traveler' },
    { minXp: 151, maxXp: 300, title_ar: 'عارف بالموروث', title_en: 'Heritage Scholar' },
    { minXp: 301, maxXp: 500, title_ar: 'راوي', title_en: 'Storyteller' },
    { minXp: 501, maxXp: 99999, title_ar: 'سفير الثقافة', title_en: 'Culture Ambassador' }
  ];

  const BADGES = [
    { id: 'taste_lover', title_ar: 'عاشق المذاق', title_en: 'Taste Connoisseur', emoji: '🥘' },
    { id: 'craft_master', title_ar: 'صانع الحكاية', title_en: 'Craft Artisan', emoji: '🧵' },
    { id: 'word_scholar', title_ar: 'عارف الكلام', title_en: 'Dialect Scholar', emoji: '💬' },
    { id: 'heritage_keeper', title_ar: 'حافظ الأثر', title_en: 'Heritage Keeper', emoji: '🏛️' },
    { id: 'explorer_traveler', title_ar: 'الرحّالة', title_en: 'Grand Traveler', emoji: '🗺️' },
    { id: 'kingdom_ambassador', title_ar: 'مستكشف المملكة', title_en: 'Kingdom Ambassador', emoji: '🇸🇦' }
  ];

  function init() {
    loadState();
    updateUI();
  }

  function loadState() {
    try {
      const saved = localStorage.getItem(STORAGE_KEY);
      if (saved) {
        state = Object.assign(state, JSON.parse(saved));
      }
    } catch (e) {
      console.warn('Could not load passport from localStorage', e);
    }
  }

  function saveState() {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
    } catch (e) {
      console.warn('Could not save passport to localStorage', e);
    }
    updateUI();
  }

  function addXP(points, reason = '') {
    state.xp += points;
    calculateLevel();
    checkBadges();
    saveState();

    showXPNotification(points, reason);
  }

  function calculateLevel() {
    for (let lvl of LEVELS) {
      if (state.xp >= lvl.minXp && state.xp <= lvl.maxXp) {
        state.level = lvl.title_ar;
        break;
      }
    }
  }

  function discoverCity(cityId) {
    if (!state.discoveredCities.includes(cityId)) {
      state.discoveredCities.push(cityId);
      const lang = typeof MaatherI18n !== 'undefined' ? MaatherI18n.getLang() : 'ar';
      addXP(50, lang === 'en' ? `Completed ${getCityName(cityId, lang)}!` : `إكمال وجهة ${getCityName(cityId, lang)}!`);
    }
  }

  function discoverItem(itemId) {
    if (!state.discoveredItems.includes(itemId)) {
      state.discoveredItems.push(itemId);
      const lang = typeof MaatherI18n !== 'undefined' ? MaatherI18n.getLang() : 'ar';
      addXP(10, lang === 'en' ? 'Discovered new cultural item' : 'اكتشاف عنصر ثقافي جديد');
    }
  }

  function listenSound(cityId) {
    if (!state.listenedSounds.includes(cityId)) {
      state.listenedSounds.push(cityId);
      addXP(5, 'اكتشاف الكلمة المحلية');
    }
  }

  function getCityName(cityId, lang = 'ar') {
    const names = {
      hail: { ar: 'حائل', en: 'Hail' },
      riyadh: { ar: 'الرياض', en: 'Riyadh' },
      jeddah: { ar: 'جدة', en: 'Jeddah' },
      alula: { ar: 'العلا', en: 'AlUla' },
      asir: { ar: 'عسير', en: 'Asir' }
    };
    return (names[cityId] && names[cityId][lang]) || cityId;
  }

  function checkBadges() {
    if (state.discoveredCities.length >= 3 && !state.earnedBadges.includes('explorer_traveler')) {
      state.earnedBadges.push('explorer_traveler');
    }
    if (state.discoveredCities.length >= 5 && !state.earnedBadges.includes('kingdom_ambassador')) {
      state.earnedBadges.push('kingdom_ambassador');
    }
    if (state.discoveredItems.length >= 5 && !state.earnedBadges.includes('taste_lover')) {
      state.earnedBadges.push('taste_lover');
    }
  }

  function updateUI() {
    const lang = typeof MaatherI18n !== 'undefined' ? MaatherI18n.getLang() : 'ar';

    const headerXP = document.getElementById('header-xp-val');
    if (headerXP) headerXP.textContent = `${state.xp} XP`;

    const levelTitle = document.getElementById('passport-level-title');
    const xpPoints = document.getElementById('passport-xp-points');
    const progressFill = document.getElementById('passport-progress-fill');

    const currentLevelObj = LEVELS.find(l => state.xp >= l.minXp && state.xp <= l.maxXp) || LEVELS[0];
    const levelName = lang === 'en' ? currentLevelObj.title_en : currentLevelObj.title_ar;

    if (levelTitle) levelTitle.textContent = `${lang === 'en' ? 'Rank: ' : 'المستوى: '}${levelName}`;
    if (xpPoints) xpPoints.textContent = `${state.xp} XP`;

    if (progressFill) {
      const maxVal = currentLevelObj.maxXp === 99999 ? 1000 : currentLevelObj.maxXp;
      const pct = Math.min(100, Math.round((state.xp / maxVal) * 100));
      progressFill.style.width = `${pct}%`;
    }

    renderStamps(lang);
    renderBadges(lang);
  }

  function renderStamps(lang) {
    const stampsContainer = document.getElementById('passport-stamps-container');
    if (!stampsContainer) return;

    const cities = [
      { id: 'hail', name_ar: 'حائل', name_en: 'Hail', emoji: '🌴' },
      { id: 'riyadh', name_ar: 'الرياض', name_en: 'Riyadh', emoji: '🏛️' },
      { id: 'jeddah', name_ar: 'جدة', name_en: 'Jeddah', emoji: '🌊' },
      { id: 'alula', name_ar: 'العلا', name_en: 'AlUla', emoji: '⛰️' },
      { id: 'asir', name_ar: 'عسير', name_en: 'Asir', emoji: '🏔️' }
    ];

    stampsContainer.innerHTML = cities.map(c => {
      const isUnlocked = state.discoveredCities.includes(c.id);
      const cityName = lang === 'en' ? c.name_en : c.name_ar;
      const statusText = isUnlocked 
        ? (lang === 'en' ? '✓ Completed' : '✓ مكتملة') 
        : (lang === 'en' ? '○ Unexplored' : '○ لم تُكتشف');

      return `
        <div class="stamp-card ${isUnlocked ? 'unlocked' : 'locked'}">
          <div class="stamp-icon-emblem">${isUnlocked ? '✓' : c.emoji}</div>
          <div class="stamp-city-name">${cityName}</div>
          <div class="stamp-status-text">${statusText}</div>
        </div>
      `;
    }).join('');
  }

  function renderBadges(lang) {
    const badgesContainer = document.getElementById('passport-badges-container');
    if (!badgesContainer) return;

    badgesContainer.innerHTML = BADGES.map(b => {
      const isEarned = state.earnedBadges.includes(b.id);
      const title = lang === 'en' ? b.title_en : b.title_ar;
      return `
        <div class="badge-item-card ${isEarned ? 'earned' : 'locked'}">
          <span class="badge-emoji">${b.emoji}</span>
          <div class="badge-title">${title}</div>
        </div>
      `;
    }).join('');
  }

  function showXPNotification(points, reason) {
    const toast = document.createElement('div');
    toast.style.cssText = `
      position: fixed;
      bottom: 2rem;
      left: 2rem;
      z-index: 9999;
      background: linear-gradient(135deg, #0C3B2E, #164E3D);
      border: 2px solid #C5A059;
      color: #FAF6EE;
      padding: 1rem 1.5rem;
      border-radius: 16px;
      box-shadow: 0 10px 30px rgba(0,0,0,0.3);
      display: flex;
      align-items: center;
      gap: 0.75rem;
      font-family: inherit;
      font-weight: 800;
      animation: toastIn 0.4s ease;
    `;
    toast.innerHTML = `
      <span style="font-size: 1.5rem;">🏆</span>
      <div>
        <div style="color: #E5C158; font-size: 1.1rem;">+${points} XP</div>
        <div style="font-size: 0.85rem; color: #E6C594;">${reason || 'إنجاز جديد!'}</div>
      </div>
    `;
    document.body.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transition = 'opacity 0.4s';
      setTimeout(() => toast.remove(), 400);
    }, 3000);
  }

  return {
    init,
    addXP,
    discoverCity,
    discoverItem,
    listenSound,
    updateUI,
    getState: () => state
  };
})();

document.addEventListener('DOMContentLoaded', MaatherPassport.init);
