const contactForm = document.querySelector('.contact');
const statusMessage = contactForm.querySelector('[role="status"]');

contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    statusMessage.textContent = 'Отправка через сайт пока недоступна. Напишите нам на hi@youngandarctic.ru.';
});

contactForm.querySelector('button').disabled = false;
