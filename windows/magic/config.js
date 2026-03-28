export default {
  id: 'magic',
  title: 'Magic',
  defaultPosition: { x: 1060, y: 160, width: 320, height: 420 },
  defaultOpen: true,
  dragHandle: '.mgc-header',
  resizable: {
    enabled: true,
    handles: ['se'],
    minWidth: 280,
    minHeight: 300,
    maxWidth: 480,
    maxHeight: 650,
  },
  exports: [
    { selector: '[data-export="mgc-full"]', name: 'full', label: 'Full Magic Window' },
    { selector: '[data-export="mgc-header"]', name: 'header', label: 'Header Bar' },
    { selector: '[data-export="mgc-title"]', name: 'title', label: 'Title Text' },
    { selector: '[data-export="mgc-dots"]', name: 'dots', label: 'Color Dots' },
    { selector: '[data-export="mgc-close"]', name: 'close', label: 'Close Button' },
    { selector: '[data-export="mgc-cats"]', name: 'cats', label: 'Category Tabs' },
    { selector: '[data-export="mgc-list"]', name: 'list', label: 'Skill List' },
  ],
  init(container) {
    // Color-circle tab switching
    const dots = container.querySelectorAll('.mgc-dot');
    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        dots.forEach(d => d.classList.remove('active'));
        dot.classList.add('active');
      });
    });

    // Category header switching
    const cats = container.querySelectorAll('.mgc-cat');
    cats.forEach(cat => {
      cat.addEventListener('click', () => {
        cats.forEach(c => c.classList.remove('active'));
        cat.classList.add('active');
      });
    });

    container.querySelector('.mgc-close')?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('magic'));
    });
  },
};
