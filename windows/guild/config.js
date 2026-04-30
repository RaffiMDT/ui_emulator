const config = {
  id: 'guild',
  title: 'Guild Management',
  defaultPosition: { x: 200, y: 100, width: 800, height: 600 },
  defaultOpen: false,
  dragHandle: '.guild-header',
  resizable: {
    enabled: true,
    handles: ['se'],
    minWidth: 400, minHeight: 300,
    maxWidth: 1200, maxHeight: 900,
  },
  exports: [
    { selector: '.guild-container', name: 'guild-full', label: 'Full Guild Window' },
  ],
  init: (container) => {
    // 1. Tab switching logic
    const tabs = container.querySelectorAll('.guild-tab');
    const sections = container.querySelectorAll('.guild-section');

    tabs.forEach(tab => {
      tab.addEventListener('click', (e) => {
        // Remove active class from all tabs
        tabs.forEach(t => t.classList.remove('active'));
        e.currentTarget.classList.add('active');

        // Note: For now, we only implement the Main/Users content visually,
        // but this logic sets up the structure for full tab switching.
        const targetSection = e.currentTarget.dataset.tab;
        sections.forEach(sec => {
          if (sec.id === `guild-section-${targetSection}`) {
            sec.style.display = 'block';
          } else {
            sec.style.display = 'none';
          }
        });
      });
    });

    // 2. Mock row selection logic
    const rows = container.querySelectorAll('.guild-member-row');
    rows.forEach(row => {
      row.addEventListener('click', () => {
        rows.forEach(r => r.classList.remove('selected'));
        row.classList.add('selected');
      });
    });

    // Close button logic (optional but good practice if you add a close button)
    container.querySelector('.guild-close-btn')?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('guild'));
    });
  }
};

export default config;
