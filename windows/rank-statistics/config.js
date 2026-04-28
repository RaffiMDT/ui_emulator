export default {
  id: 'rank-statistics',
  title: 'Top Statistics Ranking',
  defaultPosition: { x: 100, y: 100, width: 800, height: 600 },
  defaultOpen: false,
  dragHandle: '.rank-header',
  resizable: {
    enabled: true,
    handles: ['se'],
    minWidth: 600, minHeight: 400,
    maxWidth: 1200, maxHeight: 1000,
  },
  exports: [
    { selector: '[data-export="rank-full"]', name: 'rank-full', label: 'Full Ranking Window' },
  ],
  init(container) {
    container.querySelector('.rank-close')?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('rank-statistics'));
    });
  },
};
