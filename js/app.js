/* ==========================================================================
   مآثر | Ma'ather — Internationalization (AR/EN) & App Orchestrator
   ========================================================================== */

const MaatherI18n = (function () {
  const LANG_KEY = 'maather_lang_v1';
  let currentLang = 'ar'; // Default language

  const DICTIONARY = {
    ar: {
      siteTitle: 'مآثر | Ma\'ather',
      siteSubtitle: 'مَملكة تُروى من أهلها',
      navHome: 'الرئيسية',
      navWhy: 'لماذا مآثر؟',
      navMap: 'الخريطة التفاعلية',
      navGames: 'العب واكتشف 🎮',
      navPassport: 'جواز مآثر 🏆',
      btnSearch: 'اكتشف الثقافة',
      heroBadge: '🇸🇦 منصة الثقافة والتنوع والتراث السعودي',
      heroMainTitle: 'مآثر',
      heroSlogan: 'مَملكة تُروى من أهلها',
      heroDesc: 'اكتشف السعودية من تفاصيلها الصغيرة الأصيلة؛ من كلمات أهلها، إلى أكلاتها الشعبية، وحرفها اليدوية، وفنونها، وحكاياتها الموثقة.',
      btnExplore: 'ابدأ الاستكشاف 🗺️',
      btnLearnWhy: 'تعرّف على الفكرة ✨',
      whyTag: 'رؤية وفكرة المنصة',
      whyTitle: 'السعودية ليست حكاية واحدة',
      whySubtitle: 'لكل منطقة صوتها الخاشع، ومذاقها الفريد، وحرفها التي صقلها الزمن، وفنونها وحكاياتها الأصيلة. تجمع منصة مآثر هذه التفاصيل في رحلة استكشاف ممتعة.',
      whyCard1Title: 'كلمة ولهجة',
      whyCard1Text: 'كلمات وعبارات محلية موثقة تعكس تنوع لهجات مناطق المملكة ثنائية اللغة.',
      whyCard2Title: 'مذاق أصيل',
      whyCard2Text: 'أكلات وأطباق شعبية ارتبطت بالمناسبات والكرم وقصص المكونات والتحضير.',
      whyCard3Title: 'حرفة وتراث',
      whyCard3Text: 'حرف وصناعات يدوية مسجلة في قائمة اليونسكو صُنعت بأيدي أبناء وبنات الوطن.',
      whyCard4Title: 'حكاية وأثر',
      whyCard4Text: 'قصص وأمثال وحكايات شعبية موثقة تروي ذاكرة المكان وتاريخ التأسيس.',
      effectHeader: '✦ أثر اليوم — اكتشاف ثقافي مميز',
      btnDiscoverStory: 'اكتشف الحكاية كاملة ←',
      mapTag: 'قلبة تجربة الاستكشاف',
      mapTitle: 'استكشف السعودية',
      mapSubtitle: 'من هنا تبدأ الحكاية... اختر إحدى الوجهات الخمس المكتملة في الـMVP لتنتقل فوراً إلى روح المدينة وثقافتها.',
      mapLegendActive: 'الوجهات الخمس المتاحة بالـMVP (حائل، الرياض، جدة، العلا، عسير)',
      mapLegendFuture: 'وجهات قادمة في الإصدارات المستقبليّة',
      wordOfPlaceBadge: '💬 كلمة من المكان',
      msaTitle: 'المعنى بالعربية الفصحى',
      enTitle: 'الترجمة باللغة الإنجليزية',
      usageTitle: 'الشرح والاستخدام الثقافي الموثق',
      cultureTitle: 'اكتشف ثقافتها',
      btnBackToMap: '← العودة للخريطة',
      catAll: 'الجميع ✦',
      catTaste: '🍲 مذاقها',
      catCrafts: '🧵 حرفها',
      catArts: '🎭 فنونها',
      catAttire: '👘 زيّها',
      catDialect: '🗣️ لهجتها',
      catHeritage: '🏛️ تراثها',
      catTales: '📖 حكاياتها',
      btnDetails: 'التفاصيل ←',
      verifiedContent: 'محتوى موثق — المصدر: ',
      unverifiedContent: 'قيد التوثيق',
      gamesTag: 'التفاعل والتعليم الممتع',
      gamesTitle: 'العب واكتشف 🎮',
      gamesSubtitle: 'اختبر معلوماتك في الأكلات والعبارات والحرف التراثية، واكسب +10 XP لشحذ جواز مآثر الخاص بك!',
      gameTab1: '🍲 خمن الأكلة',
      gameTab2: '💬 خمّن المعنى',
      gameTab3: '🗺️ من أي منطقة؟',
      gameTab4: '🧩 طابقها',
      xpRewardLabel: 'مكافأة الإجابة: +10 XP',
      triviaSuccessTitle: '💡 أحسنت إجابة صحيحة! +10 XP',
      btnNextQuestion: 'السؤال التالي ←',
      passportTag: 'سجل الرحلة الشرفية',
      passportTitle: 'جواز مآثر الرقمي 🏆',
      passportSubtitle: 'كل وجهة تستكشفها تترك أثرًا وختماً في جوازك الرقمي وتزيد من مستواك الثقافي.',
      passportSubtext: 'وثيقة المستكشف العربي لسردية المملكة',
      passportMvpTag: 'إصدار التأسيس MVP',
      stampsTitle: 'أختام الوجهات المكتشفة',
      stampsCompleted: '✓ مكتملة',
      stampsUnexplored: '○ لم تُكتشف',
      badgesTitle: 'الشارات والأوسمة الثقافية المكتسبة',
      searchTitle: '🔎 اكتشف الثقافة السعودية',
      searchSubtitle: 'ابحث عن الأكلات، الحرف، اللهجات، الفنون، التراث، أو الحكايات...',
      searchPlaceholder: 'اكتب اسم طبق، حرفة، لهجة، أو مدينة (مثلاً: جريش، كبيبة، حائل)...',
      footerBrandDesc: 'منصة رقمية تفاعلية تهدف إلى تعريف المستخدم بالتنوع الثقافي في المملكة العربية السعودية من خلال الخريطة، الأكلات، الحرف، الفنون، اللهجات، والتراث الحكائي.',
      footerQuickLinks: 'روابط سريعة',
      footerVerificationNote: '✓ جميع محتويات مآثر مستندة إلى المصادر التراثية المعتمدة من هيئة التراث ووزارة الثقافة ودارة الملك عبدالعزيز. 🇸🇦',
      footerCopyright: 'مآثر — مَملكة تُروى من أهلها © 2026. جميع الحقوق محفوظة. 🇸🇦'
    },
    en: {
      siteTitle: 'Ma\'ather | مآثر',
      siteSubtitle: 'A Kingdom Narrated by Its People',
      navHome: 'Home',
      navWhy: 'Why Ma\'ather?',
      navMap: 'Interactive Map',
      navGames: 'Play & Discover 🎮',
      navPassport: 'Passport 🏆',
      btnSearch: 'Search Culture',
      heroBadge: '🇸🇦 Portal of Saudi Cultural Diversity & Heritage',
      heroMainTitle: 'Ma\'ather',
      heroSlogan: 'A Kingdom Narrated by Its People',
      heroDesc: 'Discover Saudi Arabia through its authentic fine details; from local expressions, dishes, handcrafted heritage, arts, to documented stories.',
      btnExplore: 'Start Exploring 🗺️',
      btnLearnWhy: 'Learn the Story ✨',
      whyTag: 'Platform Vision',
      whyTitle: 'Saudi Arabia is Not a Single Tale',
      whySubtitle: 'Every region possesses its distinct dialect, unique culinary flavor, centuries-honed crafts, and authentic folklore. Ma\'ather brings these tales into a rich journey.',
      whyCard1Title: 'Dialect & Words',
      whyCard1Text: 'Documented local words and phrases reflecting the rich linguistic diversity of Saudi regions.',
      whyCard2Title: 'Authentic Taste',
      whyCard2Text: 'Traditional dishes intertwined with hospitality, occasions, ingredients, and traditional preparation.',
      whyCard3Title: 'Crafts & Heritage',
      whyCard3Text: 'UNESCO-inscribed handicrafts lovingly preserved and crafted by Saudi artisans.',
      whyCard4Title: 'Tales & Memory',
      whyCard4Text: 'Documented folk tales, proverbs, and epic memories retelling the history of the land.',
      effectHeader: '✦ Daily Discovery — Cultural Spotlight',
      btnDiscoverStory: 'Discover Full Story →',
      mapTag: 'Heart of the Journey',
      mapTitle: 'Explore Saudi Arabia',
      mapSubtitle: 'Where the story begins... Click any of the 5 completed MVP destinations to experience its soul.',
      mapLegendActive: '5 Active MVP Destinations (Hail, Riyadh, Jeddah, AlUla, Asir)',
      mapLegendFuture: 'Upcoming Destinations in Future Releases',
      wordOfPlaceBadge: '💬 Word of the Place',
      msaTitle: 'Modern Standard Arabic Meaning',
      enTitle: 'English Translation',
      usageTitle: 'Cultural Context & Usage',
      cultureTitle: 'Discover Its Culture',
      btnBackToMap: '← Back to Map',
      catAll: 'All ✦',
      catTaste: '🍲 Taste',
      catCrafts: '🧵 Crafts',
      catArts: '🎭 Arts',
      catAttire: '👘 Attire',
      catDialect: '🗣️ Dialect',
      catHeritage: '🏛️ Heritage',
      catTales: '📖 Tales',
      btnDetails: 'Details →',
      verifiedContent: 'Verified Content — Source: ',
      unverifiedContent: 'Under Verification',
      gamesTag: 'Interactive Learning',
      gamesTitle: 'Play & Discover 🎮',
      gamesSubtitle: 'Test your knowledge of Saudi dishes, expressions, and heritage crafts to earn +10 XP for your passport!',
      gameTab1: '🍲 Guess Dish',
      gameTab2: '💬 Guess Meaning',
      gameTab3: '🗺️ Which Region?',
      gameTab4: '🧩 Match It',
      xpRewardLabel: 'Answer Reward: +10 XP',
      triviaSuccessTitle: '💡 Correct Answer! +10 XP',
      btnNextQuestion: 'Next Question →',
      passportTag: 'Explorer Logbook',
      passportTitle: 'Ma\'ather Digital Passport 🏆',
      passportSubtitle: 'Every destination explored stamps your digital passport and elevates your cultural rank.',
      passportSubtext: 'Saudi Cultural Explorer Document',
      passportMvpTag: 'Foundation Edition MVP',
      stampsTitle: 'Explored Destination Stamps',
      stampsCompleted: '✓ Completed',
      stampsUnexplored: '○ Unexplored',
      badgesTitle: 'Cultural Badges & Achievements',
      searchTitle: '🔎 Discover Saudi Culture',
      searchSubtitle: 'Search dishes, crafts, expressions, arts, heritage sites, or tales...',
      searchPlaceholder: 'Type a dish, craft, dialect, or city (e.g. Jareesh, Kbebah, Hail)...',
      footerBrandDesc: 'An interactive digital portal showcasing Saudi Arabia\'s cultural diversity through interactive maps, cuisine, crafts, arts, dialects, and folklore.',
      footerQuickLinks: 'Quick Links',
      footerVerificationNote: '✓ All Ma\'ather cultural content is verified and accredited by the Heritage Commission, Ministry of Culture, and King Abdulaziz Foundation. 🇸🇦',
      footerCopyright: 'Ma\'ather — A Kingdom Narrated by Its People © 2026. All rights reserved. 🇸🇦'
    }
  };

  function init() {
    // Load stored language preference or default 'ar'
    const stored = localStorage.getItem(LANG_KEY);
    if (stored && (stored === 'ar' || stored === 'en')) {
      currentLang = stored;
    }

    applyLanguage(currentLang);
    bindSwitchButton();
  }

  function bindSwitchButton() {
    const switchBtn = document.getElementById('lang-switch-btn');
    if (switchBtn) {
      switchBtn.addEventListener('click', toggleLanguage);
    }
  }

  function toggleLanguage() {
    currentLang = currentLang === 'ar' ? 'en' : 'ar';
    localStorage.setItem(LANG_KEY, currentLang);
    applyLanguage(currentLang);
  }

  function applyLanguage(lang) {
    document.documentElement.lang = lang;
    document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr';

    // Update Language Switcher Button Text
    const switchBtn = document.getElementById('lang-switch-btn');
    if (switchBtn) {
      switchBtn.textContent = lang === 'ar' ? 'English' : 'العربية';
    }

    // Update Static Elements with data-i18n attribute
    const elements = document.querySelectorAll('[data-i18n]');
    elements.forEach(el => {
      const key = el.getAttribute('data-i18n');
      if (DICTIONARY[lang] && DICTIONARY[lang][key]) {
        if (el.tagName === 'INPUT' || el.tagName === 'TEXTAREA') {
          el.placeholder = DICTIONARY[lang][key];
        } else {
          el.textContent = DICTIONARY[lang][key];
        }
      }
    });

    // Notify other components to re-render dynamic content (Cities, Culture, Passport, Map, Games)
    if (typeof MaatherCities !== 'undefined' && MaatherCities.getCurrentCity) {
      const currentCity = MaatherCities.getCurrentCity();
      if (currentCity) MaatherCities.openRegion(currentCity.id);
    }

    if (typeof MaatherPassport !== 'undefined' && MaatherPassport.updateUI) {
      MaatherPassport.updateUI();
    }

    if (typeof MaatherGames !== 'undefined' && MaatherGames.loadQuestion) {
      MaatherGames.loadQuestion();
    }
  }

  function getText(key) {
    return (DICTIONARY[currentLang] && DICTIONARY[currentLang][key]) || (DICTIONARY.ar[key] || '');
  }

  return {
    init,
    toggleLanguage,
    applyLanguage,
    getLang: () => currentLang,
    t: getText
  };
})();

document.addEventListener('DOMContentLoaded', () => {
  MaatherI18n.init();

  // Fetch & Render "أثر اليوم ✦"
  fetchEffectOfDay();

  // Bind Smooth Scroll
  const exploreBtn = document.getElementById('btn-hero-explore');
  if (exploreBtn) {
    exploreBtn.addEventListener('click', () => {
      const mapSection = document.getElementById('explore-map-section');
      if (mapSection) mapSection.scrollIntoView({ behavior: 'smooth' });
    });
  }

  // Bind Back to Map Button in Region View
  const backToMapBtn = document.getElementById('btn-back-to-map');
  if (backToMapBtn) {
    backToMapBtn.addEventListener('click', () => {
      const regionSection = document.getElementById('region-experience-section');
      if (regionSection) regionSection.classList.remove('active');

      const mapSection = document.getElementById('explore-map-section');
      if (mapSection) mapSection.scrollIntoView({ behavior: 'smooth' });
    });
  }
});

async function fetchEffectOfDay() {
  const titleEl = document.getElementById('effect-item-title');
  const descEl = document.getElementById('effect-item-desc');
  const imgEl = document.getElementById('effect-item-img');
  const cityTagEl = document.getElementById('effect-city-tag');
  const catTagEl = document.getElementById('effect-cat-tag');
  const discoverBtn = document.getElementById('btn-effect-discover');

  if (!titleEl || !descEl || !imgEl) return;

  try {
    const res = await fetch('/api/effect-of-the-day');
    const data = await res.json();

    if (data.status === 'success' && data.item) {
      const item = data.item;
      const lang = MaatherI18n.getLang();

      titleEl.textContent = lang === 'en' ? (item.name_en || item.name) : item.name;
      descEl.textContent = lang === 'en' ? (item.short_description_en || item.short_description) : (item.short_description || item.history || item.story || '');
      if (item.image && item.image.trim() !== '') {
        imgEl.src = item.image;
        imgEl.style.display = 'block';
      } else {
        imgEl.style.display = 'none';
      }
      if (cityTagEl) cityTagEl.textContent = `📍 ${lang === 'en' ? (item.city_name_en || item.city_name) : item.city_name}`;
      if (catTagEl) catTagEl.textContent = lang === 'en' ? (item.category_en || item.category) : item.category;

      if (discoverBtn) {
        discoverBtn.onclick = () => {
          if (typeof MaatherCulture !== 'undefined') {
            MaatherCulture.openModal(item.id);
          }
        };
      }
    }
  } catch (err) {
    console.error('Error fetching effect of the day:', err);
  }
}
