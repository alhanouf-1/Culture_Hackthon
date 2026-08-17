/* ==========================================================================
   مآثر | Ma'ather — Interactive Saudi Map (Bilingual SVG Renderer)
   ========================================================================== */

const MaatherMap = (function () {
  let mapContainer = null;
  let tooltipEl = null;

  const ACTIVE_CITIES = {
    hail: { name_ar: 'حائل', name_en: 'Hail', x: 420, y: 200, desc_ar: 'ديار حاتم الطائي، النقوش الصخرية، والكبيبة والمقشوش الحائلي.', desc_en: 'Realm of Hatim Al-Tai, UNESCO rock art, Kbebah & Maqshoosh.' },
    riyadh: { name_ar: 'الرياض', name_en: 'Riyadh', x: 500, y: 340, desc_ar: 'روح نجد وعاصمة الأصالة والجريش والسدو التراثي.', desc_en: 'Capital of Najd, foundation birthplace, Jareesh & Sadu weaving.' },
    jeddah: { name_ar: 'جدة', name_en: 'Jeddah', x: 260, y: 380, desc_ar: 'عروس البحر الأحمر، الرواشين، والسليق والمزمار.', desc_en: 'Pearl of the Red Sea, Rawashin latticework, Saleeg & Mizmar dance.' },
    alula: { name_ar: 'العلا', name_en: 'AlUla', x: 250, y: 220, desc_ar: 'متحف التاريخ، الحِجر النبطية، وطريق البخور.', desc_en: 'Living museum of history, Nabataean Hegra tombs & incense route.' },
    asir: { name_ar: 'عسير', name_en: 'Asir', x: 340, y: 530, desc_ar: 'جبال الضباب، القط العسيري، وحنيث السراة.', desc_en: 'Misty Sarawat mountains, UNESCO Al-Qatt art & mountain Haneeth.' }
  };

  const FUTURE_CITIES = [
    { name_ar: 'تبوك', name_en: 'Tabuk', x: 180, y: 140 },
    { name_ar: 'المدينة المنورة', name_en: 'Madinah', x: 280, y: 300 },
    { name_ar: 'مكة المكرمة', name_en: 'Makkah', x: 280, y: 410 },
    { name_ar: 'المنطقة الشرقية', name_en: 'Eastern Province', x: 620, y: 280 },
    { name_ar: 'جازان', name_en: 'Jazan', x: 350, y: 590 },
    { name_ar: 'نجران', name_en: 'Najran', x: 450, y: 560 },
    { name_ar: 'الجوف', name_en: 'Al-Jouf', x: 330, y: 120 },
    { name_ar: 'القصيم', name_en: 'Al-Qassim', x: 430, y: 270 },
    { name_ar: 'الحدود الشمالية', name_en: 'Northern Borders', x: 400, y: 90 }
  ];

  function init() {
    mapContainer = document.getElementById('saudi-map-container');
    tooltipEl = document.getElementById('map-tooltip');
    if (!mapContainer) return;

    renderMap();
  }

  function renderMap() {
    const lang = typeof MaatherI18n !== 'undefined' ? MaatherI18n.getLang() : 'ar';

    const svgHTML = `
      <svg class="saudi-map-svg" viewBox="0 0 800 650" xmlns="http://www.w3.org/2000/svg">
        <defs>
          <linearGradient id="saudiGradient" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stop-color="#FAF6EE" />
            <stop offset="100%" stop-color="#EAE3D2" />
          </linearGradient>
        </defs>

        <!-- KSA Outer Boundary Polygon -->
        <path class="map-region-path" d="
          M 140 120 
          L 280 60 
          L 450 70 
          L 550 110 
          L 660 220 
          L 700 300 
          L 650 360 
          L 520 540 
          L 470 600 
          L 340 610 
          L 320 550 
          L 260 440 
          L 240 360 
          L 220 280 
          L 140 180 
          Z" 
          fill="url(#saudiGradient)" 
          stroke="#C5A059" 
          stroke-width="3"
        />

        <path d="M 380 70 L 400 220 L 500 240 L 600 220" fill="none" stroke="#D4A373" stroke-dasharray="4 4" stroke-width="1.5"/>
        <path d="M 280 300 L 400 320 L 520 340 L 470 540" fill="none" stroke="#D4A373" stroke-dasharray="4 4" stroke-width="1.5"/>

        <!-- Neutral Future Pins -->
        ${FUTURE_CITIES.map(c => `
          <g class="map-pin neutral-pin" transform="translate(${c.x}, ${c.y})" data-name="${lang === 'en' ? c.name_en : c.name_ar}">
            <circle r="6" fill="#A8A8A8" stroke="#FFFFFF" stroke-width="1.5" />
            <text x="0" y="20" class="map-pin-label" style="fill: #888888; font-size: 11px;">${lang === 'en' ? c.name_en : c.name_ar}</text>
          </g>
        `).join('')}

        <!-- Active MVP Pins -->
        ${Object.keys(ACTIVE_CITIES).map(id => {
          const c = ACTIVE_CITIES[id];
          const cityName = lang === 'en' ? c.name_en : c.name_ar;
          return `
            <g class="map-pin active-pin" data-city-id="${id}" transform="translate(${c.x}, ${c.y})" role="button" tabindex="0" aria-label="${cityName}">
              <rect class="map-pin-hitbox" x="-50" y="-45" width="100" height="70" fill="rgba(0,0,0,0.001)" pointer-events="all" cursor="pointer" />
              <circle class="map-pin-pulse" r="18" fill="rgba(197, 160, 89, 0.4)" />
              <circle class="map-pin-badge" r="10" />
              <text x="0" y="-18" class="map-pin-label">${cityName}</text>
            </g>
          `;
        }).join('')}
      </svg>
    `;

    mapContainer.innerHTML = svgHTML;
    bindEvents(lang);
  }

  function bindEvents(lang) {
    const activePins = mapContainer.querySelectorAll('.active-pin');
    activePins.forEach(pin => {
      const cityId = pin.getAttribute('data-city-id');
      const cityData = ACTIVE_CITIES[cityId];
      if (!cityData) return;
      const title = lang === 'en' ? cityData.name_en : cityData.name_ar;
      const desc = lang === 'en' ? cityData.desc_en : cityData.desc_ar;

      pin.addEventListener('mouseenter', (e) => {
        showTooltip(e, title, desc, lang === 'en' ? 'Click to Explore' : 'انقر للاستكشاف');
      });

      pin.addEventListener('mouseleave', () => {
        hideTooltip();
      });

      const handleCityClick = (e) => {
        if (e) {
          e.preventDefault();
          e.stopPropagation();
        }
        hideTooltip();
        if (typeof MaatherCities !== 'undefined' && MaatherCities.openRegion) {
          MaatherCities.openRegion(cityId);
        }
      };

      pin.addEventListener('click', handleCityClick);
      pin.addEventListener('keydown', (e) => {
        if (e.key === 'Enter' || e.key === ' ') {
          handleCityClick(e);
        }
      });
    });

    const neutralPins = mapContainer.querySelectorAll('.neutral-pin');
    neutralPins.forEach(pin => {
      const name = pin.getAttribute('data-name');
      pin.addEventListener('mouseenter', (e) => {
        showTooltip(e, name, lang === 'en' ? 'Upcoming Destination in future releases.' : 'وجهات قادمة بإذن الله في الإصدارات التالية.', lang === 'en' ? 'Upcoming Destination' : 'وجهة قادمة');
      });
      pin.addEventListener('mouseleave', () => {
        hideTooltip();
      });
    });
  }

  function showTooltip(e, title, desc, tag) {
    if (!tooltipEl) return;
    const rect = mapContainer.getBoundingClientRect();
    const x = e.clientX - rect.left;
    const y = e.clientY - rect.top;

    tooltipEl.innerHTML = `
      <div style="font-size: 0.75rem; color: #C5A059; font-weight: 800; margin-bottom: 2px;">${tag}</div>
      <div class="map-tooltip-title">${title}</div>
      <div class="map-tooltip-desc">${desc}</div>
    `;

    tooltipEl.style.left = `${x + 15}px`;
    tooltipEl.style.top = `${y - 10}px`;
    tooltipEl.classList.add('visible');
  }

  function hideTooltip() {
    if (tooltipEl) tooltipEl.classList.remove('visible');
  }

  return {
    init,
    renderMap
  };
})();

document.addEventListener('DOMContentLoaded', MaatherMap.init);
