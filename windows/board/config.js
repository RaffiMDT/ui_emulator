export default {
  id: 'board',
  title: 'Board',
  defaultPosition: { x: 20, y: 20, width: 450, height: 250 },
  defaultOpen: true,
  dragHandle: '.board-header',
  resizable: {
    enabled: false,
    handles: [],
    minWidth: 400,
    minHeight: 180,
  },
  exports: [
    { selector: '[data-export="board-full"]', name: 'board-full', label: 'Full Board' },
    { selector: '[data-export="board-header"]', name: 'board-header', label: 'Board Header' },
    { selector: '[data-export="board-bars"]', name: 'board-bars', label: 'Board Bars' },
  ],
  init(container) {
    const rfIcon = container.querySelector('.board-icon-rf');
    const barsContainer = container.querySelector('.board-bars-container');

    if (rfIcon && barsContainer) {
      rfIcon.addEventListener('click', () => {
        barsContainer.classList.toggle('hidden');
      });
    }
  },
};
