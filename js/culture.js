/* ==========================================================================
   مآثر | Ma'ather — Cultural Detail Modal & Bilingual Renderer
   ========================================================================== */

const MaatherCulture = (function () {
  let modalOverlay = null;
  let modalContentBox = null;

  function init() {
    modalOverlay = document.getElementById('cultural-modal-overlay');
    modalContentBox = document.getElementById('cultural-modal-box');

    if (modalOverlay) {
      modalOverlay.addEventListener('click', (e) => {
        if (e.target === modalOverlay) closeModal();
      });
    }
  }

  async function openModal(itemId) {
    if (!modalOverlay || !modalContentBox) return;

    try {
      let cultureItem = null;

      // 1. Try API fetch
      try {
        const res = await fetch(`/api/culture/${itemId}`);
        if (res.ok) {
          const data = await res.json();
          if (data.status === 'success' && data.item) {
            cultureItem = data.item;
          }
        }
      } catch (e) {
        // API not available
      }

      // 2. Fallback to MAATHER_DATA
      if (!cultureItem && typeof window !== 'undefined' && window.MAATHER_DATA && window.MAATHER_DATA.cities) {
        for (let city of window.MAATHER_DATA.cities) {
          if (city.culture) {
            for (let catKey of Object.keys(city.culture)) {
              const found = city.culture[catKey].find(i => i.id === itemId);
              if (found) {
                cultureItem = found;
                break;
              }
            }
          }
          if (cultureItem) break;
        }
      }

      if (cultureItem) {
        renderModalContent(cultureItem);
        modalOverlay.classList.add('active');

        if (typeof MaatherPassport !== 'undefined') {
          MaatherPassport.discoverItem(itemId);
        }
      }
    } catch (err) {
      console.error('Error fetching culture detail:', err);
    }
  }

  function renderModalContent(item) {
    if (!modalContentBox) return;
    const lang = typeof MaatherI18n !== 'undefined' ? MaatherI18n.getLang() : 'ar';

    const name = lang === 'en' ? (item.name_en || item.name) : item.name;
    const category = lang === 'en' ? (item.category_en || item.category) : item.category;
    const cityName = lang === 'en' ? (item.city_name_en || item.city_name) : item.city_name;
    const storyText = lang === 'en' ? (item.history_en || item.story_en || item.short_description_en || item.short_description) : (item.history || item.story || item.short_description || '');
    const sourceText = lang === 'en' ? (item.source_en || item.source) : item.source;
    const altText = lang === 'en' ? (item.image_alt_en || name) : (item.image_alt || name);

    let mediaHTML = '';
    if (item.image && item.image.trim() !== '') {
      mediaHTML = `
        <div class="modal-cover-wrap">
          <img src="${item.image}" alt="${altText}" />
        </div>
      `;
    } else {
      mediaHTML = `
        <div class="unverified-image-box" style="height: 280px;">
          <span style="font-size: 2.5rem;">📷</span>
          <div style="font-size: 1.2rem;">${lang === 'en' ? 'Image Under Verification' : 'الصورة قيد التوثيق'}</div>
          <div style="font-size: 0.85rem; color: #5C6B64;">${lang === 'en' ? 'Authentic regional photo being verified by Heritage Commission' : 'يتم التثبت وتوثيق الصورة الرسمية من هيئة التراث'}</div>
        </div>
      `;
    }

    let dynamicBlocks = '';

    const ingredients = lang === 'en' ? (item.ingredients_en || item.ingredients) : item.ingredients;
    if (ingredients) {
      dynamicBlocks += `
        <div>
          <div class="detail-block-title">🥘 ${lang === 'en' ? 'Ingredients' : 'المكونات'}</div>
          <div class="detail-block-text">${Array.isArray(ingredients) ? ingredients.join(' • ') : ingredients}</div>
        </div>
      `;
    }

    const preparation = lang === 'en' ? (item.preparation_en || item.preparation) : item.preparation;
    if (preparation) {
      dynamicBlocks += `
        <div>
          <div class="detail-block-title">👨‍🍳 ${lang === 'en' ? 'Preparation' : 'طريقة التحضير'}</div>
          <div class="detail-block-text">${preparation}</div>
        </div>
      `;
    }

    const materials = lang === 'en' ? (item.materials_en || item.materials) : item.materials;
    if (materials) {
      dynamicBlocks += `
        <div>
          <div class="detail-block-title">🧵 ${lang === 'en' ? 'Materials' : 'المواد المستخدمة'}</div>
          <div class="detail-block-text">${Array.isArray(materials) ? materials.join(' • ') : materials}</div>
        </div>
      `;
    }

    const tools = lang === 'en' ? (item.tools_en || item.tools) : item.tools;
    if (tools) {
      dynamicBlocks += `
        <div>
          <div class="detail-block-title">🛠️ ${lang === 'en' ? 'Tools' : 'الأدوات والوسائل'}</div>
          <div class="detail-block-text">${Array.isArray(tools) ? tools.join(' • ') : tools}</div>
        </div>
      `;
    }

    const process = lang === 'en' ? (item.process_en || item.process) : item.process;
    if (process) {
      dynamicBlocks += `
        <div>
          <div class="detail-block-title">✨ ${lang === 'en' ? 'Crafting Steps' : 'خطوات الصناعة'}</div>
          <div class="detail-block-text">${process}</div>
        </div>
      `;
    }

    const performance = lang === 'en' ? (item.performance_style_en || item.performance_style) : item.performance_style;
    if (performance) {
      dynamicBlocks += `
        <div>
          <div class="detail-block-title">🎭 ${lang === 'en' ? 'Performance Style' : 'أسلوب الأداء'}</div>
          <div class="detail-block-text">${performance}</div>
        </div>
      `;
    }

    const phrases = lang === 'en' ? (item.phrases_en || item.phrases) : item.phrases;
    if (phrases) {
      dynamicBlocks += `
        <div style="grid-column: 1/-1;">
          <div class="detail-block-title">🗣️ ${lang === 'en' ? 'Famous Phrases' : 'أشهر العبارات والكلمات'}</div>
          <div style="display: grid; gap: 0.75rem; margin-top: 0.5rem;">
            ${phrases.map(p => `
              <div style="background: #FAF6EE; padding: 0.75rem; border-radius: 8px; border-right: 4px solid #C5A059;">
                <span style="font-weight: 800; color: #0C3B2E; font-size: 1.1rem;">"${p.word}"</span>: 
                <span style="color: #5C6B64;">${p.meaning}</span>
              </div>
            `).join('')}
          </div>
        </div>
      `;
    }

    const location = lang === 'en' ? (item.location_en || item.location) : item.location;
    if (location) {
      dynamicBlocks += `
        <div>
          <div class="detail-block-title">📍 ${lang === 'en' ? 'Location' : 'الموقع والمكان'}</div>
          <div class="detail-block-text">${location}</div>
        </div>
      `;
    }

    const lessons = lang === 'en' ? (item.lessons_en || item.lessons) : item.lessons;
    if (lessons) {
      dynamicBlocks += `
        <div>
          <div class="detail-block-title">📖 ${lang === 'en' ? 'Cultural Value' : 'العبر والقيمة التراثية'}</div>
          <div class="detail-block-text">${lessons}</div>
        </div>
      `;
    }

    modalContentBox.innerHTML = `
      <button class="btn-close-modal" onclick="MaatherCulture.closeModal()">✕</button>
      ${mediaHTML}
      <div class="modal-body-content">
        <span class="modal-category-badge">${category} — ${cityName || ''}</span>
        <h2 class="modal-item-title">${name}</h2>

        <div class="modal-item-story">
          ${storyText}
        </div>

        ${dynamicBlocks ? `<div class="modal-details-grid">${dynamicBlocks}</div>` : ''}

        <div class="modal-verification-footer">
          <div class="source-badge">
            <span style="font-size: 1.2rem;">✓</span>
            <span>${sourceText ? `${lang === 'en' ? 'Verified — Source: ' : 'محتوى موثق — المصدر: '}${sourceText}` : (lang === 'en' ? 'Under Verification' : 'قيد التوثيق')}</span>
          </div>
          <button class="btn-primary-explore" style="font-size: 0.95rem; padding: 0.6rem 1.25rem;" onclick="MaatherCulture.closeModal()">
            ${lang === 'en' ? 'Close Window' : 'إغلاق النافذة'}
          </button>
        </div>
      </div>
    `;
  }

  function closeModal() {
    if (modalOverlay) modalOverlay.classList.remove('active');
  }

  return {
    init,
    openModal,
    closeModal
  };
})();

document.addEventListener('DOMContentLoaded', MaatherCulture.init);
