export default {
  id: 'quest',
  title: 'Quest',
  defaultPosition: { x: 200, y: 150, width: 480, height: 450 },
  defaultOpen: false,
  dragHandle: '.quest-header',
  resizable: {
    enabled: true,
    handles: ['se', 's', 'e'],
    minWidth: 400,
    minHeight: 300,
    maxWidth: 800,
    maxHeight: 700,
  },
  exports: [
    { selector: '[data-export="quest-full"]', name: 'full', label: 'Full Quest Window' },
    { selector: '[data-export="quest-header"]', name: 'header', label: 'Header Bar' },
    { selector: '[data-export="quest-content"]', name: 'content', label: 'Content Area' },
    { selector: '[data-export="quest-list"]', name: 'list', label: 'Quest List' },
    { selector: '[data-export="quest-details"]', name: 'details', label: 'Quest Details' },
  ],
  init(container) {
    container.querySelector('.quest-close-btn')?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('quest'));
    });
  },
};