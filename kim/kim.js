const menuButton = document.querySelector('#menu');
const navButton = document.querySelector('nav');

menuButton.addEventListener('click', () =>{
    menuButton.classList.toggle('open');
    navButton.classList.toggle('open');
});