const callbackForm = document.getElementById('callback-form');
const callbackResult = document.getElementById('callback-result');
callbackForm.addEventListener('submit', function (event) {
    event.preventDefault();
    const data = new FormData(callbackForm);
    callbackResult.textContent = 'Заявка на звонок принята!\n' +
        'Имя: ' + data.get('name') + '\n' +
        'E-mail: ' + data.get('email') + '\n' +
        'Телефон: ' + data.get('phone') + '\n' +
        'Задача: ' + data.get('message');
    callbackResult.hidden = false;
});
callbackForm.addEventListener('input', () => { callbackResult.hidden = true; });

const feedbackForm = document.getElementById('feedback-form');
const feedbackResult = document.getElementById('feedback-result');
const fields = {
    name: document.getElementById('feedback-name'),
    email: document.getElementById('feedback-email'),
    rating: document.getElementById('feedback-rating'),
    message: document.getElementById('feedback-message')
};

function showError(key, message) {
    document.getElementById(key + '-error').textContent = message;
    fields[key].classList.toggle('invalid', Boolean(message));
    fields[key].setAttribute('aria-invalid', String(Boolean(message)));
}

feedbackForm.addEventListener('submit', function (event) {
    event.preventDefault();
    feedbackResult.hidden = true;
    const name = fields.name.value.trim();
    const email = fields.email.value.trim();
    const ratingText = fields.rating.value.trim();
    const rating = Number(ratingText);
    const message = fields.message.value.trim();

    const errors = {
        name: name.length >= 2 && name.length <= 50 && /^[A-Za-zА-Яа-яЁё]+(?:[ -][A-Za-zА-Яа-яЁё]+)*$/.test(name) ? '' : 'Введите имя от 2 до 50 букв.',
        email: /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) && email.length <= 100 ? '' : 'Введите корректный адрес электронной почты.',
        rating: ratingText !== '' && Number.isInteger(rating) && rating >= 1 && rating <= 5 ? '' : 'Введите целое число от 1 до 5.',
        message: message.length >= 10 && message.length <= 500 ? '' : 'Отзыв должен содержать от 10 до 500 символов.'
    };
    Object.keys(errors).forEach(key => showError(key, errors[key]));
    const firstError = Object.keys(errors).find(key => errors[key]);
    if (firstError) {
        fields[firstError].focus();
        return;
    }
    feedbackResult.textContent = 'Спасибо за отзыв!\n' +
        'Имя: ' + name + '\n' + 'E-mail: ' + email + '\n' +
        'Оценка: ' + rating + ' из 5\n' + 'Отзыв: ' + message;
    feedbackResult.hidden = false;
});
Object.keys(fields).forEach(key => {
    fields[key].addEventListener('input', function () {
        showError(key, '');
        feedbackResult.hidden = true;
    });
});

const orderButton = document.getElementById('order-button');
orderButton.addEventListener('click', function () {
    orderButton.style.backgroundColor = '#2c8a55';
    orderButton.style.color = '#ffffff';
    document.getElementById('callback').scrollIntoView({ behavior: 'smooth' });
});

const serviceCard = document.querySelector('.service-item');
serviceCard.addEventListener('mouseenter', function () {
    serviceCard.style.backgroundColor = '#dde5ff';
    serviceCard.style.transform = 'translateY(-8px)';
});
serviceCard.addEventListener('mouseleave', function () {
    serviceCard.style.backgroundColor = '';
    serviceCard.style.transform = '';
});
