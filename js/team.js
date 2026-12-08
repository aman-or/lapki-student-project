const masters = [
  { name: 'Анна Лебедева', job: 'Грумер собак малых пород', exp: '7 лет опыта', photo: 'img/team-anna.png' },
  { name: 'Мария Котова', job: 'Грумер кошек и SPA-мастер', exp: '5 лет опыта', photo: 'img/team-maria.png' },
  { name: 'Илья Романов', job: 'Грумер крупных пород', exp: '8 лет опыта', photo: 'img/team-ilya.png' },
  { name: 'Дмитрий Жуков', job: 'Грумер собак малых пород', exp: '7 лет опыта', photo: 'img/team-dmitriy.png' },
  { name: 'Ирина Дубова', job: 'Грумер крупных пород', exp: '5 лет опыта', photo: 'img/team-irina.png' },
  { name: 'Иван Иванов', job: 'Грумер кошек и SPA-мастер', exp: '9 лет опыта', photo: 'img/team-ivan.png' }
];
let start = 0;
function showMasters() {
  document.getElementById('masters').innerHTML = masters
    .slice(start, start + 3)
    .map(function (master) {
      return `
        <div class="col-12 col-md-4">
          <div class="card master-card h-100">
            <div class="master-photo" style="background-image:url(${master.photo})"></div>
            <div class="card-body">
              <h5 class="card-title">${master.name}</h5>
              <p class="card-text">${master.job}</p>
              <div class="exp"><img src="img/check.svg" alt=""> ${master.exp}</div>
              <!-- ИЗМЕНЕНО: добавлен rounded-pill (Bootstrap) -->
              <button class="btn btn-master rounded-pill open-popup" data-master="${master.name}" type="button">Записаться к мастеру</button>
            </div>
          </div>
        </div>`;
    }).join('');

  document.getElementById('counter').textContent =
    '0' + (start + 1) + ' — 0' + (start + 3) + ' / 0' + masters.length;
}

document.addEventListener('DOMContentLoaded', function () {
  document.getElementById('next').addEventListener('click', function () {
    if (start + 3 < masters.length) { start++; showMasters(); }
  });
  document.getElementById('prev').addEventListener('click', function () {
    if (start > 0) { start--; showMasters(); }
  });
  showMasters();
});