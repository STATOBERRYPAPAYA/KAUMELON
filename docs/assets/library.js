<script>
document.addEventListener('DOMContentLoaded', () => {
  const input = document.querySelector('#book-search');
  if (!input) return;
  document.querySelector('.library-tools').hidden = false;
  const books = [...document.querySelectorAll('[data-search]')];
  document.querySelector('#book-count').textContent = `${books.length} books available`;
  input.addEventListener('input', () => {
    const terms = input.value.trim().toLowerCase().split(/\s+/).filter(Boolean);
    let count = 0;
    books.forEach(book => {
      book.hidden = !terms.every(term => (book.dataset.search + ' ' + book.textContent).toLowerCase().includes(term));
      if (!book.hidden) count++;
    });
    document.querySelectorAll('.library-category').forEach(group => { group.hidden = ![...group.querySelectorAll('[data-search]')].some(book => !book.hidden); });
    document.querySelector('#book-count').textContent = `${count} ${count === 1 ? 'book' : 'books'} available`;
    document.querySelector('#no-books').hidden = count !== 0;
  });
});
</script>


<script src="/assets/melon-tracker.js" defer></script>
<script type="module" src="/assets/public-usage.js?v=20261021-2"></script>

<script type="module" src="/assets/book-badges.js?v=20261021-1"></script>
