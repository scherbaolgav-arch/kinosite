function initBurgerMenu() {

    const burgerMenu = document.querySelector(".header__menu-burger");
    const listMenu = document.querySelector(".header__menu-list");

    burgerMenu.addEventListener('click', function() {
        listMenu.classList.toggle("header__menu--active");
    });

    window.addEventListener('resize', () => {
        if (window.innerWidth > 700) {
            listMenu.classList.remove("header__menu--active");
        }
    });

    document.addEventListener('click', (e) => { 
        if (!e.target.closest('.header__menu')) {
            listMenu.classList.remove("header__menu--active");
        }
    });
};