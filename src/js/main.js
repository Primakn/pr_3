// 1. Подключение стилей (только один раз!)
import 'normalize.css/normalize.css';
import '../styles/main.scss';

// 2. Подключение Swiper (один раз для всех слайдеров)
import 'swiper/css';
import 'swiper/css/navigation';
import 'swiper/css/pagination'; 
import Swiper from 'swiper';
import { Navigation, Pagination } from 'swiper/modules';

// 3. Инициализация ПЕРВОГО слайдера (если он у вас есть в HTML)
const mainSwiper = document.querySelector('.swiper');
if (mainSwiper) {
    new Swiper('.swiper', {
        modules: [Navigation],
        loop: false,
        slidesPerView: 1,
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            0: { enabled: true },
            768: { enabled: false }
        }
    });
}

// 4. Инициализация ВТОРОГО слайдера (Бренды)
const brandSwiper = document.querySelector('.my-swiper');
if (brandSwiper) {
    new Swiper('.my-swiper', {
        modules: [Navigation, Pagination],
        slidesPerView: 'auto', 
        spaceBetween: 16, 
        pagination: {
            el: '.brands-pagination',
            clickable: true,
        },
        breakpoints: {
            0: { enabled: true },
            768: { enabled: false }
        }
    });
}

// 4.1 Инициализация ТРЕТЬЕГО слайдера (Услуги)
const servicesSwiper = document.querySelector('.my-services-swiper');
if (servicesSwiper) {
    new Swiper('.my-services-swiper', {
        modules: [Pagination],
        slidesPerView: 'auto', 
        spaceBetween: 16, 
        pagination: {
            el: '.services-pagination',
            clickable: true,
        },
        breakpoints: {
            0: { enabled: true },
            768: { enabled: false }
        }
    });
}

// 5. Логика меню и оверлея
const burgerBtn = document.getElementById('burger-btn'); 
const closeBtn = document.getElementById('close-menu-btn'); 
const sideMenu = document.getElementById('side-menu');
const overlay = document.getElementById('overlay'); 

const repairBtn = document.querySelector('.header__repair'); 
const statusBtn = document.querySelector('.header__checkstatus'); 

if (sideMenu && overlay) {
    const openMenu = () => {
        sideMenu.classList.add('side-menu--open');
        overlay.classList.add('overlay--active');
    };

    if (burgerBtn) burgerBtn.addEventListener('click', openMenu);
    if (repairBtn) repairBtn.addEventListener('click', openMenu);
    if (statusBtn) statusBtn.addEventListener('click', openMenu);

    if (closeBtn) {
        closeBtn.addEventListener('click', () => {
            sideMenu.classList.remove('side-menu--open');
            overlay.classList.remove('overlay--active');
        });
    }

    overlay.addEventListener('click', () => {
        sideMenu.classList.remove('side-menu--open');
        overlay.classList.remove('overlay--active');
    });
}

console.log('Проект запущен! Mobile-first!');


// --- Логика для кнопки "Показать все" в брендах ---
const showAllBtn = document.querySelector('.brands-slider__show-all');
const brandsWrapper = document.querySelector('.brands-slider .swiper-wrapper');

if (showAllBtn && brandsWrapper) {
    showAllBtn.addEventListener('click', () => {
        brandsWrapper.classList.toggle('is-expanded');
        showAllBtn.classList.toggle('brands-slider__show-all--expanded');
        
        const btnText = showAllBtn.querySelector('span');
        if (btnText) {
            if (brandsWrapper.classList.contains('is-expanded')) {
                btnText.textContent = 'Скрыть';
            } else {
                btnText.textContent = 'Показать все';
            }
        }
    });
}


// --- Логика переключения активного пункта меню ---
const menuItems = document.querySelectorAll('.side-menu__list .side-menu__item');

if (menuItems.length > 0) {
    menuItems.forEach(item => {
        item.addEventListener('click', () => {
            menuItems.forEach(li => {
                li.classList.remove('side-menu__item--active');
            });
            item.classList.add('side-menu__item--active');
        });
    });
}


// --- Логика переключения активного таба ---
const tabButtons = document.querySelectorAll('.tabs__button');

if (tabButtons.length > 0) {
    tabButtons.forEach(button => {
        button.addEventListener('click', () => {
            tabButtons.forEach(btn => {
                btn.classList.remove('tabs__button--active');
            });
            button.classList.add('tabs__button--active');
        });
    });
}


// --- Логика для кнопки "Читать далее" ---
const readMoreBtn = document.querySelector('.article__read-more');
const articleBlock = document.querySelector('.article');

if (readMoreBtn && articleBlock) {
    readMoreBtn.addEventListener('click', () => {
        articleBlock.classList.toggle('article--expanded');
        readMoreBtn.classList.toggle('article__read-more--expanded');
        
        const btnText = readMoreBtn.querySelector('span');
        if (btnText) {
            if (articleBlock.classList.contains('article--expanded')) {
                btnText.textContent = 'Скрыть';
            } else {
                btnText.textContent = 'Читать далее';
            }
        }
    });
}


// --- Логика для кнопки "Показать все" в услугах ---
const servicesShowAllBtn = document.querySelector('.services-grid__show-all');
const servicesWrapper = document.querySelector('.services-grid__wrapper');

if (servicesShowAllBtn && servicesWrapper) {
    servicesShowAllBtn.addEventListener('click', () => {
        servicesWrapper.classList.toggle('is-expanded');
        servicesShowAllBtn.classList.toggle('services-grid__show-all--expanded');
        
        const btnText = servicesShowAllBtn.querySelector('span');
        if (btnText) {
            if (servicesWrapper.classList.contains('is-expanded')) {
                btnText.textContent = 'Скрыть';
            } else {
                btnText.textContent = 'Показать все';
            }
        }
    });
}


// Принудительная перезагрузка при смене брейкпоинта (768px)
let wasMobile = window.innerWidth < 768;
window.addEventListener('resize', () => {
    const isMobile = window.innerWidth < 768;
    if (isMobile !== wasMobile) {
        wasMobile = isMobile;
        window.location.reload();
    }
});


// --- 👇 Логика для модального окна "Обратная связь" 👇 ---
const chatBtn = document.querySelector('.header__chat');
const chatBtnSide = document.querySelector('.side-menu__contacts .icon-button:nth-child(2)');
const modal = document.getElementById('feedback-modal');
const modalCloseBtn = document.getElementById('modal-close-btn');
const modalOverlay = document.getElementById('modal-overlay');

if (modal) {
    const openModal = () => modal.classList.add('is-open');
    const closeModal = () => modal.classList.remove('is-open');

    if (chatBtn) chatBtn.addEventListener('click', openModal);
    if (chatBtnSide) chatBtnSide.addEventListener('click', openModal);
    if (modalCloseBtn) modalCloseBtn.addEventListener('click', closeModal);
    if (modalOverlay) modalOverlay.addEventListener('click', closeModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && modal.classList.contains('is-open')) {
            closeModal();
        }
    });
}

// --- Логика для модального окна "Заказать звонок" ---
const callBtn = document.querySelector('.header__call');
const callBtnSide = document.querySelector('.side-menu__contacts .icon-button:first-child');
const callModal = document.getElementById('call-modal');
const callModalCloseBtn = document.getElementById('call-modal-close-btn');
const callModalOverlay = document.getElementById('call-modal-overlay');

if (callModal) {
    const openCallModal = () => callModal.classList.add('is-open');
    const closeCallModal = () => callModal.classList.remove('is-open');

    if (callBtn) callBtn.addEventListener('click', openCallModal);
    if (callBtnSide) callBtnSide.addEventListener('click', openCallModal);
    if (callModalCloseBtn) callModalCloseBtn.addEventListener('click', closeCallModal);
    if (callModalOverlay) callModalOverlay.addEventListener('click', closeCallModal);

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape' && callModal.classList.contains('is-open')) {
            closeCallModal();
        }
    });
}

// --- 👇 Логика для точек пагинации в блоке цен (мобилка) 👇 ---
const priceWrapper = document.getElementById('price-table-wrapper');
const pricePagination = document.getElementById('price-pagination');

if (priceWrapper && pricePagination) {
    const cards = priceWrapper.querySelectorAll('.price-list__row');
    
    // 1. Создаем точки по количеству карточек
    cards.forEach((_, index) => {
        const dot = document.createElement('div');
        dot.classList.add('price-list__pagination-dot');
        if (index === 0) dot.classList.add('price-list__pagination-dot--active');
        
        // Клик по точке -> скролл к карточке
        dot.addEventListener('click', () => {
            const cardWidth = cards[0].offsetWidth + 16; // 16px это gap
            priceWrapper.scrollTo({
                left: index * cardWidth,
                behavior: 'smooth'
            });
        });
        
        pricePagination.appendChild(dot);
    });

    // 2. Отслеживаем скролл, чтобы подсвечивать активную точку
    priceWrapper.addEventListener('scroll', () => {
        const scrollLeft = priceWrapper.scrollLeft;
        const cardWidth = cards[0].offsetWidth + 16; 
        const activeIndex = Math.round(scrollLeft / cardWidth);
        
        const dots = pricePagination.querySelectorAll('.price-list__pagination-dot');
        dots.forEach((dot, index) => {
            if (index === activeIndex) {
                dot.classList.add('price-list__pagination-dot--active');
            } else {
                dot.classList.remove('price-list__pagination-dot--active');
            }
        });
    });
}