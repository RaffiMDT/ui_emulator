export default {
  id: 'rfo2-character',
  title: 'Character',
  defaultPosition: { x: 50, y: 50, width: 600, height: 750 },
  defaultOpen: false,
  dragHandle: '.rfo2-char-header',
  resizable: {
    enabled: true,
    handles: ['se', 'sw', 'ne', 'nw', 'e', 'w', 's', 'n'],
    minWidth: 400, minHeight: 500,
    maxWidth: 1000, maxHeight: 1200,
  },
  exports: [
    { selector: '[data-export="rfo2-char-full"]', name: 'rfo2-char-full', label: 'Full Character Interface' },
  ],
  init(container) {
    container.querySelector('.rfo2-char-close-btn')?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('rfo2-character'));
    });
  },
};
