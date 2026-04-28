export default {
  id: 'character',
  title: 'Character',
  defaultPosition: { x: 390, y: 130, width: 340, height: 480 },
  defaultOpen: false,
  dragHandle: '.char-header',
  resizable: {
    enabled: true,
    handles: ['se', 's', 'e'],
    minWidth: 300,
    minHeight: 380,
    maxWidth: 500,
    maxHeight: 700,
  },
  exports: [
    { selector: '[data-export="char-full"]', name: 'full', label: 'Full Character' },
    { selector: '[data-export="char-header"]', name: 'header', label: 'Header Bar' },
    { selector: '[data-export="char-title"]', name: 'title', label: 'Title Text' },
    { selector: '[data-export="char-tabs"]', name: 'tabs', label: 'Tab Row' },
    { selector: '[data-export="char-close"]', name: 'close', label: 'Close Button' },
    { selector: '[data-export="char-equip"]', name: 'equip', label: 'Equipment Area' },
    { selector: '[data-export="char-silhouette"]', name: 'silhouette', label: 'Silhouette' },
    { selector: '[data-export="char-stats"]', name: 'stats', label: 'Stats Panel' },
    { selector: '[data-export="char-stat-atk"]', name: 'stat-atk', label: 'Attack Stat' },
    { selector: '[data-export="char-stat-defense"]', name: 'stat-defense', label: 'Defense Stat' },
    { selector: '[data-export="char-stat-def"]', name: 'stat-def', label: 'DEF Stat' },
    { selector: '[data-export="char-stat-dodge"]', name: 'stat-dodge', label: 'Dodge Stat' },
    { selector: '[data-export="char-mastery"]', name: 'mastery', label: 'Resource Bars' },
    { selector: '[data-export="char-resource-hp"]', name: 'resource-hp', label: 'HP Bar' },
    { selector: '[data-export="char-resource-fp"]', name: 'resource-fp', label: 'FP Bar' },
    { selector: '[data-export="char-resource-sp"]', name: 'resource-sp', label: 'SP Bar' },
    { selector: '[data-export="char-resource-def"]', name: 'resource-def', label: 'DEF Bar' },
  ],
  init(container) {
    // Tab switching
    const tabs = container.querySelectorAll('.char-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
      });
    });

    container.querySelector('.char-close')?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('character'));
    });

    // Open detailed stats
    const openStatsBtn = container.querySelector('.char-btn-open-stats');
    openStatsBtn?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => {
        const statsOpen = m.windowManager.isOpen('character-stats');
        if (statsOpen) {
          m.windowManager.close('character-stats');
        } else {
          m.windowManager.open('character-stats');
        }
      });
    });

    // Sync button state
    const syncBtnState = (e) => {
      if (!openStatsBtn) return;
      if (e.detail.id === 'character-stats') {
        if (e.type === 'window:opened') openStatsBtn.classList.add('active');
        if (e.type === 'window:closed') openStatsBtn.classList.remove('active');
      }
    };
    window.addEventListener('window:opened', syncBtnState);
    window.addEventListener('window:closed', syncBtnState);

    // Initial check
    import('../../js/core/window-manager.js').then(m => {
      if (openStatsBtn && m.windowManager.isOpen('character-stats')) {
        openStatsBtn.classList.add('active');
      }
    });
  },
};
