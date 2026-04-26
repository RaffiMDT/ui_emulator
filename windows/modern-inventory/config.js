export default {
  id: 'modern-inventory',
  title: 'Modern Inventory',
  defaultPosition: { x: 500, y: 150, width: 380, height: 480 },
  defaultOpen: true,
  dragHandle: '.mi-header',
  resizable: {
    enabled: true,
    handles: ['se'],
    minWidth: 320,
    minHeight: 400,
    maxWidth: 600,
    maxHeight: 800,
  },
  exports: [
    { selector: '[data-export="mi-full"]', name: 'full', label: 'Full UI' },
    { selector: '[data-export="mi-grid"]', name: 'grid', label: 'Item Grid' },
    { selector: '[data-export="mi-footer"]', name: 'footer', label: 'Footer & Stats' },
  ],
  init(container) {
    const grid = container.querySelector('.mi-grid');
    const expandBtn = container.querySelector('.mi-expand-btn');
    const sortBtn = container.querySelector('.mi-sort-btn');
    const currentWeightEl = container.querySelector('#mi-current-weight');
    const maxWeightEl = container.querySelector('#mi-max-weight');
    const weightBarFill = container.querySelector('.mi-weight-bar-fill');

    let originalCapacity = 20;
    let lockedCapacity = 5;
    let currentCapacity = originalCapacity;
    let weightLimit = 500.0;
    let currentWeight = 124.5;

    const createCell = (index, type = 'normal') => {
      const cell = document.createElement('div');
      cell.className = 'mi-cell';
      if (type === 'locked') cell.classList.add('locked');
      if (type === 'expanded') cell.classList.add('expanded');

      // Randomly populate some items for visual effect
      if (type !== 'locked' && Math.random() > 0.7) {
        cell.classList.add('has-item');
      }

      return cell;
    };

    const renderGrid = () => {
      grid.innerHTML = '';
      // Original cells
      for (let i = 0; i < originalCapacity; i++) {
        grid.appendChild(createCell(i));
      }
      // Locked cells
      for (let i = 0; i < lockedCapacity; i++) {
        grid.appendChild(createCell(i + originalCapacity, 'locked'));
      }
      // Additional cells (from expansion)
      for (let i = 0; i < (currentCapacity - originalCapacity); i++) {
        grid.appendChild(createCell(i + originalCapacity + lockedCapacity, 'expanded'));
      }
    };

    const updateWeight = () => {
      currentWeightEl.textContent = currentWeight.toFixed(1);
      maxWeightEl.textContent = weightLimit.toFixed(1);
      const percentage = (currentWeight / weightLimit) * 100;
      weightBarFill.style.width = Math.min(percentage, 100) + '%';
    };

    // Expansion logic
    expandBtn?.addEventListener('click', () => {
      currentCapacity += 5;
      weightLimit += 50;
      renderGrid();
      updateWeight();
    });

    // Sort logic (just re-renders for now, which randomizes "items")
    sortBtn?.addEventListener('click', () => {
      renderGrid();
    });

    // Tab switching
    const tabs = container.querySelectorAll('.mi-tab');
    tabs.forEach(tab => {
      tab.addEventListener('click', () => {
        tabs.forEach(t => t.classList.remove('active'));
        tab.classList.add('active');
      });
    });

    // Close logic
    container.querySelector('.mi-close-btn')?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close('modern-inventory'));
    });

    // Initial render
    renderGrid();
    updateWeight();
  },
};
