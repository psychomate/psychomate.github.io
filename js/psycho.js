(() => {
  const year = document.getElementById('year');
  if (year) year.textContent = new Date().getFullYear();

  const track = document.querySelector('.ticker__track');
  if (track && !track.dataset.cloned) {
    track.innerHTML += track.innerHTML;
    track.dataset.cloned = 'true';
  }

  const toggle = document.getElementById('menu-toggle');
  const nav = document.getElementById('nav-links');
  if (toggle && nav) {
    toggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      toggle.setAttribute('aria-expanded', String(open));
      toggle.textContent = open ? '×' : '☰';
    });
    nav.addEventListener('click', event => {
      if (event.target.closest('a')) {
        nav.classList.remove('open');
        toggle.setAttribute('aria-expanded', 'false');
        toggle.textContent = '☰';
      }
    });
  }

  document.querySelectorAll('[data-copy]').forEach(button => {
    button.addEventListener('click', async () => {
      const option = button.closest('.install-option');
      const code = option.querySelector('.install-command code');
      const status = option.querySelector('.copy-status');

      try {
        await navigator.clipboard.writeText(code.textContent.trim());
        status.textContent = 'Copied!';
        status.dataset.state = 'success';
      } catch (error) {
        status.textContent = 'Copy failed. Select and copy the commands instead.';
        status.dataset.state = 'error';
        console.error('Unable to copy install commands.', error);
      }
    });
  });
})();