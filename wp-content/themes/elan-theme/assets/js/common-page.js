document.addEventListener("DOMContentLoaded", () => {

      const header = document.querySelector(".site-header") || document.querySelector("header");
    
    if (header) {
        // Observe physical height changes of the header element directly
        const headerObserver = new ResizeObserver((entries) => {
            for (let entry of entries) {
                const exactHeight = entry.target.offsetHeight;
                document.documentElement.style.setProperty("--header-height", `${exactHeight}px`);
            }
        });
        
        // Start monitoring the header
        headerObserver.observe(header);
    }


    // 1. SELECT GENERIC TARGET ELEMENTS
    const hero = document.querySelector(".elan-editorial-hero");
    if (!hero) return;

    const heroContent = hero.querySelector(".hero-content");
    const title = document.getElementById("dynamic-quote");
    const desc = document.getElementById("dynamic-subtext");
    const image = document.getElementById("dynamic-image");
    const dots = hero.querySelectorAll(".hero-dot");

    if (!title || !desc || !image || !heroContent) return;

    // 2. PARSE THE DYNAMIC CONFIGURATION PASSED FROM PHP
    const rawSlides = hero.getAttribute("data-slides");
    if (!rawSlides) return;

    let slides = [];
    try {
        slides = JSON.parse(rawSlides);
    } catch (e) {
        console.error("Failed to parse slides data attribute:", e);
        return;
    }

    let current = 0;
    let timer = null;
    let startX = 0;

    // 3. PRELOAD STATIC ASSETS
    slides.forEach(slide => {
        const img = new Image();
        img.src = slide.image;
    });

    // 4. HELPER UTILITY FUNCTIONS
    function updateDots() {
        if (!dots.length) return;
        dots.forEach((dot, index) => {
            dot.classList.toggle("active", index === current);
        });
    }

    function changeSlide(index) {
        // Trigger fade exit state on content and image
        heroContent.classList.remove("show-content");
        heroContent.classList.add("fade-content");
        image.classList.add("fade-image");

        setTimeout(() => {
            current = index;
            const slide = slides[current];

            // Swap text contents
            title.textContent = slide.title;
            desc.textContent = slide.description;

            // Load next image asynchronously to avoid white flashing
            const nextImg = new Image();
            nextImg.src = slide.image;

            nextImg.onload = () => {
                image.src = nextImg.src;
                image.classList.remove("fade-image");
                image.classList.add("show-image");

                heroContent.classList.remove("fade-content");
                heroContent.classList.add("show-content");
            };

            updateDots();
        }, 600);
    }

    function autoSlide() {
        clearInterval(timer);
        timer = setInterval(() => {
            const next = (current + 1) % slides.length;
            changeSlide(next);
        }, 5000);
    }

    // 5. INTERACTIVE EVENT HANDLERS
    if (dots.length) {
        dots.forEach((dot, index) => {
            dot.addEventListener("click", () => {
                clearInterval(timer);
                changeSlide(index);
                autoSlide();
            });
        });
    }

    // Parallax Tilt Effect (Throttled via requestAnimationFrame)
    let isTilted = false;
    hero.addEventListener("mousemove", (e) => {
        if (!isTilted) {
            window.requestAnimationFrame(() => {
                const rect = hero.getBoundingClientRect();
                const x = (e.clientX - rect.left) / rect.width - 0.5;
                const y = (e.clientY - rect.top) / rect.height - 0.5;
                
                image.style.transform = `scale(1.08) translate(${x * 25}px, ${y * 25}px) rotateY(${x * 8}deg) rotateX(${-y * 6}deg)`;
                isTilted = false;
            });
            isTilted = true;
        }
    });

    hero.addEventListener("mouseleave", () => {
        image.style.transform = "scale(1.05)";
    });

    // Touch Swiping Controls for Mobile Devices
    hero.addEventListener("touchstart", (e) => {
        startX = e.touches[0].clientX;
    });

    hero.addEventListener("touchend", (e) => {
        const endX = e.changedTouches[0].clientX;
        const diffX = startX - endX;

        if (Math.abs(diffX) > 60) {
            const nextIndex = diffX > 0 
                ? (current + 1) % slides.length 
                : (current - 1 + slides.length) % slides.length;

            changeSlide(nextIndex);
            autoSlide();
        }
    });

    // 6. INITIALIZATION EXECUTION
    title.textContent = slides[0].title;
    desc.textContent = slides[0].description;
    image.src = slides[0].image;
    updateDots();

    setTimeout(() => {
        heroContent.classList.add("show-content");
    }, 100);

    autoSlide();
});