export default {
  id: 'character',
  title: 'Character',
  defaultPosition: { x: 390, y: 130, width: 400, height: 600 },
  defaultOpen: false,
  dragHandle: '.char-header',
  resizable: {
    enabled: true,
    handles: ['se', 's', 'e'],
    minWidth: 350,
    minHeight: 500,
    maxWidth: 600,
    maxHeight: 800,
  },
  exports: [
    { selector: '[data-export="char-full"]', name: 'full', label: 'Full Character' },
    { selector: '[data-export="char-header"]', name: 'header', label: 'Header Bar' },
    { selector: '[data-export="char-settings"]', name: 'settings', label: 'Settings Button' },
    { selector: '[data-export="char-title"]', name: 'title', label: 'Title Tab' },
    { selector: '[data-export="char-close"]', name: 'close', label: 'Close Button' },
    { selector: '[data-export="char-equip"]', name: 'equip', label: 'Equipment Area' },
    { selector: '[data-export="char-silhouette"]', name: 'silhouette', label: 'Silhouette' },
    { selector: '[data-export="char-footer"]', name: 'footer', label: 'Footer Area' },
    { selector: '[data-export="char-info"]', name: 'info', label: 'Character Info' },
    { selector: '[data-export="char-stats"]', name: 'stats', label: 'Stats Panel' },
    { selector: '[data-export="char-search"]', name: 'search', label: 'Search Button' }
  ],
  init(container) {
    container.querySelector('.char-close')?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('character'));
    });
  },
};
