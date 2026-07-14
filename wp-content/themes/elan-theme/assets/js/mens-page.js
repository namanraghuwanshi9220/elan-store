/* ELAN HERO JS START */
document.addEventListener("DOMContentLoaded", () => {
    const title = document.getElementById("dynamic-quote");
    const desc = document.getElementById("dynamic-subtext");
    const image = document.getElementById("dynamic-image");
    const hero = document.querySelector(".elan-editorial-hero");
    const dots = document.querySelectorAll(".hero-dot");
    const heroContent = document.querySelector(".hero-content");

    if (!title || !desc || !image || !hero || !heroContent) {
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

    slides.forEach(slide => {
        const img = new Image();
        img.src = slide.image;
    });

    function updateDots() {
        if (!dots.length) return;
        dots.forEach(dot => dot.classList.remove("active"));
        if (dots[current]) {
            dots[current].classList.add("active");
        }
    }

    function changeSlide(index) {
        heroContent.classList.remove("show-content");
        heroContent.classList.add("fade-content");
        image.classList.add("fade-image");

        setTimeout(() => {
            current = index;
            const slide = slides[current];

            title.textContent = slide.title;
            desc.textContent = slide.description;

            const next = new Image();
            next.src = slide.image;

            next.onload = () => {
                image.src = next.src;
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
            let next = current + 1;
            if (next >= slides.length) {
                next = 0;
            }
            changeSlide(next);
        }, 5000);
    }

    if (dots.length) {
        dots.forEach((dot, index) => {
            dot.addEventListener("click", () => {
                clearInterval(timer);
                changeSlide(index);
                autoSlide();
            });
        });
    }

    hero.addEventListener("mousemove", (e) => {
        const rect = hero.getBoundingClientRect();
        const x = (e.clientX - rect.left) / rect.width - 0.5;
        const y = (e.clientY - rect.top) / rect.height - 0.5;
        image.style.transform = `scale(1.08) translate(${x * 25}px,${y * 25}px) rotateY(${x * 8}deg) rotateX(${-y * 6}deg)`;
    });

    hero.addEventListener("mouseleave", () => {
        image.style.transform = "scale(1.05)";
    });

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

    title.textContent = slides[0].title;
    desc.textContent = slides[0].description;
    image.src = slides[0].image;
    updateDots();

    setTimeout(() => {
        heroContent.classList.add("show-content");
    }, 100);

    autoSlide();
});
/* ELAN HERO JS END */