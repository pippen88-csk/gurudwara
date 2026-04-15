document.addEventListener('DOMContentLoaded', () => {
    // Nav scroll effect
    const navbar = document.getElementById('navbar');
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Parallax effect for primary hero background
    const heroBg = document.getElementById('hero-bg');
    window.addEventListener('scroll', () => {
        const scrolled = window.scrollY;
        // Move opposite to scroll direction at slower speed
        if (scrolled < window.innerHeight) {
            heroBg.style.transform = `translate3d(0, ${scrolled * 0.4}px, 0)`;
        }
    });

    // Scroll reveal logic (Intersection Observer)
    const revealElements = document.querySelectorAll('.reveal');
    const revealObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('active');
                observer.unobserve(entry.target);
            }
        });
    }, {
        root: null,
        threshold: 0.15,
        rootMargin: "0px"
    });

    revealElements.forEach(el => revealObserver.observe(el));

    // Impact Counters logic
    const impactElements = document.querySelectorAll('.impact-num');
    let countersStarted = false;

    const startCounters = () => {
        impactElements.forEach(el => {
            const target = +el.getAttribute('data-target');
            const duration = 2000; // 2 seconds
            const stepTime = 20; 
            const steps = duration / stepTime;
            const increment = target / steps;
            let current = 0;

            const timer = setInterval(() => {
                current += increment;
                if (current >= target) {
                    el.innerText = target.toLocaleString();
                    clearInterval(timer);
                } else {
                    el.innerText = Math.ceil(current).toLocaleString();
                }
            }, stepTime);
        });
        countersStarted = true;
    };

    const impactSection = document.getElementById('impact');
    if (impactSection) {
        const counterObserver = new IntersectionObserver((entries) => {
            if (entries[0].isIntersecting && !countersStarted) {
                startCounters();
            }
        }, { threshold: 0.5 });
        counterObserver.observe(impactSection);
    }
});
