export default {
  id: 'character-rf2',
  title: 'Character (RF2)',
  defaultPosition: { x: 300, y: 50, width: 900, height: 750 },
  defaultOpen: false,
  dragHandle: '.char2-header',
  resizable: {
    enabled: true,
    handles: ['se', 's', 'e'],
    minWidth: 700,
    minHeight: 600,
    maxWidth: 1200,
    maxHeight: 1000,
  },
  exports: [
    { selector: '[data-export="char2-full"]', name: 'full', label: 'Full Character' },
  ],
  init(container) {
    container.querySelector('.char2-close')?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('character-rf2'));
    });
  },
};
