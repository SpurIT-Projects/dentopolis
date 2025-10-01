// Инициализация при загрузке DOM
document.addEventListener('DOMContentLoaded', function() {
    initScrollToTop();
    initSmoothScroll();
    initHeaderScroll();
    initReviewsSlider();
    initMobileMenu();
    initAnimationsOnScroll();
});

// Автоматический скролл вверх при смене страницы
function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: 'smooth'
    });
}

// Инициализация кнопки "Наверх"
function initScrollToTop() {
    const scrollBtn = document.createElement('button');
    scrollBtn.className = 'scroll-to-top';
    scrollBtn.innerHTML = '↑';
    scrollBtn.setAttribute('aria-label', 'Прокрутить наверх');
    document.body.appendChild(scrollBtn);

    // Показ/скрытие кнопки при скролле
    window.addEventListener('scroll', function() {
        if (window.pageYOffset > 300) {
            scrollBtn.classList.add('visible');
        } else {
            scrollBtn.classList.remove('visible');
        }
    });

    // Обработчик клика
    scrollBtn.addEventListener('click', scrollToTop);
}

// Плавный скролл для якорных ссылок
function initSmoothScroll() {
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                const headerHeight = document.querySelector('.header').offsetHeight;
                const targetPosition = target.offsetTop - headerHeight - 20;
                
                window.scrollTo({
                    top: targetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });
}

// Изменение header при скролле
function initHeaderScroll() {
    const header = document.querySelector('.header');
    let lastScrollTop = 0;

    window.addEventListener('scroll', function() {
        const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
        
        if (scrollTop > 100) {
            header.style.background = 'rgba(255, 255, 255, 0.95)';
            header.style.backdropFilter = 'blur(10px)';
        } else {
            header.style.background = '#ffffff';
            header.style.backdropFilter = 'none';
        }

        lastScrollTop = scrollTop;
    });
}

// Слайдер отзывов
function initReviewsSlider() {
    const track = document.querySelector('.reviews-track');
    const reviews = document.querySelectorAll('.review-card');
    const controlsContainer = document.querySelector('.slider-controls');
    
    if (!track || reviews.length === 0) return;

    let currentSlide = 0;
    const totalSlides = reviews.length;

    // Создание кнопок управления
    for (let i = 0; i < totalSlides; i++) {
        const btn = document.createElement('button');
        btn.className = `slider-btn ${i === 0 ? 'active' : ''}`;
        btn.addEventListener('click', () => goToSlide(i));
        controlsContainer.appendChild(btn);
    }

    // Переход к слайду
    function goToSlide(slideIndex) {
        currentSlide = slideIndex;
        track.style.transform = `translateX(-${currentSlide * 100}%)`;
        
        // Обновление активной кнопки
        document.querySelectorAll('.slider-btn').forEach((btn, index) => {
            btn.classList.toggle('active', index === currentSlide);
        });
    }

    // Автоматическая прокрутка
    setInterval(() => {
        currentSlide = (currentSlide + 1) % totalSlides;
        goToSlide(currentSlide);
    }, 5000);
}

// Мобильное меню
function initMobileMenu() {
    const mobileBtn = document.querySelector('.mobile-menu-btn');
    const navMenu = document.querySelector('.nav-menu');
    
    if (!mobileBtn || !navMenu) return;

    mobileBtn.addEventListener('click', function() {
        navMenu.classList.toggle('active');
        this.textContent = navMenu.classList.contains('active') ? '✕' : '☰';
    });

    // Закрытие меню при клике на ссылку
    navMenu.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navMenu.classList.remove('active');
            mobileBtn.textContent = '☰';
        });
    });
}

// Анимации при появлении в viewport
function initAnimationsOnScroll() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    // Наблюдение за элементами
    document.querySelectorAll('.service-card, .doctor-card, .review-card').forEach(el => {
        observer.observe(el);
    });
}

// Утилиты для работы с формами
function showNotification(message, type = 'success') {
    const notification = document.createElement('div');
    notification.className = `notification ${type}`;
    notification.textContent = message;
    notification.style.cssText = `
        position: fixed;
        top: 20px;
        right: 20px;
        padding: 15px 20px;
        background: ${type === 'success' ? '#4CAF50' : '#f44336'};
        color: white;
        border-radius: 4px;
        z-index: 10000;
        animation: slideIn 0.3s ease;
    `;
    
    document.body.appendChild(notification);
    
    setTimeout(() => {
        notification.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => notification.remove(), 300);
    }, 3000);
}

// Обработка форм записи на прием
function handleAppointmentForm(formData) {
    // Здесь будет логика отправки данных
    console.log('Заявка на запись:', formData);
    showNotification('Заявка отправлена! Мы свяжемся с вами в ближайшее время.');
}

// Загрузка данных о компании
async function loadCompanyData() {
    try {
        const response = await fetch('./company.json');
        const data = await response.json();
        return data;
    } catch (error) {
        console.error('Ошибка загрузки данных компании:', error);
        return null;
    }
}

// Форматирование телефонного номера
function formatPhone(phone) {
    return phone.replace(/(\+375)(\d{2})(\d{3})(\d{2})(\d{2})/, '$1 ($2) $3-$4-$5');
}

// Экспорт функций для использования в других файлах
window.DentopolisApp = {
    scrollToTop,
    showNotification,
    handleAppointmentForm,
    loadCompanyData,
    formatPhone
};