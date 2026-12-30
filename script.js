// Меню на телефоні
const menuButton = document.querySelector('.menu-button');
const nav = document.querySelector('.nav');

function setMenu(open) {
  nav.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', open);
  menuButton.textContent = open ? 'Закрити' : 'Меню';
}

menuButton.addEventListener('click', () => setMenu(!nav.classList.contains('open')));
nav.addEventListener('click', (event) => {
  if (event.target.closest('a')) setMenu(false);
});

// Форма навчальна: показує подяку, але нічого не надсилає
const form = document.querySelector('#order-form');
const thanks = document.querySelector('.thanks');

form.addEventListener('submit', (event) => {
  event.preventDefault();
  form.hidden = true;
  thanks.hidden = false;
});

document.querySelector('#again').addEventListener('click', () => {
  form.reset();
  thanks.hidden = true;
  form.hidden = false;
});
