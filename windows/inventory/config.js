export default {
  id: 'inventory',
  title: 'Inventory',
  defaultPosition: { x: 500, y: 100, width: 440, height: 580 },
  defaultOpen: false,
  dragHandle: '.inv-header',
  resizable: {
    enabled: true,
    handles: ['se', 's', 'e'],
    minWidth: 380,
    minHeight: 400,
    maxWidth: 700,
    maxHeight: 800,
  },
  exports: [
    { selector: '[data-export="inv-full"]', name: 'full', label: 'Full Inventory' },
    { selector: '[data-export="inv-header"]', name: 'header', label: 'Title Bar' },
    { selector: '[data-export="inv-title"]', name: 'title', label: 'Title Text' },
    { selector: '[data-export="inv-close"]', name: 'close', label: 'Close Button' },
    { selector: '[data-export="inv-toolbar"]', name: 'toolbar', label: 'Tabs & Search' },
    { selector: '[data-export="inv-grid"]', name: 'grid', label: 'Item Grid' },
    { selector: '[data-export="inv-currency"]', name: 'currency', label: 'Currency Panel' },
    { selector: '[data-export="inv-footer"]', name: 'footer', label: 'Footer Bar' },
    { selector: '[data-export="inv-stats"]', name: 'stats', label: 'Stats Panel' },
    { selector: '[data-export="inv-buttons"]', name: 'buttons', label: 'Bottom Buttons' },
  ],
  init(container) {
    const grid = container.querySelector('.inv-grid-content');
    if (!grid) return;

    // Hardcode some example items that match the user request
    const exampleItems = [
      { id: 'mask-horned', label: '', count: '', icon: '👹' }, // Placeholder icons since we don't have images
      { id: 'sword', label: '', count: '', icon: '🗡️' },
      { id: 'bow', label: '', count: '', icon: '🏹' },
      { id: 'ghost-mask', label: '', count: '', icon: '👻' },
      { id: 'red-stone', label: '', count: '', icon: '💎' },
      { id: 'cyber-armor', label: '', count: '', icon: '🛡️' },
      { id: 'vials', label: '', count: '200', color: '#00ff00', icon: '🧪' },
      { id: 'blue-potion', label: '', count: '22', color: '#ffff00', icon: '🫙' },
      { id: 'mecha-parts', label: '', count: '', icon: '⚙️' },
      { id: 'food-dish', label: '', count: '', icon: '🍲' },
      { id: 'dark-stone', label: '', count: '', icon: '🌑' },
      { id: 'blue-glow', label: '', count: '', icon: '✨' },
    ];

    const cellTemplate = (item, isFilled) => {
      const c = document.createElement('div');
      c.className = 'inv-cell' + (isFilled ? ' has-item' : '');

      let innerHTML = '<div class="inv-cell-inner"></div>';

      if (isFilled && item) {
        let countHtml = '';
        if (item.count) {
          countHtml = `<span class="inv-item-count" style="color: ${item.color || '#fff'}">${item.count}</span>`;
        }

        innerHTML = `
          <div class="inv-cell-inner">
            <span class="inv-item-icon">${item.icon || ''}</span>
            ${countHtml}
          </div>
        `;
      }

      c.innerHTML = innerHTML;
      return c;
    };

    const fillGrid = () => {
      const w = grid.clientWidth;
      const h = grid.clientHeight;
      const cellW = 42, cellH = 42, gap = 4;
      const cols = Math.floor((w + gap) / (cellW + gap)) || 1;
      const rows = Math.floor((h + gap) / (cellH + gap)) || 1;
      const total = cols * rows;
      const current = grid.children.length;

      if (total > current) {
        for (let i = current; i < total; i++) {
          const item = i < exampleItems.length ? exampleItems[i] : null;
          grid.appendChild(cellTemplate(item, i < exampleItems.length));
        }
      } else if (total < current) {
        for (let i = current; i > total; i--) grid.removeChild(grid.lastElementChild);
      }
    };

    const ro = new ResizeObserver(() => fillGrid());
    ro.observe(grid);
    fillGrid();

    // Tab switching
    const tabs = container.querySelectorAll('.inv-filter-btn, .inv-sort-btn');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
      });
    });

    container.querySelector('.inv-close')?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('inventory'));
    });
  },
};
