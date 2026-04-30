export default {
  id: 'crt-terminal',
  title: 'Terminal',
  defaultPosition: { x: 150, y: 150, width: 800, height: 450 },
  defaultOpen: true,
  dragHandle: '.terminal-header',
  resizable: {
    enabled: true,
    handles: ['se', 'sw', 'ne', 'nw', 'n', 's', 'e', 'w'],
    minWidth: 400, minHeight: 300,
    maxWidth: 1600, maxHeight: 1000,
  },
  exports: [
    { selector: '[data-export="terminal-full"]', name: 'terminal-full', label: 'Full Terminal' }
  ],
  init(container) {
    const closeBtn = container.querySelector('.close-btn');
    if (closeBtn) {
      closeBtn.addEventListener('click', () => {
        import('../../js/core/window-manager.js').then(m => m.windowManager.close('crt-terminal'));
      });
    }
  }
};
