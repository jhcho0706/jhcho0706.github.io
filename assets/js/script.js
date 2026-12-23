'use strict';

(function () {
  const filterButtons = document.querySelectorAll('.pub-tab');
  const publicationItems = document.querySelectorAll('.pub-item');

  function applyFilter(filterValue) {
    filterButtons.forEach((button) => {
      const isActive = button.dataset.filter === filterValue;
      button.classList.toggle('active', isActive);
      button.setAttribute('aria-pressed', String(isActive));
    });

    publicationItems.forEach((item) => {
      const matches = filterValue === 'all' || item.dataset.category === filterValue;
      item.classList.toggle('is-hidden', !matches);
    });
  }

  filterButtons.forEach((button) => {
    button.addEventListener('click', () => {
      applyFilter(button.dataset.filter || 'all');
    });
  });
})();
