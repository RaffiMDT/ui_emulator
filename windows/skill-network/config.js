export default {
  id: 'skill-network',
  title: 'Neural Skill Network',
  defaultPosition: { x: 100, y: 100, width: 1000, height: 600 },
  defaultOpen: false,
  dragHandle: '.skill-network-header',
  resizable: {
    enabled: true,
    handles: ['se'],
    minWidth: 800, minHeight: 500,
    maxWidth: 1600, maxHeight: 1000,
  },
  exports: [
    { selector: '[data-export="skill-network-full"]', name: 'skill-network-full', label: 'Full Skill Network UI' },
    { selector: '[data-export="character-profile"]', name: 'character-profile', label: 'Character Profile' },
    { selector: '[data-export="neural-tree"]', name: 'neural-tree', label: 'Neural Skill Tree' },
    { selector: '[data-export="skill-details"]', name: 'skill-details', label: 'Skill Details' }
  ],
  init(container) {
    container.querySelector('.close-btn')?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('skill-network'));
    });
  },
};
