/* ==========================================================================
   مآثر | Ma'ather — Regional Experience & Authentic Photo Renderer
   ========================================================================== */

const MaatherCities = (function () {
  let currentCityData = null;
  let activeCategory = 'all';

  function init() {
    const hash = window.location.hash.replace('#', '');
    if (hash && ['hail', 'riyadh', 'jeddah', 'alula', 'asir'].includes(hash)) {
      openRegion(hash);
    }
  }

  async function openRegion(cityId) {
    try {
      const regionSection = document.getElementById('region-experience-section');
      if (!regionSection) return;

      let cityData = null;

      // 1. Try backend API fetch
      try {
        const res = await fetch(`/api/cities/${cityId}`);
        if (res.ok) {
          const data = await res.json();
          if (data.status === 'success' && data.city) {
            cityData = data.city;
          }
        }
      } catch (e) {
        // API fetch not available
      }

      // 2. Try static JSON fetch
      if (!cityData) {
        try {
          const res = await fetch('backend/data/maather_data.json');
          if (res.ok) {
            const allData = await res.json();
            if (allData && allData.cities) {
              cityData = allData.cities.find(c => c.id === cityId);
            }
          }
        } catch (e) {
          // Local fetch not available
        }
      }

      // 3. Fallback to embedded MAATHER_DATA
      if (!cityData && typeof window !== 'undefined' && window.MAATHER_DATA && window.MAATHER_DATA.cities) {
        cityData = window.MAATHER_DATA.cities.find(c => c.id === cityId);
      }

      if (cityData) {
        currentCityData = cityData;
        activeCategory = 'all';
        renderRegionView();

        regionSection.classList.add('active');

        requestAnimationFrame(() => {
          regionSection.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });

        window.location.hash = cityId;

        if (typeof MaatherPassport !== 'undefined') {
          MaatherPassport.discoverCity(cityId);
        }
      } else {
        console.error('Could not load city data for ID:', cityId);
      }
    } catch (err) {
      console.error('Error fetching city data:', err);
    }
  }

  function renderRegionView() {
    if (!currentCityData) return;

    const city = currentCityData;
    const lang = typeof MaatherI18n !== 'undefined' ? MaatherI18n.getLang() : 'ar';

    // 1. Regional Hero Banner
    const bannerBg = document.getElementById('region-banner-bg');
    const regionTag = document.getElementById('region-tag');
    const regionName = document.getElementById('region-main-name');
    const regionDesc = document.getElementById('region-desc-text');

    const nameText = lang === 'en' ? (city.name_en || city.name) : city.name;
    const descText = lang === 'en' ? (city.description_en || city.description) : city.description;

    if (bannerBg) {
      bannerBg.style.display = 'block';
      bannerBg.src = city.hero_image || city.banner_image;
      bannerBg.alt = lang === 'en' ? (city.hero_image_alt_en || nameText) : (city.hero_image_alt || nameText);
    }

    if (regionTag) regionTag.textContent = `${lang === 'en' ? 'Soul of' : 'روح'} ${nameText} 🇸🇦`;
    if (regionName) regionName.textContent = nameText;
    if (regionDesc) regionDesc.textContent = descText;

    // 2. Word of the Place 💬
    renderWordOfPlace(city.word_of_place, nameText, lang);

    // 3. Category Filters & Editorial Grid
    renderCategoryFilters(lang);
    renderCulturalItems(lang);
  }

  function renderWordOfPlace(word, cityName, lang) {
    const wordContainer = document.getElementById('sound-of-place-container');
    if (!wordContainer) return;

    if (!word || (!word.phrase && !word.phrase_en)) {
      wordContainer.innerHTML = `
        <div class="word-of-place-card">
          <div class="word-card-header">
            <div class="word-badge">💬 ${lang === 'en' ? 'Word of the Place' : 'كلمة من المكان'} — ${cityName}</div>
            <div style="font-size: 0.85rem; color: #E6C594;">${lang === 'en' ? 'Under Verification' : 'قيد التوثيق'}</div>
          </div>
        </div>
      `;
      return;
    }

    const phraseText = lang === 'en' ? (word.phrase_en || word.phrase) : word.phrase;
    const msaText = lang === 'en' ? (word.meaning_msa_en || word.meaning_msa) : word.meaning_msa;
    const enText = word.meaning_en || '';
    const explanationText = lang === 'en' ? (word.cultural_explanation_en || word.cultural_explanation) : (word.cultural_explanation || 'قيد التوثيق');
    const sourceText = lang === 'en' ? (word.source_en || word.source) : (word.source || 'هيئة التراث');

    wordContainer.innerHTML = `
      <div class="word-of-place-card">
        <div class="word-card-header">
          <div class="word-badge">💬 ${lang === 'en' ? 'Word of the Place' : 'كلمة من المكان'} — ${cityName}</div>
          <div style="font-size: 0.85rem; color: #E6C594;">✓ ${lang === 'en' ? 'Verified Expression' : 'محتوى موثق'}</div>
        </div>

        <div class="word-phrase-quote">"${phraseText}"</div>

        <div class="word-translations-grid">
          <div>
            <div class="trans-box-title">${lang === 'en' ? 'Standard Arabic Meaning' : 'المعنى بالعربية الفصحى'}</div>
            <div class="trans-box-text">${msaText || (lang === 'en' ? 'Under Verification' : 'قيد التوثيق')}</div>
          </div>
          <div>
            <div class="trans-box-title">${lang === 'en' ? 'English Translation' : 'الترجمة باللغة الإنجليزية'}</div>
            <div class="trans-box-text">${enText || (lang === 'en' ? 'Under Verification' : 'قيد التوثيق')}</div>
          </div>
          <div style="grid-column: 1/-1;">
            <div class="trans-box-title">${lang === 'en' ? 'Cultural Context & Verified Usage' : 'الشرح والاستخدام الثقافي الموثق'}</div>
            <div class="trans-box-text">${explanationText}</div>
            <div style="margin-top: 0.5rem; font-size: 0.8rem; color: #E6C594; font-weight: 700;">
              ✓ ${lang === 'en' ? 'Source:' : 'المصدر:'} ${sourceText}
            </div>
          </div>
        </div>
      </div>
    `;
  }

  function renderCategoryFilters(lang) {
    const filterNav = document.getElementById('categories-filter-nav');
    if (!filterNav) return;

    const categories = [
      { id: 'all', name: lang === 'en' ? 'All ✦' : 'الجميع ✦' },
      { id: 'مذاقها', name: lang === 'en' ? '🍲 Taste' : '🍲 مذاقها' },
      { id: 'حرفها', name: lang === 'en' ? '🧵 Crafts' : '🧵 حرفها' },
      { id: 'فنونها', name: lang === 'en' ? '🎭 Arts' : '🎭 فنونها' },
      { id: 'زيّها', name: lang === 'en' ? '👘 Attire' : '👘 زيّها' },
      { id: 'لهجتها', name: lang === 'en' ? '🗣️ Dialect' : '🗣️ لهجتها' },
      { id: 'تراثها', name: lang === 'en' ? '🏛️ Heritage' : '🏛️ تراثها' },
      { id: 'حكاياتها', name: lang === 'en' ? '📖 Tales' : '📖 حكاياتها' }
    ];

    filterNav.innerHTML = categories.map(cat => `
      <button class="cat-filter-btn ${activeCategory === cat.id ? 'active' : ''}" data-cat="${cat.id}">
        ${cat.name}
      </button>
    `).join('');

    filterNav.querySelectorAll('.cat-filter-btn').forEach(btn => {
      btn.addEventListener('click', (e) => {
        activeCategory = e.currentTarget.getAttribute('data-cat');
        filterNav.querySelectorAll('.cat-filter-btn').forEach(b => b.classList.remove('active'));
        e.currentTarget.classList.add('active');
        renderCulturalItems(MaatherI18n.getLang());
      });
    });
  }

  function renderCulturalItems(lang) {
    const grid = document.getElementById('culture-editorial-grid');
    if (!grid || !currentCityData) return;

    const c = currentCityData.culture;
    let allItems = [];

    Object.keys(c).forEach(catKey => {
      c[catKey].forEach(item => {
        allItems.push(item);
      });
    });

    if (activeCategory !== 'all') {
      allItems = allItems.filter(item => item.category === activeCategory);
    }

    if (allItems.length === 0) {
      grid.innerHTML = `
        <div style="grid-column: 1/-1; text-align: center; padding: 4rem 2rem; color: #5C6B64;">
          <span style="font-size: 3rem; display: block; margin-bottom: 1rem;">✨</span>
          <div style="font-size: 1.2rem; font-weight: 700;">
            ${lang === 'en' ? 'No items in this category currently.' : 'لا توجد عناصر تحت هذا التصنيف حالياً.'}
          </div>
        </div>
      `;
      return;
    }

    grid.innerHTML = allItems.map(item => {
      const name = lang === 'en' ? (item.name_en || item.name) : item.name;
      const category = lang === 'en' ? (item.category_en || item.category) : item.category;
      const desc = lang === 'en' ? (item.short_description_en || item.short_description) : (item.short_description || item.history || item.story || '');
      const source = lang === 'en' ? (item.source_en || item.source) : item.source;
      const altText = lang === 'en' ? (item.image_alt_en || name) : (item.image_alt || name);

      let mediaContainerHTML = '';
      if (item.image && item.image.trim() !== '') {
        mediaContainerHTML = `
          <div class="editorial-card-img-wrap">
            <img src="${item.image}" alt="${altText}" loading="lazy" />
            <span class="category-pill-tag">${category}</span>
          </div>
        `;
      } else {
        mediaContainerHTML = `
          <div class="editorial-card-img-wrap">
            <div class="unverified-image-box">
              <span style="font-size: 2rem;">📷</span>
              <div>${lang === 'en' ? 'Image Under Verification' : 'الصورة قيد التوثيق'}</div>
            </div>
            <span class="category-pill-tag">${category}</span>
          </div>
        `;
      }

      return `
        <div class="editorial-card" data-item-id="${item.id}">
          ${mediaContainerHTML}
          <div class="editorial-card-body">
            <h3 class="editorial-card-title">${name}</h3>
            <p class="editorial-card-desc">${desc}</p>
            <div class="editorial-card-footer">
              <div class="verification-badge-pill">
                <span>✓</span> ${source ? `${lang === 'en' ? 'Verified — ' : 'محتوى موثق — '}${source}` : (lang === 'en' ? 'Under Verification' : 'قيد التوثيق')}
              </div>
              <button class="btn-open-detail" onclick="MaatherCulture.openModal('${item.id}')">
                ${lang === 'en' ? 'Details →' : 'التفاصيل ←'}
              </button>
            </div>
          </div>
        </div>
      `;
    }).join('');
  }

  return {
    init,
    openRegion,
    getCurrentCity: () => currentCityData
  };
})();

document.addEventListener('DOMContentLoaded', MaatherCities.init);
