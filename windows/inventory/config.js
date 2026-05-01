/**
 * Inventory Window Configuration
 * Implements a static 6x10 item grid populated with visual placeholders
 */
const config = {
  id: 'inventory',
  title: 'Inventory',
  defaultPosition: { x: 580, y: 130, width: 650, height: 480 },
  defaultOpen: false,
  dragHandle: '.title-bar',
  resizable: {
    enabled: false
  },
  exports: [
    { selector: '.inventory-wrapper', name: 'full', label: 'Full Inventory' },
    { selector: '.title-bar', name: 'header', label: 'Title Bar' },
    { selector: '.title-text', name: 'title', label: 'Title Text' },
    { selector: '.close-btn', name: 'close', label: 'Close Button' },
    { selector: '.control-bar', name: 'toolbar', label: 'Control Bar' },
    { selector: '.tab-bar', name: 'tabs', label: 'Tabs' },
    { selector: '.search-input', name: 'search', label: 'Search Field' },
    { selector: '.grid-container', name: 'grid', label: 'Item Grid' },
    { selector: '.currency-row', name: 'currencies', label: 'Currencies' },
    { selector: '.weight-container', name: 'weight', label: 'Weight Bar' },
    { selector: '.action-footer', name: 'actions', label: 'Action Buttons' },
  ],

  // Optional lifecycle hooks
  onOpen: (container) => {
      console.log('Inventory window opened', container);
  },

  onClose: (container) => {
      console.log('Inventory window closed', container);
  },

  init: (container) => {
      console.log('Inventory window initialized', container);

      // Populate the 60-slot grid
      const itemGrid = container.querySelector('[data-export="itemGrid"]');
      if (itemGrid) {
          // Clear any existing content
          itemGrid.innerHTML = '';

          // Create 60 slots (6 rows x 10 columns)
          for (let i = 0; i < 60; i++) {
              const slot = document.createElement('div');
              slot.className = 'grid-slot';

              // Add illustrative items to some slots (about 70% full)
              if (Math.random() > 0.3) {
                  const itemClass = getRandomItemClass();
                  const rarityClass = getRandomRarityClass();
                  const count = Math.random() > 0.5 ? Math.floor(Math.random() * 99) + 1 : '';

                  if (rarityClass) {
                      slot.classList.add(rarityClass);
                  }

                  const icon = document.createElement('div');
                  icon.className = `item-icon ${itemClass}`;
                  slot.appendChild(icon);

                  if (count) {
                      const countEl = document.createElement('div');
                      countEl.className = 'item-count';
                      countEl.textContent = count;
                      slot.appendChild(countEl);
                  }
              }

              itemGrid.appendChild(slot);
          }
      }

      // Tab switching logic
      const tabs = container.querySelectorAll('.tab-btn');
      tabs.forEach(tab => {
          tab.addEventListener('click', () => {
              tabs.forEach(t => t.classList.remove('active'));
              tab.classList.add('active');
          });
      });

      // Wire up close button manually (core framework typically handles data-export="closeBtn", but good practice)
      const closeBtn = container.querySelector('[data-export="closeBtn"]');
      if (closeBtn) {
          closeBtn.addEventListener('click', () => {
              import('../../js/core/window-manager.js').then(m => {
                  m.windowManager.close('inventory');
              });
          });
      }
  }
};

// Helper functions for illustrative items
function getRandomItemClass() {
  const classes = ['item-crystal', 'item-ore', 'item-armor', 'item-potion-red', 'item-potion-blue'];
  return classes[Math.floor(Math.random() * classes.length)];
}

function getRandomRarityClass() {
  const rand = Math.random();
  if (rand > 0.9) return 'rarity-legendary';
  if (rand > 0.7) return 'rarity-epic';
  if (rand > 0.4) return 'rarity-rare';
  return ''; // common
}

export default config;
