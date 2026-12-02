const button = document.querySelector('#theme');
button.addEventListener('click', () => { const dark = document.body.classList.toggle('dark'); button.textContent = dark ? 'Light mode' : 'Dark mode'; button.setAttribute('aria-pressed', String(dark)); });
document.querySelector('#year').textContent = new Date().getFullYear();