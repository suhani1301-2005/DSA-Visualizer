// ==================== FLOATING PARTICLES ==================== //
function createFloatingParticles() {
    const container = document.querySelector('.floating-particles');
    
    for (let i = 0; i < 5; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        container.appendChild(particle);
    }
}

// ==================== SMOOTH SCROLL ==================== //
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ==================== NAVBAR SCROLL EFFECT ==================== //
let lastScrollTop = 0;
const navbar = document.querySelector('.navbar');

window.addEventListener('scroll', function () {
    let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

    if (scrollTop > 100) {
        navbar.style.background = 'rgba(10, 14, 39, 0.85)';
        navbar.style.borderBottomColor = 'rgba(139, 92, 246, 0.3)';
    } else {
        navbar.style.background = 'rgba(10, 14, 39, 0.7)';
        navbar.style.borderBottomColor = 'rgba(139, 92, 246, 0.2)';
    }

    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ==================== BUTTON INTERACTIONS ==================== //
const ctaButton = document.querySelector('.cta-button');
if (ctaButton) {
    ctaButton.addEventListener('click', function () {
        // Redirect to data structures page
        window.location.href = '/data-structures';
    });

    ctaButton.addEventListener('mouseenter', function () {
        this.style.transform = 'translateY(-5px)';
    });

    ctaButton.addEventListener('mouseleave', function () {
        this.style.transform = 'translateY(-3px)';
    });
}

// ==================== EXPLORE BUTTON INTERACTIONS ==================== //
const exploreButtons = document.querySelectorAll('.explore-btn');
exploreButtons.forEach(button => {
    button.addEventListener('click', function (e) {
        // Get the card's data structure type
        const card = this.closest('.card');
        const title = card.querySelector('.card-title').textContent.toLowerCase().replace(' ', '-');
        
        console.log(`Navigating to ${title} page`);
        // In a full application, this would navigate to the respective page
        // window.location.href = `/${title}`;
    });

    button.addEventListener('mouseenter', function () {
        const card = this.closest('.card');
        card.style.transform = 'translateY(-15px)';
    });

    button.addEventListener('mouseleave', function () {
        const card = this.closest('.card');
        card.style.transform = 'translateY(-10px)';
    });
});

// ==================== CARD HOVER EFFECTS ==================== //
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
    card.addEventListener('mouseenter', function () {
        cards.forEach(c => {
            if (c !== this) {
                c.style.opacity = '0.7';
            }
        });
    });

    card.addEventListener('mouseleave', function () {
        cards.forEach(c => {
            c.style.opacity = '1';
        });
    });
});

// ==================== DROPDOWN MENU KEYBOARD SUPPORT ==================== //
const dropdownBtn = document.querySelector('.dropdown-btn');
const dropdownContent = document.querySelector('.dropdown-content');

if (dropdownBtn) {
    dropdownBtn.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            dropdownContent.style.display = 
                dropdownContent.style.display === 'block' ? 'none' : 'block';
        }
        
        if (e.key === 'Escape') {
            dropdownContent.style.display = 'none';
        }
    });
}

// Close dropdown when clicking outside
document.addEventListener('click', function (e) {
    if (!e.target.closest('.dropdown')) {
        if (dropdownContent) {
            dropdownContent.style.display = 'none';
        }
    }
});

// ==================== INTERSECTION OBSERVER FOR ANIMATIONS ==================== //
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -100px 0px'
};

const observer = new IntersectionObserver(function (entries) {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.animationPlayState = 'running';
        }
    });
}, observerOptions);

// Observe all cards
cards.forEach(card => {
    observer.observe(card);
});

// ==================== DROPDOWN LINKS KEYBOARD NAVIGATION ==================== //
const dropdownLinks = document.querySelectorAll('.dropdown-content a');
dropdownLinks.forEach((link, index) => {
    link.addEventListener('keydown', function (e) {
        if (e.key === 'ArrowDown') {
            e.preventDefault();
            const nextLink = dropdownLinks[index + 1];
            if (nextLink) nextLink.focus();
        }
        
        if (e.key === 'ArrowUp') {
            e.preventDefault();
            const prevLink = dropdownLinks[index - 1];
            if (prevLink) {
                prevLink.focus();
            } else {
                dropdownBtn.focus();
            }
        }
    });
});

// ==================== PAGE LOAD ANIMATIONS ==================== //
window.addEventListener('load', function () {
    // Trigger animations
    const heroContent = document.querySelector('.hero-content');
    if (heroContent) {
        heroContent.style.animation = 'fadeInUp 1s ease-out';
    }
});

// ==================== RIPPLE EFFECT ANIMATION ==================== //
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            width: 100px;
            height: 100px;
            opacity: 0;
            transform: translate(-50%, -50%);
        }
    }
`;
document.head.appendChild(style);

// ==================== PARTICLE ANIMATION ENHANCEMENT ==================== //
function enhanceParticleAnimation() {
    const particles = document.querySelectorAll('.particle');
    
    particles.forEach((particle, index) => {
        const randomX = Math.random() * window.innerWidth;
        const randomY = Math.random() * window.innerHeight;
        const randomSize = Math.random() * 6 + 2;
        const randomDuration = Math.random() * 15 + 15;
        
        particle.style.left = randomX + 'px';
        particle.style.top = randomY + 'px';
        particle.style.width = randomSize + 'px';
        particle.style.height = randomSize + 'px';
    });
}

// ==================== INITIALIZATION ==================== //
document.addEventListener('DOMContentLoaded', function () {
    createFloatingParticles();
    enhanceParticleAnimation();
    
    // Add touch support for mobile
    if (window.innerWidth <= 768) {
        cards.forEach(card => {
            card.addEventListener('touchstart', function () {
                this.style.transform = 'translateY(-10px)';
            });
            
            card.addEventListener('touchend', function () {
                this.style.transform = 'translateY(0)';
            });
        });
    }
});

// ==================== WINDOW RESIZE HANDLER ==================== //
let resizeTimer;
window.addEventListener('resize', function () {
    clearTimeout(resizeTimer);
    resizeTimer = setTimeout(function () {
        // Recalculate responsive elements if needed
        console.log('Window resized');
    }, 250);
});

// ==================== ACCESSIBILITY IMPROVEMENTS ==================== //
// Ensure all interactive elements are keyboard accessible
document.addEventListener('keydown', function (e) {
    // Skip to main content with Ctrl+Alt+M
    if (e.ctrlKey && e.altKey && e.key === 'm') {
        document.querySelector('.hero-content')?.focus();
    }
});
