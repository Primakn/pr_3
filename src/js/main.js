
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