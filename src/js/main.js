
import 'swiper/css'
import 'swiper/css/navigation'
import Swiper from 'swiper'
import { Navigation } from 'swiper/modules'

new Swiper('.swiper', {
    modules: [Navigation],
    loop: true,
    slidesPerView: 1,
    navigation: {
        nextEl: '.swiper-button-next',
        prevEl: '.swiper-button-prev',
    },
})



import '../styles/main.scss';

console.log('Проект успешно инициализирован. Mobile-first!');


import 'normalize.css/normalize.css';


import '../styles/main.scss';

console.log('Проект запущен!');





const burgerBtn = document.getElementById('burger-btn'); 
const closeBtn = document.getElementById('close-menu-btn'); 
const sideMenu = document.getElementById('side-menu');

if (burgerBtn && sideMenu) {
    
    burgerBtn.addEventListener('click', () => {
        sideMenu.classList.add('side-menu--open');
    });

    
    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            sideMenu.classList.remove('side-menu--open');
        });
    }

    
    document.addEventListener('click', (e) => {
        if (!sideMenu.contains(e.target) && !burgerBtn.contains(e.target)) {
            sideMenu.classList.remove('side-menu--open');
        }
    });
}
