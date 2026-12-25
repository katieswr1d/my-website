const contactForm = document.querySelector('.contact');
const statusMessage = contactForm.querySelector('[role="status"]');

function checkText(field) {
    const onlySpaces = field.value && !field.value.trim();
    field.setCustomValidity(onlySpaces ? 'Введите текст, а не только пробелы.' : '');
}

contactForm.addEventListener('input', (event) => {
    checkText(event.target);
    statusMessage.textContent = '';
});

contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    
    // Засчитываем цель в Яндекс Метрике
    if (typeof ym === 'function') {
        ym(115702382, 'reachGoal', 'form_submit');
    }
    
    statusMessage.textContent = 'Заявка не отправлена. Отправка через сайт пока недоступна. Напишите нам на hi@youngandarctic.ru.';
});

contactForm.querySelector('button').disabled = false;
