// =========================================================
// NOVO — интерактив главной страницы
// =========================================================

// ----- Гамбургер-меню -----
document.addEventListener('DOMContentLoaded', function () {

    var burger = document.getElementById('burgerBtn');
    var nav = document.getElementById('mainNav');

    if (burger && nav) {
        burger.addEventListener('click', function () {
            burger.classList.toggle('is-open');
            nav.classList.toggle('is-open');
        });

        // закрыть меню при клике по ссылке
        nav.querySelectorAll('a').forEach(function (link) {
            link.addEventListener('click', function () {
                burger.classList.remove('is-open');
                nav.classList.remove('is-open');
            });
        });
    }

    // ----- Кнопки в избранное (визуальный отклик) -----
    document.querySelectorAll('.card__fav').forEach(function (btn) {
        btn.addEventListener('click', function (e) {
            e.preventDefault();
            btn.classList.toggle('is-active');
        });
    });

    // ----- Прокрутка карусели "Недавно просмотренные" -----
    var track = document.querySelector('.recent__track');
    var prev = document.querySelector('.recent__arrow--prev');
    var next = document.querySelector('.recent__arrow--next');

    if (track && prev && next) {
        var step = function () {
            var card = track.querySelector('.card');
            return card ? card.getBoundingClientRect().width + 24 : 300;
        };
        prev.addEventListener('click', function () {
            track.scrollBy({ left: -step(), behavior: 'smooth' });
        });
        next.addEventListener('click', function () {
            track.scrollBy({ left: step(), behavior: 'smooth' });
        });
    }

    // ----- Фильтры: подтверждение отправки (заглушка) -----
    var filterForm = document.querySelector('.filters__form');
    if (filterForm) {
        filterForm.addEventListener('submit', function (e) {
            e.preventDefault();
        });
    }
});
