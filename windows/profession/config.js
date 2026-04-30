export default {
  id: 'profession',
  title: 'Choose a Profession',
  defaultPosition: { x: 100, y: 100, width: 1000, height: 600 },
  defaultOpen: false,
  dragHandle: '.prof-header',
  resizable: {
    enabled: true,
    handles: ['se', 'e', 's'],
    minWidth: 900, minHeight: 500,
    maxWidth: 1600, maxHeight: 1000,
  },
  exports: [
    { selector: '[data-export="prof-full"]', name: 'full', label: 'Full Window' },
    { selector: '[data-export="prof-header"]', name: 'header', label: 'Header' },
    { selector: '[data-export="prof-title"]', name: 'title', label: 'Title Text' }
  ],
  init(container) {
    container.querySelector('.prof-btn-close')?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('profession'));
    });

    container.querySelector('.prof-btn-cancel')?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('profession'));
    });
  },
};