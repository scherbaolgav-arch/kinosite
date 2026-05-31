window.addEventListener('DOMContentLoaded', () => {   

    /* Состояние */
    let currentPage = 1;
    let totalPages = 0; 
    let lastRequestId = 0; 
     
    const cardsFilms = document.querySelector(".films__cards");   
    const nextBtn = document.getElementById("films__nextBtn");
    const prevBtn = document.getElementById("films__prevBtn");   
    const pageInfo = document.getElementById("pageInfo"); 
    const filmsSection = document.getElementById("films");


    nextBtn.addEventListener('click', () => {
        if (currentPage < totalPages) {   
            const nextPage = currentPage + 1; 
            getFilms(nextPage); 
        }    
        if (filmsSection) {
            filmsSection.scrollIntoView({ 
                behavior: 'smooth',  
                block: 'start'   
            });
        }
        else {
            console.warn("Элемент id 'films' не найдена");  
        }
    });
    prevBtn.addEventListener('click', () => {
        if (currentPage > 1) {  
            const prevPage = currentPage - 1; 
            getFilms(prevPage); 
        window.scrollTo ({
                top: filmsSection.offsetTop, 
                behavior: "smooth"
            });
        }
    });
    

    async function getFilms(page) {   
        const requestId = ++lastRequestId;  

        try {
            cardsFilms.classList.add("loading"); 

            nextBtn.disabled = true;
            prevBtn.disabled = true;

            /* Запрос */
            const response = await fetch(`https://kinopoiskapiunofficial.tech/api/v2.2/films?type=FILM&ratingFrom=8&ratingTo=10&yearFrom=2002&yearTo=2002&page=${page}`, {  
                method: 'GET',
                headers: {
                    'X-API-KEY': '037bccd4-3a97-44fc-a2b0-67db6406f8a7',
                    'Content-Type': 'application/json',
                }
            })
            if (!response.ok) {
                throw new Error("Произошла ошибка: " + response.status);
            }
            const data = await response.json(); 
        
            totalPages = data.totalPages;  

            renderMovies(data.items); 

            if (requestId !== lastRequestId) return;  

            currentPage = page; 
            updateUI();  

            cardsFilms.classList.remove("loading"); 
        }    
        catch (error) {
            console.error("Что-то пошло не так: ", error);
        }
    };   


    function renderMovies(movies) {  
        cardsFilms.innerHTML = ""; 

        movies.forEach(movie => {

            let div = document.createElement("div");
            div.classList.add("films__card");   

            div.innerHTML = `
                <img class="films__card-img" src="${movie.posterUrlPreview}" onerror="this.onerror=null; this.src='./img/fallback2.jpg'" alt="${movie.nameOriginal || movie.nameRu}">           
                <h3 class="films__card-title">${movie.nameRu || movie.nameOriginal}</h3>
                <div class="films__card-wrapper">
                    <p class="films__card-text">${movie.year}г.</p>
                    <p class="films__card-rating">Рейтинг: ${movie.ratingImdb || '—'}</p>
                </div>
                
                <a class="films__card-link" href="movie.html?id=${movie.kinopoiskId}">Перейти</a>
            `;

        cardsFilms.appendChild(div);
        });
    };


    function updateUI() {
        prevBtn.disabled = currentPage === 1; 
        prevBtn.classList.toggle("films__btnDisabled", prevBtn.disabled);  
        
        nextBtn.disabled = currentPage >= totalPages;
        nextBtn.classList.toggle("films__btnDisabled", nextBtn.disabled);

        pageInfo.textContent = `Страница ${currentPage} из ${totalPages}`; 
    };


    getFilms(currentPage); 
});