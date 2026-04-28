export default {
  id: 'character-redesign',
  title: 'Character Redesign',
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
    { selector: '[data-export="char-detach"]', name: 'detach', label: 'Detach Button' },
    { selector: '[data-export="char-close"]', name: 'close', label: 'Close Button' },
    { selector: '[data-export="char-equip"]', name: 'equip', label: 'Equipment Area' },
    { selector: '[data-export="char-detailed-stats"]', name: 'detailed-stats', label: 'Detailed Stats Button' },
    { selector: '[data-export="char-stats"]', name: 'stats', label: 'Stats Panel' },
    { selector: '[data-export="char-stat-atk"]', name: 'stat-atk', label: 'Attack Stat' },
    { selector: '[data-export="char-stat-atk-power"]', name: 'stat-atk-power', label: 'Attack Power Stat' },
    { selector: '[data-export="char-stat-def-rating"]', name: 'stat-def-rating', label: 'Defense Rating Stat' },
    { selector: '[data-export="char-stat-crit-def"]', name: 'stat-crit-def', label: 'Critical Defense Stat' },
    { selector: '[data-export="char-stat-bonus-def"]', name: 'stat-bonus-def', label: 'Bonus Defense Stat' },
    { selector: '[data-export="char-stat-acc"]', name: 'stat-acc', label: 'Accuracy Stat' },
    { selector: '[data-export="char-stat-dodge"]', name: 'stat-dodge', label: 'Dodge Stat' },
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
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('character-redesign'));
    });
  },
};
