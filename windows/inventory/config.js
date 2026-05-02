export default {
  id: 'inventory',
  title: 'Inventory',
  defaultPosition: { x: 580, y: 130, width: 600, height: 500 },
  defaultOpen: false,
  dragHandle: '.inv-header',
  resizable: {
    enabled: true,
    handles: ['se', 's', 'e'],
    minWidth: 400,
    minHeight: 300,
    maxWidth: 800,
    maxHeight: 700,
  },
  exports: [
    { selector: '[data-export="inv-full"]', name: 'full', label: 'Full Inventory' },
    { selector: '[data-export="inv-header"]', name: 'header', label: 'Title Bar' },
    { selector: '[data-export="inv-title"]', name: 'title', label: 'Title Text' },
    { selector: '[data-export="inv-close"]', name: 'close', label: 'Close Button' },
    { selector: '[data-export="inv-toolbar"]', name: 'toolbar', label: 'Toolbar Controls' },
    { selector: '[data-export="inv-search"]', name: 'search', label: 'Search Field' },
    { selector: '[data-export="inv-grid"]', name: 'grid', label: 'Item Grid' },
    { selector: '[data-export="inv-footer"]', name: 'footer', label: 'Footer Stats' },
    { selector: '[data-export="inv-right-panel"]', name: 'right-panel', label: 'Currencies & Actions' },
  ],
  init(container) {
    const grid = container.querySelector('.inv-grid');
    if (!grid) return;

    // Define exactly the items from the prompt to inject into the first 60 slots
    const mockItems = [
      { class: 'item-horned-mask', count: '', color: '' },
      { class: 'item-sword', count: '', color: '' },
      { class: 'item-bow', count: '', color: '' },
      { class: 'item-ghost-mask', count: '', color: '' },
      { class: 'item-red-stone', count: '22', color: 'stack-yellow' },
      { class: 'item-cyber-armor', count: '', color: '' },
      { class: 'item-cyber-core', count: '', color: '' },
      { class: 'item-gold-vial', count: '', color: '' },
      { class: 'item-blue-flask', count: '5', color: 'stack-white' },
      { class: 'item-mecha-parts', count: '', color: '' },
      { class: 'item-food', count: '10', color: 'stack-white' },
      { class: 'item-dark-stone', count: '200', color: 'stack-green' },
      { class: 'item-blue-glow', count: '99', color: 'stack-yellow' },
      { class: 'item-sword', count: '', color: '' },
      { class: 'item-cyber-core', count: '', color: '' },
      { class: 'item-horned-mask', count: '', color: '' },
      { class: 'item-gold-vial', count: '2', color: 'stack-white' },
      { class: 'item-blue-flask', count: '20', color: 'stack-green' },
      { class: 'item-mecha-parts', count: '50', color: 'stack-white' },
      { class: 'item-dark-stone', count: '200', color: 'stack-green' },
      // The rest of the first 60 filled randomly to visually complete the mockup
    ];

    // Generate 150 slot cells
    for (let i = 0; i < 150; i++) {
      const cell = document.createElement('div');
      cell.className = 'inv-cell';

      // Fill first 60 slots
      if (i < 60) {
        const itemIndex = i % mockItems.length; // cycle through mock items
        const item = mockItems[itemIndex];

        const iconDiv = document.createElement('div');
        iconDiv.className = `item-icon ${item.class}`;
        cell.appendChild(iconDiv);

        if (item.count) {
          const stackDiv = document.createElement('div');
          stackDiv.className = `inv-stack ${item.color}`;
          stackDiv.textContent = item.count;
          cell.appendChild(stackDiv);
        }
      }
      grid.appendChild(cell);
    }

    container.querySelector('.inv-close')?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('inventory'));
    });
  },
};
