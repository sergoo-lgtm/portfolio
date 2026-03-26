document.addEventListener('DOMContentLoaded', () => {
    // Loader
    const loader = document.querySelector('.loader-container');
    setTimeout(() => {
        loader.classList.add('hidden');
        initAnimations();
    }, 2000);

    // Particles
    createParticles();

    // Custom Cursor
    initCursor();

    // Navbar
    initNavbar();

    // Typing Effect
    initTyping();

    // Scroll Animations
    initScrollAnimations();

    // Counter Animation
    initCounters();

    // Skill Bars Animation
    initSkillBars();

    // Project Filter
    initProjectFilter();

    // Contact Form
    initContactForm();

    // 3D Card Effects
    init3DCards();

    // Magnetic Buttons
    initMagneticButtons();

    // Scroll Progress
    initScrollProgress();

    // Parallax Effects
    initParallax();

    // Morphing Shapes
    initMorphingShapes();

    // Sound Effects (Optional)
    initHoverSounds();

    // Tilt Effect on Images
    initTiltEffect();

    // Text Scramble Effect
    initTextScramble();

    // Smooth Scroll Links
    initSmoothScroll();
});

// Particles System
function createParticles() {
    const container = document.getElementById('particles');
    const particleCount = 100;

    for (let i = 0; i < particleCount; i++) {
        const particle = document.createElement('div');
        particle.className = 'particle';
        particle.style.left = Math.random() * 100 + '%';
        particle.style.top = Math.random() * 100 + '%';
        particle.style.animationDelay = Math.random() * 20 + 's';
        particle.style.animationDuration = (15 + Math.random() * 20) + 's';
        particle.style.opacity = 0.1 + Math.random() * 0.4;
        particle.style.width = (2 + Math.random() * 4) + 'px';
        particle.style.height = particle.style.width;
        
        const colors = ['#6366f1', '#ec4899', '#06b6d4'];
        particle.style.background = colors[Math.floor(Math.random() * colors.length)];
        
        container.appendChild(particle);
    }

    // Mouse interaction
    document.addEventListener('mousemove', (e) => {
        const particles = document.querySelectorAll('.particle');
        const mouseX = e.clientX / window.innerWidth;
        const mouseY = e.clientY / window.innerHeight;

        particles.forEach((particle, index) => {
            const speed = (index % 3 + 1) * 0.5;
            const x = (mouseX - 0.5) * 50 * speed;
            const y = (mouseY - 0.5) * 50 * speed;
            particle.style.transform = `translate(${x}px, ${y}px)`;
        });
    });
}

// Custom Cursor
function initCursor() {
    const cursor = document.querySelector('.cursor');
    const cursorDot = document.querySelector('.cursor-dot');
    const cursorRing = document.querySelector('.cursor-ring');

    if (!cursor) return;

    let mouseX = 0, mouseY = 0;
    let cursorX = 0, cursorY = 0;

    document.addEventListener('mousemove', (e) => {
        mouseX = e.clientX;
        mouseY = e.clientY;
    });

    function animateCursor() {
        cursorX += (mouseX - cursorX) * 0.15;
        cursorY += (mouseY - cursorY) * 0.15;

        cursorDot.style.left = mouseX + 'px';
        cursorDot.style.top = mouseY + 'px';
        cursorRing.style.left = cursorX + 'px';
        cursorRing.style.top = cursorY + 'px';

        requestAnimationFrame(animateCursor);
    }
    animateCursor();

    // Hover effect on interactive elements
    const interactiveElements = document.querySelectorAll('a, button, .project-card, .service-card, .skill-item');
    interactiveElements.forEach(el => {
        el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
        el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
    });

    // Hide cursor when leaving window
    document.addEventListener('mouseleave', () => {
        cursor.style.opacity = '0';
    });
    document.addEventListener('mouseenter', () => {
        cursor.style.opacity = '1';
    });
}

// Navbar
function initNavbar() {
    const navbar = document.querySelector('.navbar');
    const navToggle = document.querySelector('.nav-toggle');
    const navMenu = document.querySelector('.nav-menu');
    const navItems = document.querySelectorAll('.nav-item');

    window.addEventListener('scroll', () => {
        if (window.scrollY > 100) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }

        // Active nav item based on scroll position
        const sections = document.querySelectorAll('section');
        let current = '';
        
        sections.forEach(section => {
            const sectionTop = section.offsetTop - 200;
            if (scrollY >= sectionTop) {
                current = section.getAttribute('id');
            }
        });

        navItems.forEach(item => {
            item.classList.remove('active');
            if (item.getAttribute('href') === '#' + current) {
                item.classList.add('active');
            }
        });
    });

    // Mobile menu toggle
    navToggle.addEventListener('click', () => {
        navToggle.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close menu on link click
    navItems.forEach(item => {
        item.addEventListener('click', () => {
            navToggle.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });
}

// Typing Effect
function initTyping() {
    const typingText = document.querySelector('.typing-text');
    if (!typingText) return;

    const words = [
        'scalable APIs',
        'microservices',
        'cloud solutions',
        'database systems',
        'enterprise apps',
        'CI/CD pipelines'
    ];
    
    let wordIndex = 0;
    let charIndex = 0;
    let isDeleting = false;

    function type() {
        const currentWord = words[wordIndex];
        
        if (isDeleting) {
            typingText.textContent = currentWord.substring(0, charIndex - 1);
            charIndex--;
        } else {
            typingText.textContent = currentWord.substring(0, charIndex + 1);
            charIndex++;
        }

        let typeSpeed = isDeleting ? 50 : 100;

        if (!isDeleting && charIndex === currentWord.length) {
            typeSpeed = 2000;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            wordIndex = (wordIndex + 1) % words.length;
            typeSpeed = 500;
        }

        setTimeout(type, typeSpeed);
    }

    type();
}

// Scroll Animations
function initScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const delay = entry.target.dataset.delay || 0;
                setTimeout(() => {
                    entry.target.classList.add('animated');
                }, delay);
            }
        });
    }, observerOptions);

    document.querySelectorAll('[data-animate]').forEach(el => {
        observer.observe(el);
    });
}

// Counter Animation
function initCounters() {
    const counters = document.querySelectorAll('.stat-number');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const target = parseInt(entry.target.dataset.count);
                animateCounter(entry.target, target);
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    counters.forEach(counter => observer.observe(counter));
}

function animateCounter(element, target) {
    let current = 0;
    const increment = target / 60;
    const timer = setInterval(() => {
        current += increment;
        if (current >= target) {
            current = target;
            clearInterval(timer);
        }
        element.textContent = Math.floor(current) + '+';
    }, 25);
}

// Skill Bars Animation
function initSkillBars() {
    const skillItems = document.querySelectorAll('.skill-item');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const fill = entry.target.querySelector('.skill-fill');
                if (fill) {
                    const percentage = entry.target.dataset.percentage;
                    setTimeout(() => {
                        fill.style.width = percentage + '%';
                    }, 300);
                }
                observer.unobserve(entry.target);
            }
        });
    }, { threshold: 0.5 });

    skillItems.forEach(item => observer.observe(item));
}

// Project Filter
function initProjectFilter() {
    const filterBtns = document.querySelectorAll('.filter-btn');
    const projectCards = document.querySelectorAll('.project-card');

    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');
            
            const filter = btn.dataset.filter;
            
            projectCards.forEach((card, index) => {
                card.classList.remove('animated');
                
                setTimeout(() => {
                    if (filter === 'all' || card.dataset.category === filter) {
                        card.classList.remove('hidden');
                        card.style.display = '';
                        setTimeout(() => card.classList.add('animated'), 50);
                    } else {
                        card.classList.add('hidden');
                    }
                }, index * 100);
            });
        });
    });
}

// Contact Form
function initContactForm() {
    const form = document.getElementById('contactForm');
    const submitBtn = form.querySelector('.btn-submit');

    form.addEventListener('submit', (e) => {
        e.preventDefault();
        
        const originalContent = submitBtn.innerHTML;
        submitBtn.innerHTML = '<span class="btn-text">Sending...</span><i class="fas fa-spinner fa-spin"></i>';
        submitBtn.disabled = true;

        setTimeout(() => {
            submitBtn.innerHTML = '<span class="btn-text">Sent Successfully!</span><i class="fas fa-check"></i>';
            submitBtn.style.background = 'linear-gradient(135deg, #10b981 0%, #059669 100%)';

            setTimeout(() => {
                submitBtn.innerHTML = originalContent;
                submitBtn.style.background = '';
                submitBtn.disabled = false;
                form.reset();
            }, 2000);
        }, 1500);
    });

    // Input animations
    const inputs = form.querySelectorAll('input, textarea');
    inputs.forEach(input => {
        input.addEventListener('focus', () => {
            input.parentElement.classList.add('focused');
        });
        input.addEventListener('blur', () => {
            if (!input.value) {
                input.parentElement.classList.remove('focused');
            }
        });
    });
}

// 3D Card Effects
function init3DCards() {
    const cards = document.querySelectorAll('.project-card, .service-card, .info-card');
    
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 10;
            const rotateY = (centerX - x) / 10;
            
            card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateZ(10px)`;
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'perspective(1000px) rotateX(0) rotateY(0) translateZ(0)';
        });
    });

    // Skill category 3D effect
    const skillCategories = document.querySelectorAll('.skill-category');
    skillCategories.forEach(category => {
        category.addEventListener('mousemove', (e) => {
            const rect = category.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            category.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-10px)`;
        });
        
        category.addEventListener('mouseleave', () => {
            category.style.transform = '';
        });
    });
}

// Magnetic Buttons
function initMagneticButtons() {
    const buttons = document.querySelectorAll('.btn, .social-btn, .social-link');
    
    buttons.forEach(btn => {
        btn.addEventListener('mousemove', (e) => {
            const rect = btn.getBoundingClientRect();
            const x = e.clientX - rect.left - rect.width / 2;
            const y = e.clientY - rect.top - rect.height / 2;
            
            btn.style.transform = `translate(${x * 0.3}px, ${y * 0.3}px)`;
        });
        
        btn.addEventListener('mouseleave', () => {
            btn.style.transform = '';
        });
    });
}

// Scroll Progress
function initScrollProgress() {
    const progressBar = document.querySelector('.progress-bar');
    
    window.addEventListener('scroll', () => {
        const scrollTop = window.scrollY;
        const docHeight = document.documentElement.scrollHeight - window.innerHeight;
        const progress = (scrollTop / docHeight) * 100;
        
        if (progressBar) {
            progressBar.style.width = progress + '%';
        }
    });
}

// Parallax Effects
function initParallax() {
    const shapes = document.querySelectorAll('.shape');
    
    window.addEventListener('scroll', () => {
        const scrollY = window.scrollY;
        
        shapes.forEach((shape, index) => {
            const speed = (index + 1) * 0.3;
            shape.style.transform = `translateY(${scrollY * speed}px)`;
        });
    });

    // Mouse parallax for hero section
    const hero = document.querySelector('.hero');
    if (hero) {
        hero.addEventListener('mousemove', (e) => {
            const { clientX, clientY } = e;
            const x = (clientX / window.innerWidth - 0.5) * 30;
            const y = (clientY / window.innerHeight - 0.5) * 30;
            
            shapes.forEach((shape, index) => {
                const speed = (index + 1) * 2;
                shape.style.transform = `translate(${x * speed}px, ${y * speed}px)`;
            });
        });
    }
}

// Morphing Shapes
function initMorphingShapes() {
    const shapes = document.querySelectorAll('.shape');
    
    shapes.forEach((shape, index) => {
        let morphStep = 0;
        
        setInterval(() => {
            morphStep += 0.02;
            const scale = 1 + Math.sin(morphStep) * 0.3;
            const rotate = morphStep * (index + 1) * 10;
            shape.style.transform = `scale(${scale}) rotate(${rotate}deg)`;
        }, 50);
    });
}

// Sound Effects (Visual feedback instead)
function initHoverSounds() {
    const hoverElements = document.querySelectorAll('.btn, .nav-item, .project-card');
    
    hoverElements.forEach(el => {
        el.addEventListener('mouseenter', () => {
            el.style.transition = 'all 0.2s cubic-bezier(0.175, 0.885, 0.32, 1.275)';
        });
        
        el.addEventListener('click', () => {
            el.style.transform = 'scale(0.95)';
            setTimeout(() => {
                el.style.transform = '';
            }, 100);
        });
    });
}

// Tilt Effect
function initTiltEffect() {
    const tiltElements = document.querySelectorAll('.about-image, .code-window');
    
    tiltElements.forEach(el => {
        el.addEventListener('mousemove', (e) => {
            const rect = el.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;
            
            const centerX = rect.width / 2;
            const centerY = rect.height / 2;
            
            const rotateX = (y - centerY) / 20;
            const rotateY = (centerX - x) / 20;
            
            el.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg)`;
        });
        
        el.addEventListener('mouseleave', () => {
            el.style.transform = '';
        });
    });
}

// Text Scramble Effect
function initTextScramble() {
    const heroName = document.querySelector('.hero-name .name-line.accent');
    if (!heroName) return;

    const originalText = heroName.textContent;
    const chars = '!<>-_\\/[]{}—=+*^?#________';
    
    let iteration = 0;
    
    setInterval(() => {
        heroName.textContent = originalText
            .split('')
            .map((letter, index) => {
                if (index < iteration) {
                    return originalText[index];
                }
                return chars[Math.floor(Math.random() * chars.length)];
            })
            .join('');
        
        if (iteration >= originalText.length) {
            iteration = 0;
        }
        iteration += 1 / 3;
    }, 30);
}

// Smooth Scroll
function initSmoothScroll() {
    const links = document.querySelectorAll('a[href^="#"]');
    
    links.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const targetId = link.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
}

// Initialize all animations after loader
function initAnimations() {
    // Add initial animation to hero elements
    const heroElements = document.querySelectorAll('.hero-badge, .hero-name, .hero-typing, .hero-description, .hero-buttons, .hero-stats');
    heroElements.forEach((el, index) => {
        setTimeout(() => {
            el.style.opacity = '1';
            el.style.transform = 'translateY(0)';
        }, index * 100);
    });
}

// Console Easter Egg
console.log('%c🔥 Built with .NET & Passion', 'background: linear-gradient(135deg, #6366f1, #ec4899); color: white; padding: 15px 30px; font-size: 20px; font-weight: bold; border-radius: 10px;');
console.log('%cYousef Serag - Backend Developer', 'color: #6366f1; font-size: 14px;');

// Scroll-based reveal for sections
const revealSections = document.querySelectorAll('section');
const revealObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('revealed');
        }
    });
}, { threshold: 0.1 });

revealSections.forEach(section => revealObserver.observe(section));

// Dynamic floating icons animation
const floatIcons = document.querySelectorAll('.float-icon');
floatIcons.forEach((icon, index) => {
    icon.style.animationDelay = `${index * 0.5}s`;
});

// Service cards stagger animation
const serviceCards = document.querySelectorAll('.service-card');
const serviceObserver = new IntersectionObserver((entries) => {
    entries.forEach((entry, index) => {
        if (entry.isIntersecting) {
            setTimeout(() => {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0) rotateX(0)';
            }, index * 150);
            serviceObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.2 });

serviceCards.forEach(card => {
    card.style.opacity = '0';
    card.style.transform = 'translateY(50px)';
    serviceObserver.observe(card);
});

// Timeline items animation
const timelineItems = document.querySelectorAll('.timeline-item');
const timelineObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            timelineObserver.unobserve(entry.target);
        }
    });
}, { threshold: 0.3 });

timelineItems.forEach(item => timelineObserver.observe(item));

// Add ripple effect to buttons
document.querySelectorAll('.btn').forEach(btn => {
    btn.addEventListener('click', function(e) {
        const rect = this.getBoundingClientRect();
        const x = e.clientX - rect.left;
        const y = e.clientY - rect.top;
        
        const ripple = document.createElement('span');
        ripple.style.cssText = `
            position: absolute;
            background: rgba(255, 255, 255, 0.5);
            border-radius: 50%;
            transform: scale(0);
            animation: ripple 0.6s linear;
            pointer-events: none;
            left: ${x}px;
            top: ${y}px;
            width: 100px;
            height: 100px;
            margin-left: -50px;
            margin-top: -50px;
        `;
        
        this.style.position = 'relative';
        this.style.overflow = 'hidden';
        this.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// Add ripple animation keyframes
const style = document.createElement('style');
style.textContent = `
    @keyframes ripple {
        to {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(style);

// Project cards 3D flip effect
const projectCards = document.querySelectorAll('.project-card');
projectCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.zIndex = '10';
    });
    card.addEventListener('mouseleave', () => {
        card.style.zIndex = '1';
    });
});

// Glitch effect on hover
const glitchElement = document.querySelector('.hero-name');
if (glitchElement) {
    glitchElement.addEventListener('mouseenter', () => {
        glitchElement.style.animation = 'glitch 0.3s infinite';
    });
    glitchElement.addEventListener('mouseleave', () => {
        glitchElement.style.animation = '';
    });
}

// Add glitch keyframes
const glitchStyle = document.createElement('style');
glitchStyle.textContent = `
    @keyframes glitch {
        0% { transform: translate(0); }
        20% { transform: translate(-2px, 2px); }
        40% { transform: translate(-2px, -2px); }
        60% { transform: translate(2px, 2px); }
        80% { transform: translate(2px, -2px); }
        100% { transform: translate(0); }
    }
`;
document.head.appendChild(glitchStyle);

// Typewriter effect for code in window
const codeWindow = document.querySelector('.code-window');
if (codeWindow) {
    const lines = codeWindow.querySelectorAll('.code-line');
    let currentLine = 0;
    
    const typeWriter = () => {
        if (currentLine < lines.length) {
            lines[currentLine].style.opacity = '1';
            currentLine++;
            setTimeout(typeWriter, 100);
        }
    };
    
    // Start after a delay
    setTimeout(typeWriter, 2500);
}

// Smooth section transitions
document.querySelectorAll('section').forEach(section => {
    section.style.transition = 'opacity 0.5s ease, transform 0.5s ease';
});

// Contact items animation
const contactItems = document.querySelectorAll('.contact-item');
contactItems.forEach((item, index) => {
    item.style.opacity = '0';
    item.style.transform = 'translateX(-30px)';
    
    const observer = new IntersectionObserver((entries) => {
        if (entries[0].isIntersecting) {
            setTimeout(() => {
                item.style.opacity = '1';
                item.style.transform = 'translateX(0)';
            }, index * 150);
            observer.disconnect();
        }
    });
    
    observer.observe(item);
});

// Nav dots for sections
const createNavDots = () => {
    const existingDots = document.querySelector('.nav-dots');
    if (existingDots) existingDots.remove();
    
    const dots = document.createElement('div');
    dots.className = 'nav-dots';
    dots.style.cssText = `
        position: fixed;
        right: 30px;
        top: 50%;
        transform: translateY(-50%);
        display: flex;
        flex-direction: column;
        gap: 15px;
        z-index: 999;
    `;
    
    document.querySelectorAll('section').forEach(section => {
        const dot = document.createElement('a');
        dot.href = '#' + section.id;
        dot.style.cssText = `
            width: 12px;
            height: 12px;
            background: rgba(99, 102, 241, 0.3);
            border-radius: 50%;
            transition: all 0.3s ease;
            position: relative;
        `;
        
        dot.addEventListener('mouseenter', () => {
            dot.style.background = '#6366f1';
            dot.style.transform = 'scale(1.5)';
        });
        
        dot.addEventListener('mouseleave', () => {
            dot.style.background = 'rgba(99, 102, 241, 0.3)';
            dot.style.transform = 'scale(1)';
        });
        
        dot.addEventListener('click', (e) => {
            e.preventDefault();
            section.scrollIntoView({ behavior: 'smooth' });
        });
        
        dots.appendChild(dot);
    });
    
    document.body.appendChild(dots);
};

createNavDots();

// Update nav dots on scroll
window.addEventListener('scroll', () => {
    const dots = document.querySelectorAll('.nav-dots a');
    const sections = document.querySelectorAll('section');
    
    let currentSection = '';
    
    sections.forEach((section, index) => {
        const rect = section.getBoundingClientRect();
        if (rect.top <= window.innerHeight / 2 && rect.bottom >= window.innerHeight / 2) {
            currentSection = section.id;
        }
    });
    
    dots.forEach((dot, index) => {
        const section = sections[index];
        if (section && section.id === currentSection) {
            dot.style.background = '#6366f1';
            dot.style.boxShadow = '0 0 15px rgba(99, 102, 241, 0.5)';
        } else {
            dot.style.background = 'rgba(99, 102, 241, 0.3)';
            dot.style.boxShadow = 'none';
        }
    });
});

// Add reveal animations via CSS
const revealStyle = document.createElement('style');
revealStyle.textContent = `
    section {
        opacity: 0;
        transform: translateY(30px);
        transition: opacity 0.8s ease, transform 0.8s ease;
    }
    
    section.revealed {
        opacity: 1;
        transform: translateY(0);
    }
    
    .timeline-item {
        opacity: 0;
        transition: all 0.8s ease;
    }
    
    .timeline-item.visible {
        opacity: 1;
    }
    
    .timeline-item:nth-child(odd) {
        transform: translateX(-50px);
    }
    
    .timeline-item:nth-child(even) {
        transform: translateX(50px);
    }
    
    .timeline-item.visible:nth-child(odd),
    .timeline-item.visible:nth-child(even) {
        transform: translateX(0);
    }
`;
document.head.appendChild(revealStyle);

// Preload animations
window.addEventListener('load', () => {
    document.body.classList.add('loaded');
    
    // Trigger initial animations
    setTimeout(() => {
        document.querySelectorAll('[data-animate]').forEach(el => {
            const delay = el.dataset.delay || 0;
            setTimeout(() => {
                el.classList.add('animated');
            }, parseInt(delay));
        });
    }, 500);
});
