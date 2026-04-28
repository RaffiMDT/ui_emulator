export default {
  id: 'character-stats',
  title: 'Character Stats',
  defaultPosition: { x: 740, y: 130, width: 300, height: 480 },
  defaultOpen: false,
  dragHandle: '.stats-header',
  resizable: {
    enabled: true,
    handles: ['se', 's', 'e'],
    minWidth: 260,
    minHeight: 380,
    maxWidth: 400,
    maxHeight: 700,
  },
  exports: [
    { selector: '[data-export="stats-full"]', name: 'full', label: 'Full Stats Window' },
  ],
  init(container) {
    container.querySelector('.stats-close')?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('character-stats'));
    });
  },
};
