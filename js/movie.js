const params = new URLSearchParams(window.location.search);
const filmId = params.get("id");
const movieRating = document.querySelectorAll(".movie__rating svg"); 
const similarMovieCards = document.querySelector(".similarMovie__cards");  

window.addEventListener('DOMContentLoaded', function() {
    
        
    async function getMovie(filmId) {
        try {
            const response = await fetch(`https://kinopoiskapiunofficial.tech/api/v2.2/films/${filmId}`, { 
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
            
            renderMovie(data);  
            getSimilarMovies(data.year); 
        }
    catch (error) {
            console.error("Что-то пошло не так: ", error);
        }  
    };

       
    function renderMovie(movie) {
        const title = document.querySelector(".movie__title");
        const img = document.querySelector(".movie__img");
        const description = document.querySelector(".movie__description");
        const genres = document.querySelector(".movie__genres");
        const year = document.querySelector(".movie__info-text.year");
        const age = document.querySelector(".movie__info-text.age");
        const rating = document.querySelector(".movie__info-text.rating");
        const timing = document.querySelector(".movie__info-text.timing");
        const countries = document.querySelector(".movie__countries");

        img.src = movie.posterUrlPreview; 
        img.onerror= () => { 
            img.src = "./img/fallback2.jpg";
        };
        title.textContent = movie.nameRu || movie.nameOriginal;
        description.textContent = movie.description || "Нет описания";
        genres.textContent = movie.genres?.length  
            ? movie.genres.map(g => g.genre).join(" / ")
            : "--";
        year.textContent = movie.year || "--";
        age.textContent = movie.ratingAgeLimits ? movie.ratingAgeLimits + "+" : "--";
        rating.textContent = movie.ratingImdb || "--";

         
        const ratingStar = Number(movie.ratingImdb) || 0;   
        const ratingFloor = Math.floor(ratingStar);      
        //console.log(ratingFloor);
        const ratingTrunc = Math.trunc((ratingStar - ratingFloor) * 100); 

        for (let i = 0; i < ratingFloor; i++) {   // для тех звезд, к-рые явл. целой частью (до ratingFloor)
            movieRating[i].style.fill = "#95BB6A";  // контейнер со звездой i → заливаем цветом
        }

        if (ratingTrunc > 0) {   
            const gradientId = `gradient-${filmId}`;  // что бы не было конфликта id 
            const gradient = `
                <linearGradient id="${gradientId}">  
                    <stop offset = '${ratingTrunc}%' stop-color = '#95BB6A' />
                    <stop offset = '${ratingTrunc}%' stop-color = 'transparent' />
                </linearGradient>
                `;  
            movieRating[ratingFloor].insertAdjacentHTML("beforeend", gradient); //  в конец его содержимого целой части числа → добавляем → gradient
            movieRating[ratingFloor].style.fill = `url(#${gradientId})`;  // ПРИМЕНЯЕМ градиент: к звезде после целой части → применяем стиль заливки и прописываем путь до id назначенный градиенту при заливке 
        }

        timing.textContent = movie.filmLength ? `${movie.filmLength} мин.` :  "--"; 
        countries.textContent = movie.countries?.length  // если в массиве данные с countries существуют и массив не пуст
            ? movie.countries.map(c => c.country).join(" / ")  // объединить страны через '/'
            : "--";  
    }

    if (filmId) {
        getMovie(filmId);
    } else {
        console.error("ID не найден в URL");
    }


    async function getSimilarMovies(year) {
        try {
            const response = await fetch(`https://kinopoiskapiunofficial.tech/api/v2.2/films?yearFrom=${year}&yearTo=${year}&page=1`, { 
                method: 'GET',
                headers: {
                    'X-API-KEY': '037bccd4-3a97-44fc-a2b0-67db6406f8a7',
                    'Content-Type': 'application/json',
                }
            })           
        
        if (!response.ok) {
            throw new Error("Произошла ошибка: " + response.status);
        }
        if (!year) return;  

        const data = await response.json();
            
        renderSimilarMovies(data.items);
    }
    catch (error) {
        console.error("Что-то пошло не так: ", error);
    }  
    };

       
    function renderSimilarMovies(movies) {  
        similarMovieCards.innerHTML = ""; 

        movies.filter(m => m.kinopoiskId != filmId)  
        .sort(() => 0.5 - Math.random()) 
        .slice(0, 4) 
        .forEach(movie => {  
            const div = document.createElement("div");

            div.classList.add("films__card");   

            div.innerHTML = `
                <img class="films__card-img" src="${movie.posterUrlPreview}" onerror = "this.onerror=null; this.src = './img/fallback.jpg'" alt="${movie.nameOriginal || movie.nameRu}">           
                <h3 class="films__card-title">${movie.nameRu || movie.nameOriginal}</h3>
                <div class="films__card-wrapper">
                    <p class="films__card-text">${movie.year}г.</p>
                    <p class="films__card-rating">Рейтинг: ${movie.ratingImdb || '—'}</p>
                </div>
                
                <a class="films__card-link" href="movie.html?id=${movie.kinopoiskId}">Перейти</a>
            `;

            similarMovieCards.appendChild(div);
        });
    };
}); 