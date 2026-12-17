const menuButton = document.querySelector('.menu-toggle');
const navigation = document.querySelector('.primary-nav');

if (menuButton && navigation) {
  menuButton.addEventListener('click', () => {
    const isOpen = navigation.classList.toggle('open');
    menuButton.setAttribute('aria-expanded', String(isOpen));
    menuButton.setAttribute('aria-label', isOpen ? 'Close navigation' : 'Open navigation');
  });

  navigation.addEventListener('click', (event) => {
    if (event.target.closest('a')) {
      navigation.classList.remove('open');
      menuButton.setAttribute('aria-expanded', 'false');
      menuButton.setAttribute('aria-label', 'Open navigation');
    }
  });
}

document.querySelectorAll('[data-year]').forEach((element) => {
  element.textContent = new Date().getFullYear();
});

const demoForm = document.querySelector('[data-demo-form>');
if (demoForm) {
  demoForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const message = demoForm.querySelector('.form-note');
    message.textContent = 'Thanks! This form is ready to connect to a PHP handler later.';
  });
}

const themeButton = document.querySelector('.theme-toggle');
const themeRoot = document.documentElement;

function applyTheme(theme) {
  const dark = theme === 'dark';
  themeRoot.dataset.theme = dark ? 'dark' : 'light';

  if (themeButton) {
    themeButton.setAttribute('aria-pressed', String(dark));
    themeButton.setAttribute('aria-label', dark ? 'Switch to light theme' : 'Switch to dark theme');
    themeButton.querySelector('.theme-icon').textContent = dark ? '☀' : '☾';
    themeButton.querySelector('.theme-label').textContent = dark ? 'Light' : 'Dark';
  }
}

let savedTheme = 'light';

try {
  savedTheme = localStorage.getItem('personal-blog-theme') || 'light';
} catch (error) {
  // The theme still works for this page when browser storage is unavailable.
}

applyTheme(savedTheme);

themeButton?.addEventListener('click', () => {
  const nextTheme = themeRoot.dataset.theme === 'dark' ? 'light' : 'dark';
  applyTheme(nextTheme);

  try {
    localStorage.setItem('personal-blog-theme', nextTheme);
  } catch (error) {
    // Keep the selected theme for this page if browser storage is unavailable.
  }
});