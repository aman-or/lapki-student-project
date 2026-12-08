document.addEventListener('DOMContentLoaded', function () {
  const gallery = document.querySelector('.gallery');
  const button = document.querySelector('.more button');
  const works = gallery.querySelectorAll('.work');
  const hiddenWorks = gallery.querySelectorAll('.gallery-col .work:nth-child(n + 3)');

  hiddenWorks.forEach(function (work) {
    work.classList.add('work-hidden');
  });

  button.addEventListener('click', function () {
    const isExpanded = button.classList.contains('expanded');

    if (isExpanded) {
      hiddenWorks.forEach(function (work) {
        work.classList.add('work-hidden');
      });
      button.innerHTML = '<img src="img/plus-big.svg" alt=""> Показать ещё';
      button.classList.remove('expanded');
      gallery.scrollIntoView({ behavior: 'smooth', block: 'start' });
      return;
    }

    works.forEach(function (work) {
      work.classList.remove('work-hidden');
    });
    button.textContent = '− Скрыть';
    button.classList.add('expanded');
  });
});
