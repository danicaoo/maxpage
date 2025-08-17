document.addEventListener('DOMContentLoaded', function() {
    const track = document.querySelector('.logos-carousel-track');
    const blocks = document.querySelectorAll('.logo-block');
    const blockWidth = 200 + 40; 
    let position = 0;
    let animationId;
    let direction = -1;

    blocks.forEach(block => {
        const clone = block.cloneNode(true);
        track.appendChild(clone);
    });
    
    function animate() {
        position += direction * 0.8; 

        if (position < -blockWidth * blocks.length) {
            position = 0;
        } else if (position > 0) {
            position = -blockWidth * blocks.length;
        }
        
        track.style.transform = `translateX(${position}px)`;
        animationId = requestAnimationFrame(animate);
    }
    
    animate();
    
    track.addEventListener('mouseenter', () => {
        cancelAnimationFrame(animationId);
    });
    
    track.addEventListener('mouseleave', () => {
        animate();
    });
    
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            cancelAnimationFrame(animationId);
        } else {
            animate();
        }
    });
});

document.addEventListener('DOMContentLoaded', () => {
    const track = document.querySelector('.slider-track');
    const slides = Array.from(document.querySelectorAll('.slide'));
    const prevBtn = document.querySelector('.prev-btn');
    const nextBtn = document.querySelector('.next-btn');
    const container = document.querySelector('.slider-container');
    
    // Рассчитываем количество видимых слайдов динамически
    let visibleSlides;
    
    function calculateVisibleSlides() {
        const containerWidth = container.offsetWidth;
        const slideWidth = slides[0]?.offsetWidth || 0;
        visibleSlides = Math.floor(containerWidth / (slideWidth + 20)); // +20 для margin
        return visibleSlides;
    }
    
    let currentIndex = 0;
    
    function updateSlider() {
        const slideWidth = slides[0]?.offsetWidth || 0;
        const offset = currentIndex * (slideWidth + 20); // Учитываем margin
        track.style.transform = `translateX(-${offset}px)`;
        
        // Блокируем кнопки при достижении границ
        prevBtn.disabled = currentIndex === 0;
        nextBtn.disabled = currentIndex >= slides.length - calculateVisibleSlides();
    }
    
    nextBtn.addEventListener('click', () => {
        currentIndex = Math.min(currentIndex + 1, slides.length - calculateVisibleSlides());
        updateSlider();
    });
    
    prevBtn.addEventListener('click', () => {
        currentIndex = Math.max(currentIndex - 1, 0);
        updateSlider();
    });
    
    // Инициализация и обработка ресайза
    window.addEventListener('resize', () => {
        updateSlider();
    });
    
    // Первоначальная настройка
    calculateVisibleSlides();
    updateSlider();
});

document.addEventListener('DOMContentLoaded', function() {
    const casesTrack = document.querySelector('.cases-track');
    const casesSlides = document.querySelectorAll('.cases-slide');
    const casesPrev = document.querySelector('.cases-prev');
    const casesNext = document.querySelector('.cases-next');
    
    let casesCurrent = 0;
    const casesTotal = casesSlides.length;
    
    function updateCasesSlider() {
        casesTrack.style.transform = `translateX(-${casesCurrent * 100}%)`;
    }
    
    casesNext.addEventListener('click', function() {
        casesCurrent = (casesCurrent + 1) % casesTotal;
        updateCasesSlider();
    });
    
    casesPrev.addEventListener('click', function() {
        casesCurrent = (casesCurrent - 1 + casesTotal) % casesTotal;
        updateCasesSlider();
    });
    
    updateCasesSlider();
});

document.addEventListener('DOMContentLoaded', function() {
    const track = document.querySelector('.video-carousel-track');
    const blocks = document.querySelectorAll('.video-block');
    const blockWidth = 300 + 20; 
    let position = 0;
    let animationId;
    let direction = -1; 
    
    blocks.forEach(block => {
        const clone = block.cloneNode(true);
        track.appendChild(clone);
    });
    
    function animate() {
        position += direction * 0.5; 
        
        if (position < -blockWidth * blocks.length) {
            position = 0;
        } else if (position > 0) {
            position = -blockWidth * blocks.length;
        }
        
        track.style.transform = `translateX(${position}px)`;
        animationId = requestAnimationFrame(animate);
    }
    
    animate();
    
    track.addEventListener('mouseenter', () => {
        cancelAnimationFrame(animationId);
    });
    
    track.addEventListener('mouseleave', () => {
        animate();
    });
    
    document.addEventListener('visibilitychange', () => {
        if (document.hidden) {
            cancelAnimationFrame(animationId);
        } else {
            animate();
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
            const faqCards = document.querySelectorAll('.faq-card');
            
            faqCards.forEach(card => {
                const toggle = card.querySelector('.faq-toggle');
                
                toggle.addEventListener('click', () => {
                    card.classList.toggle('active');
                    
                    faqCards.forEach(otherCard => {
                        if (otherCard !== card && otherCard.classList.contains('active')) {
                            otherCard.classList.remove('active');
                        }
                    });
                });
            });
        });

document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            const headerOffset = 80; 
            const targetPosition = targetElement.getBoundingClientRect().top + window.pageYOffset - headerOffset;
            const startPosition = window.pageYOffset;
            const distance = targetPosition - startPosition;
            const duration = 1000;
            let startTime = null;
            
            function animation(currentTime) {
                if (startTime === null) startTime = currentTime;
                const timeElapsed = currentTime - startTime;
                const run = easeInOutQuad(timeElapsed, startPosition, distance, duration);
                window.scrollTo(0, run);
                if (timeElapsed < duration) requestAnimationFrame(animation);
            }
            
            function easeInOutQuad(t, b, c, d) {
                t /= d/2;
                if (t < 1) return c/2*t*t + b;
                t--;
                return -c/2 * (t*(t-2) - 1) + b;
            }
            
            requestAnimationFrame(animation);
            
            history.pushState(null, null, targetId);
        }
    });
});

document.addEventListener('DOMContentLoaded', function() {
    const steps = document.querySelectorAll('.kvizblok');
    const nextButtons = document.querySelectorAll('.next-btn');
    const prevButtons = document.querySelectorAll('.prev-btn');
    const currentStepEl = document.querySelector('.current-step');
    const totalStepsEl = document.querySelector('.total-steps');
    
    let currentStep = 0;
    const totalSteps = steps.length;
    
    // Устанавливаем общее количество шагов
    totalStepsEl.textContent = totalSteps;
    
    // Показываем первый шаг
    showStep(currentStep);
    
    // Обработчики для кнопок "Далее"
    nextButtons.forEach(button => {
        button.addEventListener('click', () => {
            if (currentStep < steps.length - 1) {
                currentStep++;
                showStep(currentStep);
                updateProgress();
            }
        });
    });
    
    // Обработчики для кнопок "Назад"
    prevButtons.forEach(button => {
        button.addEventListener('click', () => {
            if (currentStep > 0) {
                currentStep--;
                showStep(currentStep);
                updateProgress();
            }
        });
    });
    
    function showStep(step) {
        steps.forEach((s, index) => {
            s.classList.toggle('active', index === step);
        });
        
        // Активируем/деактивируем кнопки навигации
        const prevButtons = document.querySelectorAll('.prev-btn');
        prevButtons.forEach(btn => {
            btn.disabled = step === 0;
        });
    }
    
    function updateProgress() {
        currentStepEl.textContent = currentStep + 1;
    }
});