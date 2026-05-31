window.addEventListener('DOMContentLoaded', () => {
   
    const state = {   
        loading: false, 
        currentPage: 1,
        totalPages: 0,
        films: [],   
        allFilms: [],  

        error: null, 
        filters: {
            year: "",
            name: ""
        },
        searchMode: false 
    };
    window.state = state; 

    let lastRequestId = 0; 

   
    const topCards = document.querySelector(".top250__cards");
    const nextBtn = document.getElementById("films__nextBtn");
    const prevBtn = document.getElementById("films__prevBtn");   
    const pageInfo = document.getElementById("pageInfo");

    const inputYear = document.getElementById("inputYear");
    const inputName = document.getElementById("inputName");
    const form = document.querySelector(".filters__form");
    const formMessage = document.getElementById("filters__formMessage");

  
    function validateYear(value) {
        const cleanYear = value.trim();           
        if (!cleanYear) {
            return {
                valid: true,
                message: ""
            };
        }
        const year = Number(cleanYear); 
        if (year < 1800 || year > 2026) {
            return {
                valid: false, 
                message: "💥 Такого года несуществует!"
            };
        }
        return {
            valid: true,
            message: "🤩 Уже ищу.."
        }
    };

    function validateName(value) {
        const cleanName = value.trim().toLowerCase(); 
        if (!cleanName) {
            return {
                valid: true, 
                message: ""
            };
        }
        if (cleanName.length < 2) {
            return {
                valid: false, message: "💥 Введите минимум 2 символа"
            }
        }
        return {
            valid: true, 
            message: "🤩"
        }
    };

    
    inputYear.addEventListener('input', function() { 
        formMessage.textContent = "";               
    }); 
    inputName.addEventListener('input', function() { 
        formMessage.textContent = ""; 
    });             

    form.addEventListener('submit', (event) => {    
        event.preventDefault(); 

        const yearValue = inputYear.value.trim();  
        const nameValue = inputName.value.trim().toLowerCase(); 

        const yearResult = validateYear(yearValue);  
        const nameResult = validateName(nameValue);

        state.filters.year = yearValue; 
        state.filters.name = nameValue;


        if (!yearResult.valid) {    
            formMessage.textContent = yearResult.message; 
            return; 
        }
        if (!nameResult.valid) {   
            formMessage.textContent = nameResult.message; 
            return;
        }
        if (!yearValue && !nameValue) { 
            formMessage.textContent = "💥 Для поиска необходимо заполнить хотя бы одно поле";
            return;
        }
        if (yearValue && !nameValue) {  
            const filtredFilms = state.allFilms.filter(film => { 
                return String(film.year) === yearValue; 
            });

            state.films = filtredFilms; 
            state.searchMode = true; 
            updateUI(); 
            renderTop(state.films);

            return;
        };

        getFilmsByFilters();
    });

    nextBtn.addEventListener('click', () => {
        if (state.currentPage < state.totalPages) {   
            const nextPage = state.currentPage + 1; 
            getTop(nextPage);  
        
            window.scrollTo ({
                top: 0,
                behavior: "smooth"
            });
        }
    });
    prevBtn.addEventListener('click', () => {
        if (state.currentPage > 1) {  
            const prevPage = state.currentPage - 1; 
            getTop(prevPage); 
        
        window.scrollTo ({
                top: 0,
                behavior: "smooth"
            });
        }
    });

    
    async function getFilmsByFilters () {

    state.loading = true;

    try {
        const response = await fetch(`https://kinopoiskapiunofficial.tech/api/v2.1/films/search-by-keyword?keyword=${state.filters.name}&page=1`, {  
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

        let films = data.films;

        state.films = films; 
       
        state.searchMode = true; 
        
        updateUI();
        renderTop(state.films);
    }
    catch (error) {
        console.error("Что-то пошло не так: ", error);
    }
    finally {           
        state.loading = false; 
    }
   };

  
  async function getTop(page) {
    const requestId = ++lastRequestId;   

    try {
        const response = await fetch(`https://kinopoiskapiunofficial.tech/api/v2.2/films/collections?type=TOP_250_MOVIES&page=${page}`, {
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

        if (requestId !== lastRequestId) return;  

        state.totalPages = data.totalPages; 
        state.currentPage = page; 
        state.searchMode = false; 
        
        state.allFilms = data.items;        
        state.films = data.items;

        renderTop(state.films);
        
        updateUI(); 
    }
    catch (error) {
        console.error("Что-то пошло не так: ", error);
    }
  };


  function renderTop(films, place) {
    topCards.innerHTML = ""; 

        films.forEach((film, index) => {   
            const place = (state.currentPage - 1) * 20 + index + 1; 

            let classPlace = "";

            if (place >= 1 && place <= 3) {
                classPlace = "grandPlace";
            }
            else if (place >= 4 && place <= 10) {
                classPlace = "topPlace";
            }
            else if (place >= 11 && place <= 50) {
                classPlace = "middlePlace";
            }
            else {
                classPlace = "bottomPlace";
            }

            let div = document.createElement("div");
            div.classList.add("top250__card");  

            div.innerHTML = `              
                    <div class="top250__card-wrapper">
                        ${!state.searchMode
                            ? `<h2 class="top250__card-${classPlace}">${place}</h2>`
                            : ""
                        }
                        <img class="top250__card-img" src="${film.posterUrlPreview}" onerror="this.onerror=null; this.src='src="./img/fallback2.jpg"'" alt="${film.nameOriginal || film.nameRu}">
                    <div class="top250__card-info">
                        <h3 class="top250__card-title">${film.nameRu || film.nameOriginal || film.nameEn}</h3>                       
                        <p class="top250__card-description">${film.description || "Нет описания"}</p>
                        <p class="top250__card-rating">Рейтинг: ${film.ratingImdb || film.rating || '—'}</p> 
                        <a class="films__card-link" href="movie.html?id=${film.kinopoiskId || film.filmId}">Перейти</a>                       
                    </div>
                    <div class="top250__card-data">
                        <div class="top250__card-data-item">
                            <p class="top250__card-data-title">Год выпуска</p>
                            <p class="top250__card-data-text">${film.year || "--"}г.</p>
                        </div>
                        <div class="top250__card-data-item">
                            <p class="top250__card-data-title">Возраст</p>
                            <p class="top250__card-data-text">${film.ratingAgeLimits ? film.ratingAgeLimits + "+" : "--"}</p>
                        </div>
                        <div class="top250__card-data-item">
                            <p class="top250__card-data-title">Длительность</p>
                            <p class="top250__card-data-text">${film.filmLength ? `${film.filmLength} мин.` :  "--"}</p>
                        </div>
                    </div>
                    </div>
            `;
        topCards.appendChild(div);   
    });
  };


    function updateUI() {
        prevBtn.disabled = state.currentPage === 1;  
        prevBtn.classList.toggle("films__btnDisabled", prevBtn.disabled); 
        
        nextBtn.disabled = state.currentPage >= state.totalPages; 
        nextBtn.classList.toggle("films__btnDisabled", nextBtn.disabled);

        pageInfo.textContent = `Страница ${state.currentPage} из ${state.totalPages}`; 
    
        pageInfo.style.display = state.searchMode ? "none" : "block"; 
        prevBtn.style.display = state.searchMode ? "none" : "block";
        nextBtn.style.display = state.searchMode ? "none" : "block";
    };

    
  getTop(state.currentPage);
});