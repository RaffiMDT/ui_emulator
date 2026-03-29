export default {
  id: 'bank',
  title: 'Bank',
  defaultPosition: { x: 580, y: 130, width: 340, height: 380 },
  defaultOpen: false,
  dragHandle: '.bank-header',
  resizable: {
    enabled: true,
    handles: ['se', 's', 'e'],
    minWidth: 260,
    minHeight: 280,
    maxWidth: 500,
    maxHeight: 600,
  },
  exports: [
    { selector: '[data-export="bank-full"]', name: 'full', label: 'Full Bank' },
    { selector: '[data-export="bank-header"]', name: 'header', label: 'Title Bar' },
    { selector: '[data-export="bank-title"]', name: 'title', label: 'Title Text' },
    { selector: '[data-export="bank-close"]', name: 'close', label: 'Close Button' },
    { selector: '[data-export="bank-toolbar"]', name: 'toolbar', label: 'Tabs & Search' },
    { selector: '[data-export="bank-tabs"]', name: 'tabs', label: 'Filter Tabs' },
    { selector: '[data-export="bank-search"]', name: 'search', label: 'Search Field' },
    { selector: '[data-export="bank-grid"]', name: 'grid', label: 'Item Grid' },
    { selector: '[data-export="bank-footer"]', name: 'footer', label: 'Footer Bar' },
    { selector: '[data-export="bank-count"]', name: 'count', label: 'Slot Count' },
    { selector: '[data-export="bank-gold"]', name: 'gold', label: 'Gold Amount' },
  ],
  init(container) {
    const grid = container.querySelector('.bank-grid');
    if (!grid) return;

    const cellTemplate = (hasItem) => {
      const c = document.createElement('div');
      c.className = 'bank-cell' + (hasItem ? ' has' : '');
      c.innerHTML = '<div class="bank-cell-inner"></div>';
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
          grid.appendChild(cellTemplate(i < 7));
        }
      } else if (total < current) {
        for (let i = current; i > total; i--) grid.removeChild(grid.lastElementChild);
      }

      // Update counter
      const counter = container.querySelector('.bank-count');
      if (counter) {
        const filled = grid.querySelectorAll('.bank-cell.has').length;
        counter.textContent = filled + '/' + total + ' SLOTS';
      }
    };

    const ro = new ResizeObserver(() => fillGrid());
    ro.observe(grid);
    fillGrid();

    // Tab switching
    const tabs = container.querySelectorAll('.bank-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
      });
    });

    container.querySelector('.bank-close')?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('bank'));
    });
  },
};
