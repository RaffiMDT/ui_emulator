export default {
  id: 'character-details',
  title: 'Character Details',
  defaultPosition: { x: 740, y: 130, width: 300, height: 480 },
  defaultOpen: false,
  dragHandle: '.char-details-header',
  resizable: {
    enabled: true,
    handles: ['se', 's', 'e'],
    minWidth: 250,
    minHeight: 380,
    maxWidth: 400,
    maxHeight: 700,
  },
  exports: [
    { selector: '[data-export="char-details-full"]', name: 'full', label: 'Full Details' },
  ],
  init(container) {
    container.querySelector('.char-details-close')?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('character-details'));
    });
  },
};
