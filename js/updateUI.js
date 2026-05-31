function initUpdateUI() {

const nameInput = document.getElementById("form-inputName");   
const emailInput = document.getElementById("form-inputEmail");
const subscribeForm = document.querySelector(".subscribe__form");   
const toast = document.querySelector(".toast"); 
    

    subscribeForm.addEventListener('submit', (event) => {
        event.preventDefault(); 
    
    const cleanEmail = emailInput.value.trim();  
    const cleanName = nameInput.value.trim();

        
    nameInput.classList.remove("active__form");
    emailInput.classList.remove("active__form");

    if (!cleanName) {                                     
        nameInput.classList.add("active__form")
        return;
    }
    
    if (!cleanEmail) {       
        emailInput.classList.add("active__form");
        return;
    }
      
        console.log(`
            Вы подписались!
            Ваше имя: ${cleanName};
            Ваша почта: ${cleanEmail}.
        `)
    showToast();    
    });

    
    function showToast() {
        toast.classList.add("active");

        setTimeout(() => {
            toast.classList.remove("active");
        }, 3000);
    };
};