export default {
  id: 'magic',
  title: 'Magic',
  defaultPosition: { x: 1060, y: 160, width: 320, height: 420 },
  defaultOpen: true,
  dragHandle: '.magic-header',
  resizable: {
    enabled: true,
    handles: ['se'],
    minWidth: 280,
    minHeight: 300,
    maxWidth: 480,
    maxHeight: 650,
  },
  exports: [
    { selector: '[data-export="magic-full"]', name: 'full', label: 'Full Magic' },
  ],
  init(container) {
    // Color-circle tab switching (5 circles)
    const dots = container.querySelectorAll('.magic-dot');
    dots.forEach(dot => {
      dot.addEventListener('click', () => {
        dots.forEach(d => d.classList.remove('active'));
        dot.classList.add('active');
      });
    });

    // Category header switching (4 categories)
    const cats = container.querySelectorAll('.magic-cat');
    cats.forEach(cat => {
      cat.addEventListener('click', () => {
        cats.forEach(c => c.classList.remove('active'));
        cat.classList.add('active');
      });
    });

    container.querySelector('.magic-close')?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('magic'));
    });
  },
};
