import '/src/sass/style.scss';

const hamburger = document.querySelector('.hamburger'),
    menu = document.querySelector('.menu'),
    closeElem = document.querySelector('.menu__close');

    hamburger.addEventListener('click',() => {
        menu.classList.add('active');
    });

    closeElem.addEventListener('click',() => {
        menu.classList.remove('active');
    });



const stackUnit = document.querySelectorAll('.stack__unit');

const observer = new IntersectionObserver((entries, observer) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            const item = entry.target;

            const parcent = item.querySelector('.stack__unit-parcent');
            const rows = item.querySelector('.stack__unit-rows span');

            rows.style.width = '0'; // старт

            setTimeout(() => {
                rows.style.width = parcent.textContent.trim(); // анимация
            }, 100);

            observer.unobserve(item); // чтобы 1 раз сработало
        }
    });
}, {
    threshold: 0.3
});

stackUnit.forEach(item => observer.observe(item));



