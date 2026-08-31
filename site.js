const menuButton=document.querySelector('.menu-button');
const navigation=document.querySelector('.site-nav');
if(menuButton&&navigation){menuButton.addEventListener('click',()=>{const isOpen=navigation.classList.toggle('open');menuButton.setAttribute('aria-expanded',String(isOpen))});navigation.addEventListener('click',event=>{if(event.target instanceof HTMLAnchorElement){navigation.classList.remove('open');menuButton.setAttribute('aria-expanded','false')}})}
