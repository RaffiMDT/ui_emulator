export default {
  id: 'character-management',
  title: 'Character',
  defaultPosition: { x: 300, y: 50, width: 440, height: 680 },
  defaultOpen: false,
  dragHandle: '.char-header',
  resizable: {
    enabled: true,
    handles: ['se', 's', 'e'],
    minWidth: 400, minHeight: 600,
    maxWidth: 600, maxHeight: 900,
  },
  exports: [
    { selector: '[data-export="char-full"]', name: 'char-full', label: 'Full Character Window' },
    { selector: '[data-export="char-stats"]', name: 'char-stats', label: 'Character Stats' },
  ],
  init(container) {
    container.querySelector('.char-close-btn')?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('character-management'));
    });
  },
};
