export default {
  id: 'inventory',
  title: 'Inventory',
  defaultPosition: { x: 450, y: 100, width: 620, height: 560 },
  defaultOpen: false,
  dragHandle: '.inv-top-panel',
  resizable: {
    enabled: true,
    handles: ['se', 's', 'e'],
    minWidth: 550,
    minHeight: 500,
    maxWidth: 800,
    maxHeight: 700,
  },
  exports: [
    { selector: '[data-export="inv-full"]', name: 'full', label: 'Full Inventory' },
    { selector: '[data-export="inv-header"]', name: 'header', label: 'Title Bar' },
    { selector: '[data-export="inv-title"]', name: 'title', label: 'Title Text' },
    { selector: '[data-export="inv-close"]', name: 'close', label: 'Close Button' },
    { selector: '[data-export="inv-search"]', name: 'search', label: 'Search Field' },
    { selector: '[data-export="inv-grid"]', name: 'grid', label: 'Item Grid' },
    { selector: '[data-export="inv-footer"]', name: 'footer', label: 'Footer Bar' },
    { selector: '[data-export="inv-count"]', name: 'count', label: 'Slot Count' },
    { selector: '[data-export="inv-gold"]', name: 'gold', label: 'Gold Amount' },
  ],
  init(container) {
    const grid = container.querySelector('.inv-grid');
    if (!grid) return;

    // Define mock items to fill the first 65 cells approximately like the image
    const items = [
      // Row 1 (Weapons & Armor)
      { icon: '⚔️', rare: '' }, { icon: '🛡️', rare: '' }, { icon: '🏹', rare: '' }, { icon: '🗡️', rare: '' }, { icon: '🛡️', rare: '' }, { icon: '⚔️', rare: '' }, { icon: '🏹', rare: '' }, { icon: '🛡️', rare: '' }, { icon: '🗡️', rare: '' }, { icon: '⚔️', rare: '' },
      // Row 2 (Helmets, rings, amulets)
      { icon: '🪖', rare: '' }, { icon: '💍', rare: '' }, { icon: '📿', rare: '' }, { icon: '🪖', rare: '' }, { icon: '💍', rare: '' }, { icon: '📿', rare: '' }, { icon: '🪖', rare: '' }, { icon: '💍', rare: '' }, { icon: '📿', rare: '' }, { icon: '🪖', rare: '' },
      // Row 3 (Skulls, masks, gems, containers)
      { icon: '💀', rare: '' }, { icon: '👺', rare: '' }, { icon: '💎', rare: '' }, { icon: '📦', rare: '' }, { icon: '💀', rare: '' }, { icon: '👺', rare: '' }, { icon: '💎', rare: '' }, { icon: '📦', rare: '' }, { icon: '💀', rare: '' }, { icon: '💎', rare: '' },
      // Row 4 (Scrolls, books, runestones)
      { icon: '📜', rare: '' }, { icon: '📚', rare: '' }, { icon: '🗿', rare: 'rare-orange' }, { icon: '🗿', rare: 'rare-red' }, { icon: '📜', rare: '' }, { icon: '📚', rare: '' }, { icon: '🗿', rare: 'rare-orange' }, { icon: '🗿', rare: 'rare-red' }, { icon: '📜', rare: '' }, { icon: '📚', rare: '' },
      // Row 5 (Blue Potions)
      { icon: '🧪', count: '137', rare: '' }, { icon: '🧪', count: '100', rare: '' }, { icon: '🧪', count: '50', rare: '' }, { icon: '🧪', count: '25', rare: '' }, { icon: '🧪', count: '10', rare: '' }, { icon: '🧪', count: '5', rare: '' }, { icon: '🧪', count: '2', rare: '' }, { icon: '🧪', count: '1', rare: '' }, { icon: '🧪', count: '200', rare: '' }, { icon: '🧪', count: '150', rare: '' },
      // Row 6 (Red Potions, Food, Rare Ingredients)
      { icon: '🩸', count: '200', rare: '' }, { icon: '🩸', count: '150', rare: '' }, { icon: '🍗', count: '119', rare: '' }, { icon: '🍗', count: '50', rare: '' }, { icon: '🌿', count: '100', rare: '' }, { icon: '🌿', count: '75', rare: '' }, { icon: '🍄', count: '50', rare: '' }, { icon: '🍄', count: '25', rare: '' }, { icon: '🩸', count: '10', rare: '' }, { icon: '🍗', count: '5', rare: '' },
      // Row 7 (Partial fill)
      { icon: '🔮', count: '1', rare: 'rare-purple' }, { icon: '🍗', count: '10', rare: '' }, { icon: '📜', count: '5', rare: '' }, { icon: '💎', count: '2', rare: '' }, { icon: '🗡️', count: '1', rare: '' }
    ];

    const totalCells = 80; // 10x8 grid

    for (let i = 0; i < totalCells; i++) {
      const cell = document.createElement('div');
      cell.className = 'inv-cell';

      if (i < items.length) {
        const item = items[i];
        cell.classList.add('has-item');
        if (item.rare) cell.classList.add(item.rare);

        const iconSpan = document.createElement('span');
        iconSpan.className = 'inv-item-icon';
        iconSpan.textContent = item.icon;
        cell.appendChild(iconSpan);

        if (item.count) {
          const countSpan = document.createElement('span');
          countSpan.className = 'inv-counter';
          countSpan.textContent = item.count;
          cell.appendChild(countSpan);
        }
      } else {
        cell.classList.add('empty');
      }

      grid.appendChild(cell);
    }

    container.querySelector('.inv-close')?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('inventory'));
    });
  },
};