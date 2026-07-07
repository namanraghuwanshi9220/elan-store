document.addEventListener("DOMContentLoaded", () => {

    const title = document.getElementById("dynamic-quote");
    const desc = document.getElementById("dynamic-subtext");
    const image = document.getElementById("dynamic-image");
    const hero = document.querySelector(".elan-editorial-hero");
    const dots = document.querySelectorAll(".hero-dot");

    // Exit if required elements don't exist
    if (!title || !desc || !image || !hero) {
        return;
    }

    const slides = [
        {
            title: "I never have time to shop",
            description: "Your stylist handpicks outfits based on your size, lifestyle and budget.",
            image: "https://res.cloudinary.com/nyvax6v5/image/upload/v1782889128/ChatGPT_Image_Jul_1_2026_12_24_41_PM_rkoas5.png"
        },
        {
            title: "Upgrade Your Activewear",
            description: "Performance styles curated just for you.",
            image: "https://res.cloudinary.com/nyvax6v5/image/upload/v1782889126/12_24_47_PM_izsexz.png"
        },
        {
            title: "Sharp Looks For Every Meeting",
            description: "Professional tailoring delivered to your door.",
            image: "https://res.cloudinary.com/nyvax6v5/image/upload/v1782889112/ChatGPT_Image_Jul_1_2026_12_24_54_PM_h6v9br.png"
        },
        {
            title: "Weekend Style Made Effortless",
            description: "Relaxed fits designed for comfort and confidence.",
            image: "https://res.cloudinary.com/nyvax6v5/image/upload/v1782889109/ChatGPT_Image_Jul_1_2026_12_24_59_PM_fon2yq.png"
        }
    ];

    let current = 0;
    let timer;
    let startX = 0;

    // ===========================
    // PRELOAD IMAGES
    // ===========================

    slides.forEach(slide => {
        const img = new Image();
        img.src = slide.image;
    });

    // ===========================
    // LETTER ANIMATION
    // ===========================

    function animateLetters(text) {

        title.innerHTML = "";

        text.split("").forEach((letter, index) => {

            const span = document.createElement("span");

            span.innerHTML = letter === " " ? "&nbsp;" : letter;
            span.style.animationDelay = `${index * 0.03}s`;

            title.appendChild(span);

        });

    }

    // ===========================
    // DOT UPDATE
    // ===========================

    function updateDots() {

        if (!dots.length) return;

        dots.forEach(dot => dot.classList.remove("active"));

        if (dots[current]) {
            dots[current].classList.add("active");
        }

    }

    // ===========================
    // CHANGE SLIDE
    // ===========================

    function changeSlide(index) {

        title.classList.add("fade-text");
        desc.classList.add("fade-text");
        image.classList.add("fade-image");

        setTimeout(() => {

            current = index;

            const slide = slides[current];

            animateLetters(slide.title);

            desc.textContent = slide.description;

            const next = new Image();

            next.src = slide.image;

            next.onload = () => {

                image.src = next.src;

                image.classList.remove("fade-image");
                image.classList.add("show-image");

                title.classList.remove("fade-text");
                title.classList.add("show-text");

                desc.classList.remove("fade-text");
                desc.classList.add("show-text");

            };

            updateDots();

        }, 600);

    }

    // ===========================
    // AUTO SLIDER
    // ===========================

    function autoSlide() {

        clearInterval(timer);

        timer = setInterval(() => {

            let next = current + 1;

            if (next >= slides.length) {
                next = 0;
            }

            changeSlide(next);

        }, 5000);

    }

    // ===========================
    // DOT CLICK
    // ===========================

    if (dots.length) {

        dots.forEach((dot, index) => {

            dot.addEventListener("click", () => {

                clearInterval(timer);

                changeSlide(index);

                autoSlide();

            });

        });

    }

    // ===========================
    // PARALLAX
    // ===========================

    hero.addEventListener("mousemove", (e) => {

        const rect = hero.getBoundingClientRect();

        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;

        image.style.transform =
            `scale(1.08)
            translate(${x * 25}px,${y * 25}px)
            rotateY(${x * 8}deg)
            rotateX(${-y * 6}deg)`;

    });

    hero.addEventListener("mouseleave", () => {

        image.style.transform = "scale(1.05)";

    });

    // ===========================
    // TOUCH SWIPE
    // ===========================

    hero.addEventListener("touchstart", (e) => {

        startX = e.touches[0].clientX;

    });

    hero.addEventListener("touchend", (e) => {

        let endX = e.changedTouches[0].clientX;

        if (startX - endX > 60) {

            let next = current + 1;

            if (next >= slides.length) {
                next = 0;
            }

            changeSlide(next);

            autoSlide();

        }

        if (endX - startX > 60) {

            let prev = current - 1;

            if (prev < 0) {
                prev = slides.length - 1;
            }

            changeSlide(prev);

            autoSlide();

        }

    });

    // ===========================
    // INITIAL LOAD
    // ===========================

    animateLetters(slides[0].title);

    desc.textContent = slides[0].description;

    image.src = slides[0].image;

    updateDots();

    autoSlide();

});