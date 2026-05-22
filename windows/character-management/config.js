export default {
  id: 'character-management',
  title: 'Character Management',
  defaultPosition: { x: 100, y: 50, width: 600, height: 800 },
  defaultOpen: false,
  dragHandle: '.cm-header',
  resizable: {
    enabled: true,
    handles: ['se', 'sw', 'ne', 'nw', 'n', 's', 'e', 'w'],
    minWidth: 400,
    minHeight: 600,
    maxWidth: 1200,
    maxHeight: 1200,
  },
  exports: [
    { selector: '[data-export="cm-full"]', name: 'full', label: 'Full Character Window' },
    { selector: '[data-export="cm-header"]', name: 'header', label: 'Header' },
    { selector: '[data-export="cm-body"]', name: 'body', label: 'Body Area' },
    { selector: '[data-export="cm-footer"]', name: 'footer', label: 'Footer Area' }
  ],
  init(container) {
    container.querySelector('.cm-close-btn')?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('character-management'));
    });
  },
};
