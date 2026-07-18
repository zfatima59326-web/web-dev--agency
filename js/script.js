/* =============================================
   JAVASCRIPT MAIN FILE
   =============================================
   1. Sticky Navbar
   2. Scroll Animations (AOS)
   3. Counter Animation
   4. Mobile Menu
   5. Scroll To Top
   6. Portfolio Hover
   7. Form Validation
   8. Active Nav Link
   ============================================= */

document.addEventListener('DOMContentLoaded', function () {

    /* ===== 1. STICKY NAVBAR ===== */
    const navbar = document.querySelector('.navbar');
    window.addEventListener('scroll', function () {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    /* ===== 2. SCROLL ANIMATIONS (AOS) ===== */
    // Initialize AOS (Animate On Scroll)
    if (typeof AOS !== 'undefined') {
        AOS.init({
            duration: 800,
            easing: 'ease-in-out',
            once: true,
            mirror: false,
            offset: 100
        });
    }

    /* ===== 3. COUNTER ANIMATION ===== */
    const counters = document.querySelectorAll('.counter');
    let countersAnimated = false;

    function animateCounters() {
        counters.forEach(counter => {
            const target = parseInt(counter.getAttribute('data-target'));
            const duration = 2000; // 2 seconds
            const step = Math.ceil(target / (duration / 16));
            let current = 0;

            const updateCounter = () => {
                current += step;
                if (current >= target) {
                    counter.textContent = target + '+';
                    // Add plus sign after number
                    if (counter.dataset.suffix) {
                        counter.textContent = target + counter.dataset.suffix;
                    } else {
                        counter.textContent = target + '+';
                    }
                    return;
                }
                counter.textContent = current + '+';
                requestAnimationFrame(updateCounter);
            };

            updateCounter();
        });
        countersAnimated = true;
    }

    // Trigger counter animation when statistics section is in view
    const statsSection = document.querySelector('.statistics-section');
    if (statsSection && counters.length > 0) {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting && !countersAnimated) {
                    animateCounters();
                }
            });
        }, { threshold: 0.5 });
        observer.observe(statsSection);
    }

    /* ===== 4. MOBILE MENU ===== */
    const navbarToggler = document.querySelector('.navbar-toggler');
    const navbarCollapse = document.querySelector('.navbar-collapse');

    if (navbarToggler) {
        // Close menu on link click (mobile)
        document.querySelectorAll('.nav-link').forEach(link => {
            link.addEventListener('click', function () {
                if (navbarCollapse.classList.contains('show')) {
                    navbarToggler.click();
                }
            });
        });
    }

    /* ===== 5. SCROLL TO TOP ===== */
    const scrollBtn = document.getElementById('scrollToTop');

    if (scrollBtn) {
        window.addEventListener('scroll', function () {
            if (window.scrollY > 300) {
                scrollBtn.classList.add('show');
            } else {
                scrollBtn.classList.remove('show');
            }
        });

        scrollBtn.addEventListener('click', function () {
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    }

    /* ===== 6. PORTFOLIO HOVER EFFECT ===== */
    // CSS handles most hover effects, but we can add additional interactivity here
    const portfolioItems = document.querySelectorAll('.portfolio-item');
    portfolioItems.forEach(item => {
        item.addEventListener('mouseenter', function () {
            // Additional hover effects can be added here
        });
    });

    /* ===== 7. FORM VALIDATION ===== */
    const contactForm = document.getElementById('contactForm');

    if (contactForm) {
        contactForm.addEventListener('submit', function (e) {
            e.preventDefault();

            const name = document.getElementById('name');
            const email = document.getElementById('email');
            const phone = document.getElementById('phone');
            const subject = document.getElementById('subject');
            const message = document.getElementById('message');
            let isValid = true;

            // Reset errors
            document.querySelectorAll('.error-message').forEach(el => el.remove());
            document.querySelectorAll('.form-control').forEach(el => {
                el.classList.remove('is-invalid');
            });

            // Validate Name
            if (!name.value.trim()) {
                showError(name, 'Please enter your name');
                isValid = false;
            }

            // Validate Email
            if (!email.value.trim()) {
                showError(email, 'Please enter your email');
                isValid = false;
            } else if (!isValidEmail(email.value)) {
                showError(email, 'Please enter a valid email address');
                isValid = false;
            }

            // Validate Phone (optional, but validate format if provided)
            if (phone.value.trim() && !isValidPhone(phone.value)) {
                showError(phone, 'Please enter a valid phone number');
                isValid = false;
            }

            // Validate Subject
            if (!subject.value.trim()) {
                showError(subject, 'Please enter a subject');
                isValid = false;
            }

            // Validate Message
            if (!message.value.trim()) {
                showError(message, 'Please enter your message');
                isValid = false;
            }

            if (isValid) {
                // Show success message (demo purpose)
                const alertDiv = document.createElement('div');
                alertDiv.className = 'alert alert-success mt-3';
                alertDiv.role = 'alert';
                alertDiv.innerHTML = '<i class="fas fa-check-circle me-2"></i> Thank you! Your message has been sent successfully. We will get back to you shortly.';
                contactForm.appendChild(alertDiv);

                // Reset form
                contactForm.reset();

                // Remove success message after 5 seconds
                setTimeout(() => {
                    alertDiv.remove();
                }, 5000);
            }
        });

        // Helper: Show error
        function showError(input, message) {
            input.classList.add('is-invalid');
            const error = document.createElement('div');
            error.className = 'error-message invalid-feedback';
            error.textContent = message;
            input.parentNode.appendChild(error);
        }

        // Helper: Validate email
        function isValidEmail(email) {
            return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
        }

        // Helper: Validate phone
        function isValidPhone(phone) {
            return /^[\d\s\+\-\(\)]{7,15}$/.test(phone);
        }

        // Clear errors on input
        document.querySelectorAll('.form-control').forEach(input => {
            input.addEventListener('input', function () {
                this.classList.remove('is-invalid');
                const error = this.parentNode.querySelector('.error-message');
                if (error) {
                    error.remove();
                }
            });
        });
    }

    /* ===== 8. ACTIVE NAV LINK ===== */
    const currentPage = window.location.pathname.split('/').pop() || 'index.html';
    document.querySelectorAll('.nav-link').forEach(link => {
        const linkPage = link.getAttribute('href');
        if (linkPage === currentPage) {
            link.classList.add('active');
        } else {
            link.classList.remove('active');
        }
    });

    /* ===== 9. SMOOTH SCROLL FOR ANCHOR LINKS ===== */
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            const targetId = this.getAttribute('href');
            if (targetId !== '#') {
                const targetElement = document.querySelector(targetId);
                if (targetElement) {
                    e.preventDefault();
                    targetElement.scrollIntoView({
                        behavior: 'smooth',
                        block: 'start'
                    });
                }
            }
        });
    });

});