window.addEventListener('DOMContentLoaded', () => {

    let actors = [];
    let currentPage = 1;   
    let totalPages = 0; 
    let viewedActors = []; 
    
    const actorsPerPage = 20; 

    const actorsCards = document.querySelector(".actors__cards");
    const nextBtn = document.getElementById("actors__nextBtn");
    const prevBtn = document.getElementById("actors__prevBtn");   
    const pageInfo = document.getElementById("pageInfo"); 

    const viewedActorsContainer = document.querySelector(".actorsViewed__cards");

    const popup = document.querySelector(".popup");
    const popupClose = document.querySelector(".popup__close");
    const popupImg = document.querySelector(".popup__img");
    const popupName = document.querySelector(".popup__name");
    const popupDescription = document.querySelector(".popup__description");
    const popupProfessionKey = document.querySelector(".popup__professionKey");
    const popupBtnClose = document.getElementById("popup__btnClose");


    loadViewedActors(); 
    renderViewedActors(); 


    popupClose.addEventListener('click', closePopup); 
    popupBtnClose.addEventListener('click', closePopup); 

    nextBtn.addEventListener('click', () => {
        if (currentPage < totalPages) {  
            currentPage++; 
            
            renderCurrentPage();  
            updateUI();  

            window.scrollTo ({
                top: 0,
                behavior: "smooth"
            });
        };
    });
    prevBtn.addEventListener('click', () => {
        if (currentPage > 1) {  
            currentPage--;
            
            renderCurrentPage();  
            updateUI(); 

            window.scrollTo ({
                top: 0,
                behavior: "smooth"
            });
        };
    });


    async function getAllActors() {
        try {
            const response = await fetch(`https://kinopoiskapiunofficial.tech/api/v1/staff?filmId=312`, {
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
           
            actors = data.filter(person =>   
                person.professionText === "Актеры"
            );

            if (!actors.length) {   // empty-state
                actorsCards.innerHTML = `
                    <p class="empty-message">Актёры не найдены</p>
                `;
             return;
            } 

            totalPages = Math.ceil(actors.length / actorsPerPage); 

            renderCurrentPage(); 
            updateUI();
        }
        catch(error) {
            console.error("Что-то пошло не так: ", error);
        }
    };
    
        
    function renderCurrentPage() {
        actorsCards.innerHTML = "";

        const start = (currentPage - 1) * actorsPerPage; 
        const end = start + actorsPerPage; 

        const currentActors = actors.slice(start, end);  

        currentActors.forEach(actor => {               
            renderActorCard(actor);
        }); 
    };

       
    function renderActorCard(actor) {   
        
        const actorCard = `
            <div class="actors__card actor__map">
                <img class="actors__card-img actors-img" src="${actor.posterUrl}" onerror = "this.onerror=null; this.src = './img/fallback2.jpg'" alt="${actor.nameRu || actor.nameEn}">
                <h3 class="actors__card-name actors-name">${actor.nameRu || actor.nameEn}</h3>
            </div>
        `;
            
        actorsCards.insertAdjacentHTML("beforeend", actorCard); 
            
        const lastCard = actorsCards.lastElementChild;  

        lastCard.addEventListener('click', () => {
            openPopup(actor);                   
            addViewedActor(actor);
        });
    };



    function saveViewedActors() {
        localStorage.setItem("addViewedActors", JSON.stringify(viewedActors)); 
    };

       
    function loadViewedActors() {
        const saveActorViewed = localStorage.getItem("addViewedActors"); 

        viewedActors = saveActorViewed ? JSON.parse(saveActorViewed) : []; 
    };

       
    function renderViewedActors() {
        viewedActorsContainer.innerHTML = ""; 

        viewedActors.forEach(actor => {
            renderViewedActorCard(actor);
        }); 
    };

        
    function renderViewedActorCard(actor) {
           
        const viewedActorsCard = `
            <div class="actors__card actor__map">
                <img class="actors__card-img actors-img" src="${actor.posterUrl}" onerror = "this.onerror=null; this.src = './img/fallback2.jpg'" alt="${actor.nameRu || actor.nameEn}">
                <h3 class="actors__card-name actors-name">${actor.nameRu || actor.nameEn}</h3>
            </div>
        `;
            
        viewedActorsContainer.insertAdjacentHTML("beforeend", viewedActorsCard); 
    
        const lastContainer = viewedActorsContainer.lastElementChild; 
    
        lastContainer.addEventListener('click', () => {
            openPopup(actor);  
            addViewedActor(actor);  
        });    
    };


    function addViewedActor(actor) {
        
        viewedActors = viewedActors.filter(element =>  
            element.staffId !== actor.staffId   
        );

        viewedActors.unshift(actor);       

        if (viewedActors.length > 4) {  
            viewedActors.pop(); 
        };

        saveViewedActors(); 

        renderViewedActors(); 
    };



    function openPopup(actor) {
        popup.style.display = "block";

        popupImg.src = actor.posterUrl;
            popupImg.onerror= () => { 
                popupImg.src = "./img/fallback2.jpg";
            };
        popupName.textContent = actor.nameRu || actor.nameEn || "--";
        popupDescription.textContent = actor.description || "--";
        popupProfessionKey.textContent = actor.professionKey || actor.professionText || "--";
    };

       
    function closePopup() {
        popup.style.display = "none";
    };

        
    function updateUI() {
        prevBtn.disabled = currentPage === 1; 
        prevBtn.classList.toggle("films__btnDisabled", prevBtn.disabled); 
        
        nextBtn.disabled = currentPage >= totalPages;  
        nextBtn.classList.toggle("films__btnDisabled", nextBtn.disabled);

        pageInfo.textContent = `Страница ${currentPage} из ${totalPages}`; 
    };

       
    getAllActors();
});