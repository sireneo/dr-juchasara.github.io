// ===== PRELOADER =====
window.addEventListener('load', function() {
    const preloader = document.getElementById('preloader');
    if (preloader) {
        setTimeout(() => {
            preloader.style.opacity = '0';
            setTimeout(() => {
                preloader.style.display = 'none';
            }, 500);
        }, 500);
    }
});

// ===== NAVBAR SCROLL EFFECT =====
document.addEventListener('DOMContentLoaded', function() {
    const navbar = document.getElementById('navbar-example');
    const navLinks = document.querySelectorAll('.nav-link');
    const backToTopButton = document.getElementById('backToTop');
    const sections = document.querySelectorAll('section[id]');

    // Configuración inicial
    setupInitialState();

    // ===== SCROLL EVENTS =====
    window.addEventListener('scroll', function() {
        handleNavbarScroll();
        handleBackToTop();
        updateActiveNavLink();
    });

    // ===== SMOOTH SCROLL =====
    setupSmoothScroll();

    // ===== ANIMATIONS =====
    setupAnimations();

    // ===== COUNTERS =====
    setupCounters();

    // ===== TOOLTIPS =====
    setupTooltips();

    // ===== CURRENT YEAR =====
    updateCurrentYear();

    // ===== RESPONSIVE MENU =====
    setupResponsiveMenu();

    // ===== FUNCIONES =====
    function setupInitialState() {
        // Asegurar que el navbar tenga la clase inicial correcta
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        }

        // Mostrar elementos con animación
        document.body.style.opacity = '1';
    }

    function handleNavbarScroll() {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    }

    function handleBackToTop() {
        if (window.scrollY > 300) {
            backToTopButton.classList.add('visible');
        } else {
            backToTopButton.classList.remove('visible');
        }
    }

    function updateActiveNavLink() {
        const scrollPosition = window.scrollY + 100;

        sections.forEach(section => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.offsetHeight;
            const sectionId = section.getAttribute('id');

            if (scrollPosition >= sectionTop && scrollPosition < sectionTop + sectionHeight) {
                navLinks.forEach(link => {
                    link.classList.remove('active');
                    if (link.getAttribute('href') === `#${sectionId}`) {
                        link.classList.add('active');
                    }
                });
            }
        });
    }

    function setupSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function(e) {
                const targetId = this.getAttribute('href');

                if (targetId === '#' || !targetId.startsWith('#')) return;

                const targetElement = document.querySelector(targetId);

                if (targetElement) {
                    e.preventDefault();

                    // Cerrar navbar en móvil si está abierto
                    const navbarCollapse = document.getElementById('navbarNav');
                    if (navbarCollapse && navbarCollapse.classList.contains('show')) {
                        const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);
                        if (bsCollapse) bsCollapse.hide();
                    }

                    // Desplazamiento suave
                    window.scrollTo({
                        top: targetElement.offsetTop - 80,
                        behavior: 'smooth'
                    });

                    // Actualizar URL sin recargar
                    history.pushState(null, null, targetId);
                }
            });
        });
    }

    function setupAnimations() {
        const observerOptions = {
            threshold: 0.1,
            rootMargin: '0px 0px -50px 0px'
        };

        const observer = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('animate-in');
                }
            });
        }, observerOptions);

        // Observar elementos para animaciones
        const elementsToAnimate = document.querySelectorAll(
            '.card, .section-title, .hero-content, .hero-image-container, ' +
            '.profile-card, .specialization-card, .timeline-item, ' +
            '.certification-card, .experience-item, .publication-card, ' +
            '.project-card, .contact-method'
        );

        elementsToAnimate.forEach(el => {
            observer.observe(el);
        });
    }

    function setupCounters() {
        const counterObserver = new IntersectionObserver(function(entries) {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const counters = entry.target.querySelectorAll('.stat-number');
                    counters.forEach(counter => {
                        const target = parseInt(counter.getAttribute('data-count'));
                        animateCounter(counter, target);
                    });
                    counterObserver.unobserve(entry.target);
                }
            });
        }, { threshold: 0.5 });

        const heroSection = document.querySelector('.hero-section');
        if (heroSection) {
            counterObserver.observe(heroSection);
        }
    }

    function animateCounter(element, target, duration = 2000) {
        let start = 0;
        const increment = target / (duration / 16);
        const timer = setInterval(() => {
            start += increment;
            if (start >= target) {
                element.textContent = target + '+';
                clearInterval(timer);
            } else {
                element.textContent = Math.floor(start) + '+';
            }
        }, 16);
    }

    function setupTooltips() {
        const tooltipTriggerList = [].slice.call(document.querySelectorAll('[data-bs-toggle="tooltip"]'));
        tooltipTriggerList.map(function(tooltipTriggerEl) {
            return new bootstrap.Tooltip(tooltipTriggerEl);
        });
    }

    function updateCurrentYear() {
        const currentYear = new Date().getFullYear();
        const yearElements = document.querySelectorAll('.current-year');
        yearElements.forEach(element => {
            element.textContent = currentYear;
        });
    }

    function setupResponsiveMenu() {
        const navbarToggler = document.querySelector('.navbar-toggler');
        if (navbarToggler) {
            navbarToggler.addEventListener('click', function() {
                this.classList.toggle('active');
            });
        }
    }

    // ===== BACK TO TOP =====
    backToTopButton.addEventListener('click', function(e) {
        e.preventDefault();
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });

    // ===== FORM VALIDATION =====
    const forms = document.querySelectorAll('form');
    forms.forEach(form => {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            handleFormSubmit(this);
        });
    });

    function handleFormSubmit(form) {
        const inputs = form.querySelectorAll('input[required], textarea[required], select[required]');
        let isValid = true;

        inputs.forEach(input => {
            if (!input.value.trim()) {
                input.classList.add('is-invalid');
                isValid = false;
            } else {
                input.classList.remove('is-invalid');
                input.classList.add('is-valid');
            }
        });

        if (isValid) {
            showFormSuccess(form);
        }
    }

    function showFormSuccess(form) {
        const submitBtn = form.querySelector('button[type="submit"]');
        const originalText = submitBtn.innerHTML;
        const originalClass = submitBtn.className;

        submitBtn.innerHTML = '<i class="fas fa-spinner fa-spin me-2"></i> Enviando...';
        submitBtn.disabled = true;
        submitBtn.className = originalClass.replace('btn-primary', 'btn-secondary');

        setTimeout(() => {
            submitBtn.innerHTML = '<i class="fas fa-check me-2"></i> ¡Enviado!';
            submitBtn.className = originalClass.replace('btn-primary', 'btn-success');

            // Reset form
            form.reset();

            // Remove validation classes
            form.querySelectorAll('.is-valid').forEach(el => {
                el.classList.remove('is-valid');
            });

            // Reset button after 3 seconds
            setTimeout(() => {
                submitBtn.innerHTML = originalText;
                submitBtn.disabled = false;
                submitBtn.className = originalClass;
            }, 3000);
        }, 1500);
    }

    // ===== DARK MODE DETECTION =====
    function detectColorScheme() {
        const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
        if (prefersDark) {
            document.documentElement.setAttribute('data-theme', 'dark');
        } else {
            document.documentElement.setAttribute('data-theme', 'light');
        }
    }

    detectColorScheme();
    window.matchMedia('(prefers-color-scheme: dark)').addEventListener('change', detectColorScheme);

    // ===== SHARE FUNCTIONALITY =====
    function sharePage() {
        if (navigator.share) {
            navigator.share({
                title: document.title,
                text: 'Conoce a Santos Ireneo Juchasara Colque Ph.D. - Docente de Ingeniería Informática',
                url: window.location.href
            }).catch(console.error);
        } else {
            // Fallback
            copyToClipboard(window.location.href);
            showNotification('Enlace copiado al portapapeles', 'success');
        }
    }

    // ===== COPY TO CLIPBOARD =====
    function copyToClipboard(text) {
        navigator.clipboard.writeText(text).then(() => {
            showNotification('Copiado al portapapeles', 'success');
        }).catch(err => {
            console.error('Error al copiar: ', err);
            showNotification('Error al copiar', 'error');
        });
    }

    // ===== NOTIFICATIONS =====
    function showNotification(message, type = 'success') {
        const notification = document.createElement('div');
        notification.className = `notification notification-${type}`;
        notification.innerHTML = `
            <i class="fas fa-${type === 'success' ? 'check-circle' : 'exclamation-circle'}"></i>
            <span>${message}</span>
            <button class="notification-close">&times;</button>
        `;

        document.body.appendChild(notification);

        setTimeout(() => {
            notification.classList.add('show');
        }, 10);

        // Close button
        notification.querySelector('.notification-close').addEventListener('click', () => {
            closeNotification(notification);
        });

        // Auto close
        setTimeout(() => {
            closeNotification(notification);
        }, 3000);
    }

    function closeNotification(notification) {
        notification.classList.remove('show');
        setTimeout(() => {
            if (notification.parentNode) {
                document.body.removeChild(notification);
            }
        }, 300);
    }

    // ===== LAZY LOADING =====
    function setupLazyLoading() {
        const lazyImages = document.querySelectorAll('img[data-src]');

        const imageObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    const img = entry.target;
                    img.src = img.dataset.src;
                    img.removeAttribute('data-src');
                    observer.unobserve(img);
                }
            });
        });

        lazyImages.forEach(img => imageObserver.observe(img));
    }

    setupLazyLoading();

    // ===== HOVER EFFECTS =====
    const hoverCards = document.querySelectorAll('.card, .specialization-card, .certification-card');
    hoverCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-5px)';
        });

        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0)';
        });
    });

    // ===== KEYBOARD NAVIGATION =====
    document.addEventListener('keydown', function(e) {
        // Tab navigation focus styles
        if (e.key === 'Tab') {
            document.body.classList.add('keyboard-navigation');
        }
    });

    document.addEventListener('mousedown', function() {
        document.body.classList.remove('keyboard-navigation');
    });
});

// ===== PERFORMANCE OPTIMIZATION =====
window.addEventListener('load', function() {
    // Defer non-critical CSS
    const stylesheets = document.querySelectorAll('link[rel="stylesheet"]:not([media])');
    stylesheets.forEach(sheet => {
        sheet.media = 'all';
    });

    // Initialize service worker if available
    if ('serviceWorker' in navigator) {
        navigator.serviceWorker.register('/sw.js').catch(console.error);
    }
});

// ===== ERROR HANDLING =====
window.addEventListener('error', function(e) {
    console.error('Error capturado:', e.error);
});

// ===== OFFLINE DETECTION =====
window.addEventListener('online', function() {
    showNotification('Conexión restablecida', 'success');
});

window.addEventListener('offline', function() {
    showNotification('Sin conexión a internet', 'warning');
});
