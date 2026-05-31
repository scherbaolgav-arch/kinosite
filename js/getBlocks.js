fetch("header.html")
    .then(response => response.text())
    .then(data => {
        document.querySelector(".header-placeholder").outerHTML = data; // вместо созданного в html - div → вставляем получ-е данные

        initBurgerMenu();
    }); 

fetch("subscribe.html")
    .then(response => response.text())
    .then(data => {
        document.querySelector(".subscribe-placeholder").outerHTML = data; // вместо созданного в html - div → вставляем получ-е данные

        initUpdateUI();
    }); 


fetch("footer.html")
    .then(response => response.text())
    .then(data => {
        document.querySelector(".footer-placeholder").outerHTML = data; // вместо созданного в html - div → вставляем получ-е данные
    });