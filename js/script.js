// ===== Counter Animation =====
function animateCounters() {
    const counters = document.querySelectorAll('[data-count]');
    counters.forEach(counter => {
        const target = parseInt(counter.getAttribute('data-count'));
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const update = () => {
            current += step;
            if (current < target) {
                counter.textContent = Math.floor(current);
                requestAnimationFrame(update);
            } else {
                counter.textContent = target;
            }
        };
        update();
    });
}

// ===== Intersection Observer for Animations =====
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

document.querySelectorAll('.game-card, .promo-card, .avatar-promo, .create-banner').forEach(el => {
    el.style.animationPlayState = 'paused';
    observer.observe(el);
});

// ===== Hero Counter on Load =====
window.addEventListener('load', () => {
    animateCounters();
});

// ===== Header Scroll Effect =====
let lastScrollY = 0;
const header = document.querySelector('.header');

window.addEventListener('scroll', () => {
    const currentScrollY = window.scrollY;

    if (currentScrollY > 100) {
        header.style.boxShadow = '0 4px 30px rgba(0, 0, 0, 0.3)';
    } else {
        header.style.boxShadow = 'none';
    }

    lastScrollY = currentScrollY;
});

// ===== Mobile Toggle =====
const mobileToggle = document.getElementById('mobileToggle');
const headerNav = document.querySelector('.header__nav');
const headerSearch = document.querySelector('.header__search');

if (mobileToggle) {
    mobileToggle.addEventListener('click', () => {
        const isOpen = headerNav.style.display === 'flex';

        if (isOpen) {
            headerNav.style.display = 'none';
            headerSearch.style.display = 'none';
            mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
        } else {
            headerNav.style.display = 'flex';
            headerNav.style.flexDirection = 'column';
            headerNav.style.position = 'absolute';
            headerNav.style.top = '64px';
            headerNav.style.left = '0';
            headerNav.style.right = '0';
            headerNav.style.background = 'var(--header-bg)';
            headerNav.style.padding = '16px 24px';
            headerNav.style.borderBottom = '1px solid var(--border-color)';
            headerNav.style.backdropFilter = 'blur(20px)';

            headerSearch.style.display = 'block';
            headerSearch.style.position = 'absolute';
            headerSearch.style.top = headerNav.offsetHeight + 64 + 'px';
            headerSearch.style.left = '0';
            headerSearch.style.right = '0';
            headerSearch.style.padding = '12px 24px';
            headerSearch.style.background = 'var(--header-bg)';
            headerSearch.style.borderBottom = '1px solid var(--border-color)';
            headerSearch.style.backdropFilter = 'blur(20px)';
            headerSearch.style.maxWidth = '100%';

            mobileToggle.innerHTML = '<i class="fas fa-times"></i>';
        }
    });
}

// ===== Category Chip Active Toggle =====
document.querySelectorAll('.category-chip').forEach(chip => {
    chip.addEventListener('click', (e) => {
        e.preventDefault();
        document.querySelectorAll('.category-chip').forEach(c => c.classList.remove('active'));
        chip.classList.add('active');
    });
});

// ===== Smooth reveal for sections =====
const sectionObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
        }
    });
}, { threshold: 0.05 });

document.querySelectorAll('.section').forEach(section => {
    sectionObserver.observe(section);
});

// ===== Game card click effect =====
document.querySelectorAll('.game-card').forEach(card => {
    card.addEventListener('click', () => {
        card.style.transform = 'scale(0.97)';
        setTimeout(() => {
            card.style.transform = '';
        }, 150);
    });
});

// ===== Search input interaction =====
const searchInput = document.querySelector('.header__search input');
if (searchInput) {
    searchInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            const query = searchInput.value.trim();
            if (query) {
                alert(`"${query}" üçün axtarış nəticələri tezliklə əlavə olunacaq!`);
            }
        }
    });
}
