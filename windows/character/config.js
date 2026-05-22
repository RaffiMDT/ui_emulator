export default {
  id: 'character',
  title: 'Character',
  defaultPosition: { x: 390, y: 50, width: 500, height: 780 },
  defaultOpen: false,
  dragHandle: '.char-header',
  resizable: {
    enabled: true,
    handles: ['se', 's', 'e'],
    minWidth: 400,
    minHeight: 600,
    maxWidth: 800,
    maxHeight: 1000,
  },
  exports: [
    { selector: '[data-export="char-full"]', name: 'full', label: 'Full Character' },
    { selector: '[data-export="char-header"]', name: 'header', label: 'Header Bar' },
    { selector: '[data-export="char-body"]', name: 'body', label: 'Character Body' },
    { selector: '[data-export="char-footer"]', name: 'footer', label: 'Footer Section' }
  ],
  init(container) {
    container.querySelector('.char-close')?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('character'));
    });
  },
};
