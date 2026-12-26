const contactForm = document.querySelector('.contact');
const statusMessage = contactForm.querySelector('[role="status"]');
let formStartTracked = false; // флаг, чтобы цель засчиталась только один раз

function checkText(field) {
    const onlySpaces = field.value && !field.value.trim();
    field.setCustomValidity(onlySpaces ? 'Введите текст, а не только пробелы.' : '');
}

// Отслеживание начала заполнения формы
contactForm.addEventListener('focusin', () => {
    if (!formStartTracked && typeof ym === 'function') {
        ym(115702382, 'reachGoal', 'form_start');
        formStartTracked = true;
    }
});

contactForm.addEventListener('input', (event) => {
    checkText(event.target);
    statusMessage.textContent = '';
});

contactForm.addEventListener('submit', (event) => {
    event.preventDefault();
    
    if (typeof ym === 'function') {
        ym(115702382, 'reachGoal', 'form_submit');
    }
    
    statusMessage.textContent = 'Заявка не отправлена. Отправка через сайт пока недоступна. Напишите нам на hi@youngandarctic.ru.';
});

contactForm.querySelector('button').disabled = false;
