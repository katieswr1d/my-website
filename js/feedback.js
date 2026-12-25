const reviews = document.querySelectorAll('article video');

reviews.forEach((video) => {
    video.addEventListener('play', () => {
        video.classList.add('started');

        reviews.forEach((other) => {
            if (other !== video) {
                other.pause();
            }
        });
    });
});
