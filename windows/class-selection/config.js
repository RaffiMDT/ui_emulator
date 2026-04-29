export default {
  id: 'class-selection',
  title: 'Class Selection',
  defaultPosition: { x: 500, y: 200, width: 660, height: 420 },
  defaultOpen: true,
  dragHandle: '.class-sel-header',
  resizable: {
    enabled: false
  },
  exports: [
    { selector: '[data-export="class-selection-full"]', name: 'full', label: 'Full Window' },
  ],
  init(container) {
    const closeAction = () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('class-selection'));
    };

    container.querySelector('.close-btn')?.addEventListener('click', closeAction);
    container.querySelector('.cancel-btn')?.addEventListener('click', closeAction);
    container.querySelector('.create-btn')?.addEventListener('click', closeAction);
  },
};
