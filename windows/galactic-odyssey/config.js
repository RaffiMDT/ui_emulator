/**
 * Window Config — Galactic Odyssey
 */
export default {
  /* ── Required ─────────────────────────────────────── */
  id: 'galactic-odyssey',           // Must match folder name and registry entry
  title: 'Galactic Odyssey',  // Display name in menus and panel

  /**
   * Default position and size on the 1920×1080 viewport.
   * Width/height are optional if CSS handles sizing.
   */
  defaultPosition: { x: 100, y: 50, width: 1100, height: 750 },
  defaultOpen: false,         // Whether visible on first load

  /**
   * CSS selector for the drag handle (relative to this window's container).
   * Can be any element: a header bar, an invisible zone, or the entire window.
   */
  dragHandle: '.window-header',

  /**
   * Resize configuration.
   * Set enabled: false if this window should not be resizable.
   */
  resizable: {
    enabled: true,
    handles: ['se'],           // 'n','s','e','w','ne','nw','se','sw'
    minWidth: 800,
    minHeight: 600,
    maxWidth: 1600,
    maxHeight: 1200,
  },

  /**
   * Elements that can be exported as individual PNGs.
   * Each entry maps a CSS selector (within this window) to an export name.
   */
  exports: [
    { selector: '[data-export="full"]', name: 'full', label: 'Full Window' },
  ],

  /**
   * Optional initialization function.
   * Called once after the window HTML is injected into the DOM.
   * Use for wiring interactive elements (tabs, buttons, etc.)
   *
   * @param {HTMLElement} container — the .rfo-window element
   */
  init(container) {
    container.querySelector('.window-close-btn')?.addEventListener('click', () => {
      import('../../js/core/window-manager.js').then(m => m.windowManager.close(this.id));
    });
  },
};
