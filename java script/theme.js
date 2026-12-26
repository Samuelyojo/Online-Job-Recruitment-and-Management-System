// theme.js
const toggleBtn = document.getElementById('theme-toggle');
const body = document.body;

const savedTheme = localStorage.getItem('site-theme');
if (savedTheme === 'dark') {
  body.classList.add('dark-blue-theme');
  toggleBtn.textContent = 'Light Mode';
}

toggleBtn.addEventListener('click', () => {
  body.classList.toggle('dark-blue-theme');

  if (body.classList.contains('dark-blue-theme')) {
    localStorage.setItem('site-theme', 'dark');
    toggleBtn.textContent = 'Light Mode';
  } else {
    localStorage.setItem('site-theme', 'light');
    toggleBtn.textContent = 'Dark Mode';
  }
});
