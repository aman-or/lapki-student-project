document.addEventListener('DOMContentLoaded', function () {
  var currentPage = location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav a').forEach(function (link) {
    if (link.getAttribute('href') === currentPage) {
      link.classList.add('current');
      link.setAttribute('aria-current', 'page');
    }
  });
});
