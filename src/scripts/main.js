'use strict';

// toggle a body class when the mobile menu is open/closed via URL hash,
// so CSS can control menu visibility and prevent background scrolling
window.addEventListener('hashchange', () => {
  if (window.location.hash === '#menu') {
    document.body.classList.add('page__body--with-menu');
  } else {
    document.body.classList.remove('page__body--with-menu');
  }
});

const form = document.getElementById('form');

form.addEventListener('submit', event => {
  event.preventDefault();
  form.reset();
});
