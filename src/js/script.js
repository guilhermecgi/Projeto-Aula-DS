const menuIcone = document.getElementById("menu-icone") // constante that cannot be mudada 
const navMenu = document.getElementById("nav-menu") // constante that cannot be mudada 

menuIcone.addEventListener("click", () => { // addEventListener is a method that allows you to listen for events on an element
    navMenu.classList.toggle("active");
    menuIcone.classList.toggle("open");
})