/* ==========================================================================
   مآثر | Ma'ather — Global Culture Search Engine (Bilingual AR/EN)
   ========================================================================== */

const MaatherSearch = (function () {
  let searchOverlay = null;
  let searchInput = null;
  let searchResultsGrid = null;
  let debounceTimer = null;

  function init() {
    searchOverlay = document.getElementById('search-modal-overlay');
    searchInput = document.getElementById('global-search-input');
    searchResultsGrid = document.getElementById('search-results-grid');

    const searchTriggers = document.querySelectorAll('.search-trigger-btn');
    searchTriggers.forEach(btn => {
      btn.addEventListener('click', openSearch);
    });

    if (searchOverlay) {
      searchOverlay.addEventListener('click', (e) => {
        if (e.target === searchOverlay) closeSearch();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', (e) => {
        clearTimeout(debounceTimer);
        debounceTimer = setTimeout(() => {
          performSearch(e.target.value);
        }, 300);
      });
    }
  }

  function openSearch() {
    if (searchOverlay) {
      searchOverlay.classList.add('active');
      if (searchInput) {
        searchInput.value = '';
        searchInput.focus();
      }
      if (searchResultsGrid) searchResultsGrid.innerHTML = '';
    }
  }

  function closeSearch() {
    if (searchOverlay) searchOverlay.classList.remove('active');
  }

  async function performSearch(query) {
    if (!searchResultsGrid) return;
    const q = query.trim();
    const lang = typeof MaatherI18n !== 'undefined' ? MaatherI18n.getLang() : 'ar';

    if (q.length < 2) {
      searchResultsGrid.innerHTML = `
        <div style="text-align: center; color: #5C6B64; padding: 2rem;">
          ${lang === 'en' ? 'Type 2 or more letters to search dishes, crafts, dialects, heritage...' : 'اكتب كلمتين أو أكثر للبحث في الأكلات، الحرف، اللهجات، والتراث...'}
        </div>
      `;
      return;
    }

    try {
      const res = await fetch(`/api/search?q=${encodeURIComponent(q)}`);
      const data = await res.json();

      if (data.status === 'success' && data.results) {
        renderResults(data.results, lang);
      }
    } catch (err) {
      console.error('Search error:', err);
    }
  }

  function renderResults(results, lang) {
    if (!searchResultsGrid) return;

    if (results.length === 0) {
      searchResultsGrid.innerHTML = `
        <div style="text-align: center; color: #5C6B64; padding: 2rem;">
          ${lang === 'en' ? 'No matching results found.' : 'لم نجد نتائج مطابقة.'}
        </div>
      `;
      return;
    }

    searchResultsGrid.innerHTML = results.map(item => {
      const title = lang === 'en' ? (item.name_en || item.name || item.title) : (item.name || item.title);
      const category = lang === 'en' ? (item.category_en || item.category) : item.category;
      const cityName = lang === 'en' ? (item.city_name_en || item.city_name) : item.city_name;
      const desc = lang === 'en' ? (item.short_description_en || item.short_description) : item.short_description;

      let mediaHTML = '';
      if (item.image && item.image.trim() !== '') {
        mediaHTML = `
          <div class="editorial-card-img-wrap" style="height: 160px;">
            <img src="${item.image}" alt="${title}" loading="lazy" />
            <span class="category-pill-tag">${category} — ${cityName}</span>
          </div>
        `;
      } else {
        mediaHTML = `
          <div class="editorial-card-img-wrap" style="height: 160px;">
            <div class="unverified-image-box" style="min-height: 160px; font-size: 0.85rem;">
              <span>📷</span>
              <div>${lang === 'en' ? 'Under Verification' : 'قيد التوثيق'}</div>
            </div>
            <span class="category-pill-tag">${category} — ${cityName}</span>
          </div>
        `;
      }

      return `
        <div class="editorial-card" style="cursor: pointer;" onclick="MaatherSearch.handleResultClick('${item.type}', '${item.id}', '${item.city_id}')">
          ${mediaHTML}
          <div class="editorial-card-body" style="padding: 1rem;">
            <h4 style="font-size: 1.15rem; color: #0C3B2E; margin-bottom: 0.25rem;">${title}</h4>
            <p style="font-size: 0.85rem; color: #5C6B64; line-height: 1.4;">${desc || ''}</p>
          </div>
        </div>
      `;
    }).join('');
  }

  function handleResultClick(type, id, cityId) {
    closeSearch();
    if (type === 'city') {
      if (typeof MaatherCities !== 'undefined') MaatherCities.openRegion(cityId);
    } else {
      if (typeof MaatherCulture !== 'undefined') MaatherCulture.openModal(id);
    }
  }

  return {
    init,
    openSearch,
    closeSearch,
    handleResultClick
  };
})();

document.addEventListener('DOMContentLoaded', MaatherSearch.init);
