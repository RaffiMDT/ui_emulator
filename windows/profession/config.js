export default {
  id: 'profession',
  title: 'Choose a Profession',
  defaultPosition: { x: 200, y: 150, width: 1100, height: 600 },
  defaultOpen: true,
  dragHandle: '.profession-header',
  resizable: {
    enabled: true,
    handles: ['se', 'sw', 'ne', 'nw', 'n', 's', 'e', 'w'],
    minWidth: 900,
    minHeight: 500,
    maxWidth: 1600,
    maxHeight: 1200,
  },
  exports: [
    { selector: '[data-export="profession-full"]', name: 'full', label: 'Full Window' },
  ],
  init(container) {
    container.querySelector('.profession-close-btn')?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('profession'));
    });

    // Wire up the cancel button to close the window as well
    container.querySelector('.btn-cancel')?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('profession'));
    });
  },
};
