(() => {
  const cards = [...document.querySelectorAll('.profile')];
  const filters = [...document.querySelectorAll('.filter')];
  const search = document.getElementById('search');
  const empty = document.getElementById('empty');
  let category = 'all';

  function render() {
    const term = (search?.value || '').trim().toLowerCase();
    let visible = 0;
    cards.forEach(card => {
      const matchCategory = category === 'all' || card.dataset.tags.split(' ').includes(category);
      const matchText = !term || card.dataset.name.includes(term) || card.textContent.toLowerCase().includes(term);
      card.hidden = !(matchCategory && matchText);
      if (!card.hidden) visible++;
    });
    if (empty) empty.hidden = visible !== 0;
  }

  filters.forEach(button => button.addEventListener('click', () => {
    category = button.dataset.filter;
    filters.forEach(item => item.classList.toggle('active', item === button));
    render();
  }));
  search?.addEventListener('input', render);

  const modal = document.getElementById('modal');
  const title = document.getElementById('modal-title');
  const copy = document.getElementById('modal-copy');
  const close = () => { modal.hidden = true; };
  document.querySelectorAll('.profile-btn').forEach(button => button.addEventListener('click', () => {
    const card = button.closest('.profile');
    title.textContent = button.dataset.name;
    copy.textContent = card.querySelector('p').textContent;
    modal.hidden = false;
  }));
  document.getElementById('close')?.addEventListener('click', close);
  modal?.addEventListener('click', event => { if (event.target === modal) close(); });
  document.addEventListener('keydown', event => { if (event.key === 'Escape') close(); });
})();