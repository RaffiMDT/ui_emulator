export default {
  id: 'skill-bar',
  title: 'Skill Bar',
  defaultPosition: { x: 650, y: 550, width: 680, height: 260 },
  defaultOpen: true,
  dragHandle: '.sb-sidebar',
  resizable: { enabled: false },
  exports: [
    { selector: '[data-export="sb-full"]', name: 'full', label: 'Full Skill Bar' },
    { selector: '[data-export="sb-sidebar"]', name: 'sidebar', label: 'Controls' },
  ],
  init(container) {
    const mainArea = container.querySelector('.sb-main-area');
    const grids = container.querySelectorAll('.sb-grid');

    const allKeys = [
      ['F1','F2','F3','F4','F5','F6','F7','F8','F9','F10','F11','F12'],
      ['1','2','3','4','5','6','7','8','9','0','Q','W'],
      ['E','R','T','Y','U','I','O','P','A','S','D','F'],
      ['G','H','J','K','L','Z','X','C','V','B','N','M'],
      ['','','','','','','','','','','','']
    ];

    const slotTemplate = (key) => {
      const s = document.createElement('div');
      s.className = 'sb-slot';
      s.innerHTML = `
        <div class="sb-slot-inner"></div>
        <div class="sb-dot"></div>
        <span class="sb-label">${key}</span>
      `;
      return s;
    };

    // Initialize grids
    grids.forEach((grid, rowIdx) => {
      grid.innerHTML = '';
      allKeys[rowIdx].forEach(key => {
        grid.appendChild(slotTemplate(key));
      });
    });

    // Mode Toggling
    let manageMode = false;
    let bindMode = false;

    const manageBtn = container.querySelector('.sb-mode-manage');
    const bindBtn = container.querySelector('.sb-mode-bind');
    const lockBtn = container.querySelector('.sb-lock');

    const sbContainer = container.querySelector('.sb-container');

    manageBtn?.addEventListener('click', () => {
      manageMode = !manageMode;
      if (sbContainer) sbContainer.dataset.modeManage = manageMode;
      manageBtn.classList.toggle('active', manageMode);
      if (manageMode) {
        isLocked = false;
        if (sbContainer) sbContainer.dataset.locked = false;
        lockBtn?.classList.remove('active');
      }
    });

    bindBtn?.addEventListener('click', () => {
      bindMode = !bindMode;
      if (sbContainer) sbContainer.dataset.modeBind = bindMode;
      bindBtn.classList.toggle('active', bindMode);
    });

    let isLocked = false;
    lockBtn?.addEventListener('click', () => {
      isLocked = !isLocked;
      if (sbContainer) sbContainer.dataset.locked = isLocked;
      lockBtn.classList.toggle('active', isLocked);
      if (isLocked) {
        manageMode = false;
        if (sbContainer) sbContainer.dataset.modeManage = false;
        manageBtn?.classList.remove('active');
      }
    });

    // Swapping Logic
    container.addEventListener('click', (e) => {
      const upBtn = e.target.closest('.sb-swap-up');
      const downBtn = e.target.closest('.sb-swap-down');

      if (upBtn || downBtn) {
        const row = (upBtn || downBtn).closest('.sb-row');
        if (upBtn && row.previousElementSibling) {
          mainArea.insertBefore(row, row.previousElementSibling);
        } else if (downBtn && row.nextElementSibling) {
          mainArea.insertBefore(row.nextElementSibling, row);
        }
      }
    });

    // Row Detachment (Independent Moving)
    let activeRow = null;
    let startX, startY, origX, origY;

    container.addEventListener('pointerdown', (e) => {
      const handle = e.target.closest('.sb-row-handle');
      if (!handle || !manageMode) return;

      activeRow = handle.closest('.sb-row');
      activeRow.classList.add('detached');

      const rect = activeRow.getBoundingClientRect();
      const parentRect = mainArea.getBoundingClientRect();

      // If not already positioned absolutely by us, get its current relative offset
      if (!activeRow.style.left) {
        activeRow.style.left = (rect.left - parentRect.left) + 'px';
        activeRow.style.top = (rect.top - parentRect.top) + 'px';
      }

      startX = e.clientX;
      startY = e.clientY;
      origX = parseFloat(activeRow.style.left);
      origY = parseFloat(activeRow.style.top);

      handle.setPointerCapture(e.pointerId);
      e.preventDefault();
      e.stopPropagation();
    });

    container.addEventListener('pointermove', (e) => {
      if (!activeRow) return;

      const dx = e.clientX - startX;
      const dy = e.clientY - startY;

      activeRow.style.left = (origX + dx) + 'px';
      activeRow.style.top = (origY + dy) + 'px';
    });

    const stopDragging = (e) => {
      if (!activeRow) return;
      const handle = e.target.closest('.sb-row-handle');
      if (handle) handle.releasePointerCapture(e.pointerId);
      activeRow = null;
    };

    container.addEventListener('pointerup', stopDragging);
    container.addEventListener('pointercancel', stopDragging);
  },
};
