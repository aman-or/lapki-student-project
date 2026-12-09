var popupHtml = `
<div class="overlay" id="bookOverlay">
  <div class="popup-modal">
    <button class="close-x" id="closeBook" type="button">✕</button>
    <h2>Онлайн-запись на процедуру</h2>
    <div class="sub">Заполните данные · займёт около 2 минут</div>

    <label>Вид питомца и услуга</label>
    <select id="bookService">
      <option>Собака · Комплекс «Полный уход»</option>
      <option>Кошка · Комплекс «Полный уход»</option>
      <option>SPA · «Всё включено»</option>
    </select>

    <label>Выбрать мастера</label>
    <select id="bookMaster">
      <option>Анна Лебедева</option>
      <option>Мария Котова</option>
      <option>Илья Романов</option>
      <option>Дмитрий Жуков</option>
      <option>Ирина Дубова</option>
      <option>Иван Иванов</option>
    </select>

    <label>Дата</label>
    <div class="date-row">
      <div class="calendar">
        <div class="cal-title" style="display:flex;justify-content:space-between;align-items:center;">
          <button type="button" id="prevMonth" style="border:none;background:none;font-size:18px;padding:0 6px;color:#292825;">‹</button>
          <span id="calMonthTitle"></span>
          <button type="button" id="nextMonth" style="border:none;background:none;font-size:18px;padding:0 6px;color:#292825;">›</button>
        </div>
        <div class="cal-grid" id="calendar"></div>
      </div>
      <div class="times">
        <p>Доступное время:</p>
        <div class="times-grid" id="times"></div>
      </div>
    </div>

    <div class="two">
      <div><label>Имя</label><input type="text" id="bookName"></div>
      <div><label>Ваш номер телефона</label><input type="text" id="bookPhone" placeholder="+7 (___) ___-__-__"></div>
    </div>

    <label>Комментарий <span class="count" id="count">0 / 300</span></label>
    <textarea id="bookComment" maxlength="300"></textarea>

    <button class="btn-dark full" id="confirmBtn" type="button">Подтвердить запись</button>
    <div class="error" id="bookError"></div>
    <label class="agree"><input type="checkbox" id="bookAgree">
      Нажимая кнопку, я соглашаюсь с политикой конфиденциальности и обработкой персональных данных.</label>
  </div>
</div>

<div class="overlay" id="successOverlay">
  <div class="popup-modal success">
    <h2>Запись успешно оформлена</h2>
    <p style="margin-top:10px">Мы отправили подтверждение на указанный номер. За день до визита напомним о записи.</p>
    <div class="code">Номер брони <b id="bookingNumber"></b></div>
    <div class="success-info" id="successInfo"></div>
    <button class="btn-dark" id="closeSuccess" type="button">Закрыть</button>
  </div>
</div>`;
document.body.insertAdjacentHTML('beforeend', popupHtml);

var today = new Date();
var viewYear = today.getFullYear();
var viewMonth = today.getMonth();
var selectedDate = new Date(viewYear, viewMonth, today.getDate());

var selectedTime = '10:00';
var timesList = ['10:00', '11:30', '13:00', '14:30', '16:00', '18:30'];
var weekdays = ['воскресенье', 'понедельник', 'вторник', 'среда', 'четверг', 'пятница', 'суббота'];
var monthNames = ['Январь', 'Февраль', 'Март', 'Апрель', 'Май', 'Июнь', 'Июль', 'Август', 'Сентябрь', 'Октябрь', 'Ноябрь', 'Декабрь'];
var monthNamesGen = ['января', 'февраля', 'марта', 'апреля', 'мая', 'июня', 'июля', 'августа', 'сентября', 'октября', 'ноября', 'декабря'];

function drawCalendar() {
  document.getElementById('calMonthTitle').textContent = monthNames[viewMonth] + ' ' + viewYear;

  var html = '';
  var names = ['Пн', 'Вт', 'Ср', 'Чт', 'Пт', 'Сб', 'Вс'];
  for (var i = 0; i < 7; i++) {
    html += '<div class="wd">' + names[i] + '</div>';
  }

  var firstDay = new Date(viewYear, viewMonth, 1).getDay();
  var startOffset = (firstDay + 6) % 7;
  var daysInMonth = new Date(viewYear, viewMonth + 1, 0).getDate();
  var daysInPrevMonth = new Date(viewYear, viewMonth, 0).getDate();
  var totalCells = Math.ceil((startOffset + daysInMonth) / 7) * 7;

  for (var i = startOffset - 1; i >= 0; i--) {
    html += '<button type="button" class="gray">' + (daysInPrevMonth - i) + '</button>';
  }

  for (var day = 1; day <= daysInMonth; day++) {
    var classes = [];
    var isToday =
      day === today.getDate() &&
      viewMonth === today.getMonth() &&
      viewYear === today.getFullYear();
    var isSelected =
      day === selectedDate.getDate() &&
      viewMonth === selectedDate.getMonth() &&
      viewYear === selectedDate.getFullYear();

    if (isToday) classes.push('today');
    if (isSelected) classes.push('sel');

    html += '<button type="button" class="' + classes.join(' ') + '" data-day="' + day + '">' + day + '</button>';
  }

  var nextDays = totalCells - (startOffset + daysInMonth);
  for (var d = 1; d <= nextDays; d++) {
    html += '<button type="button" class="gray">' + d + '</button>';
  }

  document.getElementById('calendar').innerHTML = html;
}

function drawTimes() {
  var html = '';
  for (var i = 0; i < timesList.length; i++) {
    var cls = timesList[i] === selectedTime ? 'time sel' : 'time';
    html += '<button type="button" class="' + cls + '">' + timesList[i] + '</button>';
  }
  document.getElementById('times').innerHTML = html;
}

function openBooking(master) {
  if (master) {
    document.getElementById('bookMaster').value = master;
  }
  viewYear = selectedDate.getFullYear();
  viewMonth = selectedDate.getMonth();
  drawCalendar();
  drawTimes();
  document.getElementById('bookError').textContent = '';
  document.getElementById('bookOverlay').classList.add('open');
}

document.addEventListener('click', function (e) {
  var btn = e.target.closest('.open-popup');
  if (btn) {
    openBooking(btn.dataset.master);
  }
});

document.getElementById('prevMonth').addEventListener('click', function () {
  viewMonth--;
  if (viewMonth < 0) {
    viewMonth = 11;
    viewYear--;
  }
  drawCalendar();
});

document.getElementById('nextMonth').addEventListener('click', function () {
  viewMonth++;
  if (viewMonth > 11) {
    viewMonth = 0;
    viewYear++;
  }
  drawCalendar();
});

document.getElementById('calendar').addEventListener('click', function (e) {
  if (e.target.dataset.day) {
    selectedDate = new Date(viewYear, viewMonth, Number(e.target.dataset.day));
    drawCalendar();
  }
});

document.getElementById('times').addEventListener('click', function (e) {
  if (e.target.classList.contains('time')) {
    selectedTime = e.target.textContent;
    drawTimes();
  }
});

document.getElementById('bookComment').addEventListener('input', function () {
  document.getElementById('count').textContent = this.value.length + ' / 300';
});


var bookName = document.getElementById('bookName');
var bookPhone = document.getElementById('bookPhone');
var bookError = document.getElementById('bookError');

function validateName() {
  var name = bookName.value.trim();
  var namePattern = /^[А-ЯЁа-яё]+(?:[ -][А-ЯЁа-яё]+)*$/;

  if (name === '') {
    setFieldError(bookName);
    return 'Введите имя.';
  }

  if (!namePattern.test(name)) {
    setFieldError(bookName);
    return 'Имя должно содержать только русские буквы.';
  }

  clearFieldError(bookName);
  return '';
}

function validatePhone() {
  var phonePattern = /^\+7 \(\d{3}\) \d{3}-\d{2}-\d{2}$/;

  if (bookPhone.value === '') {
    setFieldError(bookPhone);
    return 'Введите номер телефона.';
  }

  if (!phonePattern.test(bookPhone.value)) {
    setFieldError(bookPhone);
    return 'Введите номер телефона полностью.';
  }

  clearFieldError(bookPhone);
  return '';
}

function setFieldError(field) {
  field.classList.add('input-error');
  field.setAttribute('aria-invalid', 'true');
}

function clearFieldError(field) {
  field.classList.remove('input-error');
  field.removeAttribute('aria-invalid');
}

bookPhone.addEventListener('input', function () {
  var digits = this.value.replace(/\D/g, '');

  if (digits.charAt(0) === '7' || digits.charAt(0) === '8') {
    digits = digits.slice(1);
  }

  digits = digits.slice(0, 10);

  var formatted = '';

  if (digits.length > 0) {
    formatted = '+7 (' + digits.slice(0, 3);

    if (digits.length >= 3) {
      formatted += ')';
    }
    if (digits.length > 3) {
      formatted += ' ' + digits.slice(3, 6);
    }
    if (digits.length > 6) {
      formatted += '-' + digits.slice(6, 8);
    }
    if (digits.length > 8) {
      formatted += '-' + digits.slice(8, 10);
    }
  }

  this.value = formatted;

  if (this.dataset.touched === 'true') {
    bookError.textContent = validatePhone();
  }
});

bookName.addEventListener('input', function () {
  if (this.dataset.touched === 'true') {
    bookError.textContent = validateName();
  }
});

document.getElementById('closeBook').onclick = function () {
  document.getElementById('bookOverlay').classList.remove('open');
};
document.getElementById('closeSuccess').onclick = function () {
  document.getElementById('successOverlay').classList.remove('open');
};


document.getElementById('confirmBtn').onclick = function () {
  var nameError = validateName();
  var phoneError = validatePhone();
  var agree = document.getElementById('bookAgree').checked;

  // Отмечаем поля как проверенные
  bookName.dataset.touched = 'true';
  bookPhone.dataset.touched = 'true';

  // Собираем сообщения об ошибках
  var errors = [];

  if (nameError) {
    errors.push(nameError);
  }

  if (phoneError) {
    errors.push(phoneError);
  }

  if (!agree) {
    errors.push('Необходимо согласие на обработку данных.');
  }

  bookError.textContent = errors.join(' ');

  // Если есть ошибки — не открываем окно успеха
  if (errors.length > 0) {
    return;
  }

  var name = bookName.value.trim();
  var phone = bookPhone.value;

  var dateText =
    selectedDate.getDate() + ' ' +
    monthNamesGen[selectedDate.getMonth()] + ' ' +
    selectedDate.getFullYear() + ', ' +
    weekdays[selectedDate.getDay()];

  var number = 'UL-' +
    Math.floor(100000 + Math.random() * 900000) + '-' +
    Math.floor(100 + Math.random() * 900);

  document.getElementById('bookingNumber').textContent = number;

  document.getElementById('successInfo').innerHTML =
    '<div><b>Питомец и услуга</b>' +
    document.getElementById('bookService').value + '</div>' +
    '<div><b>Время</b>' + selectedTime + '</div>' +
    '<div><b>Мастер</b>' +
    document.getElementById('bookMaster').value + '</div>' +
    '<div><b>Адрес</b>Москва, ул. Кошкина, 21</div>' +
    '<div><b>Дата</b>' + dateText + '</div>';

  document.getElementById('bookOverlay').classList.remove('open');
  document.getElementById('successOverlay').classList.add('open');
};
