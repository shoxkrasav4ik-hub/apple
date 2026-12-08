/* ==========================================================================
   APPLE.COM SCROLL REVEAL, PRELOADER & PARALLAX ENGINE
   ========================================================================== */

document.addEventListener("DOMContentLoaded", () => {
    // 1. Preloader smooth dismissal
    const preloader = document.getElementById("apple-preloader");
    if (preloader) {
        setTimeout(() => {
            preloader.classList.add("hidden");
        }, 450);
    }

    // 2. IntersectionObserver for Scroll Reveal
    const revealElements = document.querySelectorAll(".reveal-up");
    const revealObserver = new IntersectionObserver(
        (entries, observer) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting) {
                    entry.target.classList.add("is-visible");
                    observer.unobserve(entry.target);
                }
            });
        },
        {
            threshold: 0.12,
            rootMargin: "0px 0px -40px 0px"
        }
    );

    revealElements.forEach((el) => revealObserver.observe(el));

    // 3. Subtle Scroll Parallax on Hero Media
    const parallaxContainers = document.querySelectorAll(".parallax-media img");
    let ticking = false;

    window.addEventListener("scroll", () => {
        if (!ticking) {
            window.requestAnimationFrame(() => {
                const scrollY = window.scrollY;
                parallaxContainers.forEach((img) => {
                    const rect = img.parentElement.getBoundingClientRect();
                    if (rect.top < window.innerHeight && rect.bottom > 0) {
                        const offset = rect.top * 0.08;
                        img.style.transform = `translateY(${offset}px) scale(1.03)`;
                    }
                });
                ticking = false;
            });
            ticking = true;
        }
    }, { passive: true });
});