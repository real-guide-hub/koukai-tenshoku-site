(() => {
  'use strict';

  const quickNavList = document.getElementById('quick-nav-list');
  const servicesList = document.getElementById('services-list');

  function createEl(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text !== undefined && text !== null) el.textContent = text;
    return el;
  }

  function highlightCard(cardId) {
    const target = document.getElementById(cardId);
    if (!target) return;
    target.classList.add('is-highlighted');
    window.setTimeout(() => {
      target.classList.remove('is-highlighted');
    }, 1400);
  }

  function renderQuickNav(services) {
    quickNavList.textContent = '';

    services.forEach((service) => {
      const cardId = `service-${service.id}`;
      const btn = createEl('a', 'quick-nav-btn');
      btn.href = `#${cardId}`;

      const label = createEl('span', 'quick-nav-label', service.quick_nav_label || service.name);
      const arrow = createEl('span', 'quick-nav-arrow', '↓');
      arrow.setAttribute('aria-hidden', 'true');

      btn.appendChild(label);
      btn.appendChild(arrow);

      btn.addEventListener('click', (event) => {
        const target = document.getElementById(cardId);
        if (target) {
          event.preventDefault();
          target.scrollIntoView({ behavior: 'smooth', block: 'start' });
          highlightCard(cardId);
        }
      });

      quickNavList.appendChild(btn);
    });
  }

  function renderServices(services) {
    servicesList.textContent = '';

    if (!services.length) {
      servicesList.appendChild(createEl('p', 'error-text', '現在案内中のサービスはありません。'));
      return;
    }

    services.forEach((service) => {
      const card = createEl('article', 'service-card');
      card.id = `service-${service.id}`;

      if (service.badge) {
        card.appendChild(createEl('span', 'service-badge', service.badge));
      }

      card.appendChild(createEl('h3', 'service-name', service.name));

      if (service.subtitle) {
        card.appendChild(createEl('p', 'service-subtitle', service.subtitle));
      }

      if (Array.isArray(service.recommended_for) && service.recommended_for.length > 0) {
        const block = createEl('div', 'service-block');
        block.appendChild(createEl('p', 'service-block-title', 'こんな人におすすめ'));

        const ul = createEl('ul', 'recommend-list');
        service.recommended_for.forEach((point) => {
          const li = createEl('li', 'recommend-item');
          const icon = createEl('span', 'check-icon', '✓');
          icon.setAttribute('aria-hidden', 'true');
          const text = createEl('span', '', point);
          li.appendChild(icon);
          li.appendChild(text);
          ul.appendChild(li);
        });

        block.appendChild(ul);
        card.appendChild(block);
      }

      if (service.description) {
        card.appendChild(createEl('p', 'service-description', service.description));
      }

      if (service.note) {
        const noteEl = createEl('p', 'service-note');
        noteEl.appendChild(createEl('span', 'service-note-label', '利用の目安：'));
        noteEl.appendChild(createEl('span', '', service.note));
        card.appendChild(noteEl);
      }

      const cta = createEl('a', 'cta-button', `${service.cta_text || '公式サイトを見る'} →`);
      cta.href = service.url;
      cta.target = '_blank';
      cta.rel = 'noopener noreferrer nofollow sponsored';
      card.appendChild(cta);

      servicesList.appendChild(card);
    });
  }

  async function init() {
    try {
      const response = await fetch(`./data/services.json?v=${Date.now()}`, {
        cache: 'no-store'
      });
      if (!response.ok) {
        throw new Error(`HTTP ${response.status}`);
      }
      const data = await response.json();
      const activeServices = (Array.isArray(data) ? data : []).filter(
        (item) => item && item.enabled !== false
      );

      renderQuickNav(activeServices);
      renderServices(activeServices);
    } catch (error) {
      quickNavList.textContent = '';
      servicesList.textContent = '';
      servicesList.appendChild(
        createEl('p', 'error-text', 'サービス情報の読み込みに失敗しました。時間をおいて再度お試しください。')
      );
      console.error('Failed to load services.json:', error);
    }
  }

  document.addEventListener('DOMContentLoaded', init);
})();
