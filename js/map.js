const locationButtons = document.querySelectorAll('main [aria-controls]');

locationButtons.forEach((button) => {
    const card = document.getElementById(button.getAttribute('aria-controls'));

    button.addEventListener('click', () => {
        card.showModal();
        card.scrollTop = 0;
    });
});

document.querySelectorAll('dialog').forEach((card) => {
    card.querySelector('.close').addEventListener('click', () => card.close());

    card.addEventListener('click', (event) => {
        if (event.target === card) {
            card.close();
        }
    });
});
