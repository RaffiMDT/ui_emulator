export default {
  id: 'inventory',
  title: 'Inventory',
  defaultPosition: { x: 500, y: 130, width: 860, height: 720 },
  defaultOpen: false,
  dragHandle: '.inv-header',
  resizable: {
    enabled: true,
    handles: ['se', 's', 'e'],
    minWidth: 800,
    minHeight: 600,
    maxWidth: 1200,
    maxHeight: 1000,
  },
  exports: [
    { selector: '[data-export="inv-full"]', name: 'full', label: 'Full Inventory' },
    { selector: '[data-export="inv-header"]', name: 'header', label: 'Title Bar' },
    { selector: '[data-export="inv-title"]', name: 'title', label: 'Title Text' },
    { selector: '[data-export="inv-close"]', name: 'close', label: 'Close Button' },
    { selector: '[data-export="inv-toolbar"]', name: 'toolbar', label: 'Toolbar' },
    { selector: '[data-export="inv-search"]', name: 'search', label: 'Search Field' },
    { selector: '[data-export="inv-grid"]', name: 'grid', label: 'Item Grid' },
    { selector: '[data-export="inv-footer"]', name: 'footer', label: 'Footer Bar' },
  ],
  init(container) {
    const grid = container.querySelector('.inv-grid');
    if (!grid) return;

    // Based on the detailed description, 10 columns x 8 rows = 80 cells
    // First 60 fully filled. Row 7 (61-70) partially filled. Row 8 (71-80) empty.

    // We will use emojis to simulate items
    const items = [
      // Row 1: Weapons/Armor
      { icon: '🗡️', rare: '' }, { icon: '🛡️', rare: 'rare-orange' }, { icon: '🏹', rare: '' }, { icon: '🪄', rare: '' }, { icon: '⚔️', rare: 'rare-red' }, { icon: '🪓', rare: '' }, { icon: '🪃', rare: '' }, { icon: '🔪', rare: '' }, { icon: '🩸', rare: '' }, { icon: '⚒️', rare: 'rare-orange' },
      // Row 2: Armor/Helmets/Accessories
      { icon: '🪖', rare: '' }, { icon: '🧥', rare: '' }, { icon: '🧤', rare: '' }, { icon: '👢', rare: '' }, { icon: '💍', rare: 'rare-orange' }, { icon: '📿', rare: '' }, { icon: '👑', rare: 'rare-red' }, { icon: '💀', rare: '' }, { icon: '👹', rare: '' }, { icon: '💎', rare: 'rare-orange' },
      // Row 3: Containers/More accessories
      { icon: '📦', rare: '' }, { icon: '🧰', rare: '' }, { icon: '🏺', rare: '' }, { icon: '🧿', rare: '' }, { icon: '🔮', rare: 'rare-orange' }, { icon: '🪙', rare: '' }, { icon: '🔑', rare: '' }, { icon: '📜', rare: '' }, { icon: '✉️', rare: '' }, { icon: '🏮', rare: '' },
      // Row 4: Runes/Scrolls/Books
      { icon: '🟧', rare: 'rare-orange', count: 5 }, { icon: '🟥', rare: 'rare-red', count: 2 }, { icon: '📘', rare: '' }, { icon: '📗', rare: '' }, { icon: '📕', rare: '' }, { icon: '📓', rare: '' }, { icon: '🪨', rare: '' }, { icon: '🧱', rare: '' }, { icon: '⚙️', rare: '' }, { icon: '🔩', rare: '' },
      // Row 5: Blue Mana/Stamina Potions
      { icon: '🧪', rare: '', count: 200 }, { icon: '🧪', rare: '', count: 137 }, { icon: '🧪', rare: '', count: 99 }, { icon: '🧴', rare: '', count: 50 }, { icon: '🧴', rare: '', count: 42 }, { icon: '💧', rare: '', count: 10 }, { icon: '🧊', rare: '', count: 5 }, { icon: '🥣', rare: '', count: 1 }, { icon: '🍵', rare: '', count: 3 }, { icon: '☕', rare: '', count: 8 },
      // Row 6: Red Health Potions / Food / Ingredients
      { icon: '🍷', rare: '', count: 200 }, { icon: '🍷', rare: '', count: 150 }, { icon: '🍎', rare: '', count: 12 }, { icon: '🍗', rare: '', count: 5 }, { icon: '🥩', rare: '', count: 3 }, { icon: '🍖', rare: '', count: 2 }, { icon: '🍄', rare: '', count: 15 }, { icon: '🌿', rare: '', count: 119 }, { icon: '🍃', rare: '', count: 80 }, { icon: '🌺', rare: '', count: 25 },
      // Row 7: Partial
      { icon: '🪻', rare: 'rare-orange', count: 1 }, { icon: '🍗', rare: '', count: 2 }, { icon: '🟣', rare: '', count: 1 }, null, null, null, null, null, null, null,
      // Row 8: Empty
      null, null, null, null, null, null, null, null, null, null,
    ];

    grid.innerHTML = '';

    // Always render 80 cells to match the exact 10x8 requirement
    for (let i = 0; i < 80; i++) {
      const cell = document.createElement('div');

      const item = items[i];
      if (item) {
        cell.className = `inv-cell ${item.rare}`;
        cell.innerHTML = `
          ${item.icon}
          ${item.count ? `<span class="inv-item-count">${item.count}</span>` : ''}
        `;
      } else {
        cell.className = 'inv-cell empty';
      }
      grid.appendChild(cell);
    }

    // Bind close button
    container.querySelector('.inv-close')?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('inventory'));
    });
  },
};
