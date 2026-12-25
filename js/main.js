const menuButton = document.querySelector('.menu-toggle');
const header = document.querySelector('.site-header');

function toggleMenu(open) {
    menuButton.setAttribute('aria-expanded', open);
    menuButton.setAttribute('aria-label', open ? 'Закрыть меню' : 'Открыть меню');
}

menuButton.addEventListener('click', () => {
    toggleMenu(menuButton.getAttribute('aria-expanded') !== 'true');
});

document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menuButton.getAttribute('aria-expanded') === 'true') {
        toggleMenu(false);
        menuButton.focus();
    }
});

function closeOutsideMenu(event) {
    if (!header.contains(event.target)) {
        toggleMenu(false);
    }
}

document.addEventListener('click', closeOutsideMenu);
document.addEventListener('focusin', closeOutsideMenu);
window.matchMedia('(max-width: 1100px)').addEventListener('change', () => toggleMenu(false));
