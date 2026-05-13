export default {
  id: 'skill-tree',
  title: 'Skill Tree',
  defaultPosition: { x: 50, y: 50, width: 900, height: 600 },
  defaultOpen: false,
  dragHandle: '.skill-tree-header',
  resizable: {
    enabled: true,
    handles: ['se', 'sw', 'ne', 'nw', 'e', 'w', 's', 'n'],
    minWidth: 800, minHeight: 500,
    maxWidth: 1600, maxHeight: 1000,
  },
  exports: [
    { selector: '[data-export="skill-tree-full"]', name: 'skill-tree-full', label: 'Full Skill Tree' }
  ],
  init(container) {
    container.querySelector('.close-btn')?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('skill-tree'));
    });
  },
};
