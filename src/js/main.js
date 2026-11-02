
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




// Импорт главного файла стилей
import '../styles/main.scss';

console.log('Проект успешно инициализирован. Mobile-first!');





// src/js/main.js

// 1. Сначала подключаем normalize (он должен быть до ваших стилей)
import 'normalize.css/normalize.css';

// 2. Затем подключаем ваш главный SCSS
import '../styles/main.scss';

console.log('Проект запущен!');