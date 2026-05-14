export default {
  id: 'skill-tree',
  title: 'SYSTEM PROTOCOLS: SKILL NETWORKS',
  dragHandle: '.skill-tree-header',
  defaultPosition: { x: 50, y: 50, width: 1200, height: 700 },
  defaultOpen: false,
  resizable: {
    enabled: true,
    handles: ['se', 'sw', 'ne', 'nw', 'e', 'w', 's', 'n'],
    minWidth: 800, minHeight: 600,
    maxWidth: 1800, maxHeight: 1000,
  },
  exports: [
    { selector: '[data-export="skill-tree-full"]', name: 'skill-tree-full', label: 'Full Skill Tree Window' },
    { selector: '[data-export="skill-tree-content"]', name: 'skill-tree-content', label: 'Skill Tree Content' },
  ],
  init(container) {
    // Optional interactive logic
    container.querySelector('.close-btn')?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('skill-tree'));
    });
  },
};
