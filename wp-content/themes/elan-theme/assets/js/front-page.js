document.addEventListener("DOMContentLoaded", () => {
    
    const SCRIPT_VERSION = "1.0.1"; 
    const storedVersion = localStorage.getItem("app_js_version");

    if (storedVersion !== SCRIPT_VERSION) {
        localStorage.clear();
        sessionStorage.clear();
        localStorage.setItem("app_js_version", SCRIPT_VERSION);
        
    
        const url = new URL(window.location.href);
        url.searchParams.set("t", Date.now());
        window.location.replace(url.toString());
        return; 
    }

    // ==========================================================
    // 1. (HERO SLIDER)
    // ==========================================================
    const heroTitle = document.getElementById("dynamic-quote");
    const heroDesc = document.getElementById("dynamic-subtext");
    const heroImage = document.getElementById("dynamic-image");
    const heroContainer = document.querySelector(".elan-editorial-hero");
    const heroDots = document.querySelectorAll(".hero-dot");

    if (heroTitle && heroDesc && heroImage && heroContainer) {
        const heroSlides = [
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

        let currentHeroIndex = 0;
        let heroTimer;
        let startTouchX = 0;

      
        heroSlides.forEach(slide => {
            const img = new Image();
            img.src = `${slide.image}?v=${SCRIPT_VERSION}`;
        });

      
        function animateLetters(text) {
            heroTitle.innerHTML = "";
            const fragment = document.createDocumentFragment();

            [...text].forEach((letter, index) => {
                const span = document.createElement("span");
                span.innerHTML = letter === " " ? "&nbsp;" : letter;
                span.style.animationDelay = `${index * 0.03}s`;
                fragment.appendChild(span);
            });

            heroTitle.appendChild(fragment);
        }

      
        function updateHeroDots() {
            if (!heroDots.length) return;
            heroDots.forEach((dot, idx) => {
                dot.classList.toggle("active", idx === currentHeroIndex);
            });
        }

        function changeHeroSlide(index) {
            heroTitle.classList.add("fade-text");
            heroDesc.classList.add("fade-text");
            heroImage.classList.add("fade-image");

            setTimeout(() => {
                currentHeroIndex = index;
                const slide = heroSlides[currentHeroIndex];

                animateLetters(slide.title);
                heroDesc.textContent = slide.description;

                const nextImg = new Image();
                nextImg.src = `${slide.image}?v=${SCRIPT_VERSION}`;

                nextImg.onload = () => {
                    heroImage.src = nextImg.src;
                    heroImage.classList.remove("fade-image");
                    heroImage.classList.add("show-image");

                    heroTitle.classList.remove("fade-text");
                    heroTitle.classList.add("show-text");

                    heroDesc.classList.remove("fade-text");
                    heroDesc.classList.add("show-text");
                };

                updateHeroDots();
            }, 600);
        }
      function startAutoSlide() {
            clearInterval(heroTimer);
            heroTimer = setInterval(() => {
                const nextIndex = (currentHeroIndex + 1) % heroSlides.length;
                changeHeroSlide(nextIndex);
            }, 5000);
        }

        if (heroDots.length) {
            heroDots.forEach((dot, index) => {
                dot.addEventListener("click", () => {
                    clearInterval(heroTimer);
                    changeHeroSlide(index);
                    startAutoSlide();
                });
            });
        }

        let isMoving = false;
        heroContainer.addEventListener("mousemove", (e) => {
            if (!isMoving) {
                window.requestAnimationFrame(() => {
                    const rect = heroContainer.getBoundingClientRect();
                    const x = (e.clientX - rect.left) / rect.width - 0.5;
                    const y = (e.clientY - rect.top) / rect.height - 0.5;

                    heroImage.style.transform = `scale(1.08) translate(${x * 25}px, ${y * 25}px) rotateY(${x * 8}deg) rotateX(${-y * 6}deg)`;
                    isMoving = false;
                });
                isMoving = true;
            }
        });

        heroContainer.addEventListener("mouseleave", () => {
            heroImage.style.transform = "scale(1.05)";
        });


        heroContainer.addEventListener("touchstart", (e) => {
            startTouchX = e.touches[0].clientX;
        });

        heroContainer.addEventListener("touchend", (e) => {
            const endTouchX = e.changedTouches[0].clientX;
            const diffX = startTouchX - endTouchX;

            if (Math.abs(diffX) > 60) {
                let targetIndex;
                if (diffX > 0) {
                    targetIndex = (currentHeroIndex + 1) % heroSlides.length;
                } else {
                    targetIndex = (currentHeroIndex - 1 + heroSlides.length) % heroSlides.length;
                }
                changeHeroSlide(targetIndex);
                startAutoSlide();
            }
        });

   
        animateLetters(heroSlides[0].title);
        heroDesc.textContent = heroSlides[0].description;
        heroImage.src = `${heroSlides[0].image}?v=${SCRIPT_VERSION}`;
        updateHeroDots();
        startAutoSlide();
    }

    // ==========================================================
    // 2. (MOBILE STEPS SLIDER)
    // ==========================================================
    if (window.innerWidth <= 991) {
        const stepsSlider = document.querySelector(".steps-slider-mobile");
        const stepCards = document.querySelectorAll(".step-card");

        if (stepsSlider && stepCards.length > 0) {
            const dotsContainer = document.createElement("div");
            dotsContainer.className = "steps-slider-dots";

            stepCards.forEach((_, index) => {
                const dot = document.createElement("span");
                if (index === 0) dot.classList.add("active");
                dotsContainer.appendChild(dot);
            });

            stepsSlider.after(dotsContainer);
            const allStepDots = dotsContainer.querySelectorAll("span");

            //  (Better FPS on mobile scroll)
            let isScrolling = false;
            stepsSlider.addEventListener("scroll", () => {
                if (!isScrolling) {
                    window.requestAnimationFrame(() => {
                        let activeIndex = 0;
                        stepCards.forEach((card, i) => {
                            const rect = card.getBoundingClientRect();
                            if (rect.left < 150) {
                                activeIndex = i;
                            }
                        });

                        allStepDots.forEach((dot, idx) => {
                            dot.classList.toggle("active", idx === activeIndex);
                        });
                        isScrolling = false;
                    });
                    isScrolling = true;
                }
            });
        }
    }

    // ==========================================================
    // 3. (LOVED BY THOUSANDS)
    // ==========================================================
    const lovedTitle = document.getElementById("hero-title");
    const lovedDesc = document.getElementById("hero-description");

    if (lovedTitle && lovedDesc) {
        const lovedSlides = [
            {
                title: "Discover outfits made just for you",
                desc: "Tell us your style, size, and preferences, and we'll recommend looks you'll love."
            },
            {
                title: " 'Never know what to wear?' ",
                desc: "We'll help you build outfits you'll actually enjoy wearing."
            },
            {
                title: "Shopping made effortless",
                desc: "Answer a few questions and let our stylists do the rest."
            },
            {
                title: "Love every delivery",
                desc: "Keep what you love and send back the rest."
            }
        ];

        let currentLovedIndex = 0;

        function changeLovedSlide() {
            lovedTitle.classList.add("hero-exit");
            lovedDesc.classList.add("hero-exit");

            setTimeout(() => {
                currentLovedIndex = (currentLovedIndex + 1) % lovedSlides.length;

                lovedTitle.textContent = lovedSlides[currentLovedIndex].title;
                lovedDesc.textContent = lovedSlides[currentLovedIndex].desc;

                lovedTitle.classList.remove("hero-exit");
                lovedDesc.classList.remove("hero-exit");

                lovedTitle.classList.add("hero-enter");
                lovedDesc.classList.add("hero-enter");

                setTimeout(() => {
                    lovedTitle.classList.remove("hero-enter");
                    lovedDesc.classList.remove("hero-enter");
                }, 600);

            }, 300);
        }

        setInterval(changeLovedSlide, 3500);
    }

    // ==========================================================
    // 4. FAQ  (FAQ ACCORDION)
    // ==========================================================
    const faqQuestions = document.querySelectorAll(".faq-question");

    if (faqQuestions.length) {
        faqQuestions.forEach(question => {
            question.addEventListener("click", function () {
                const currentItem = this.parentElement;
                const currentAnswer = currentItem.querySelector(".faq-answer");
                const isCurrentlyActive = currentItem.classList.contains("active");

                // अन्य सभी FAQs को बंद करें
                document.querySelectorAll(".faq-item").forEach(item => {
                    if (item !== currentItem) {
                        item.classList.remove("active");
                        const answer = item.querySelector(".faq-answer");
                        if (answer) answer.style.display = "none";
                    }
                });

                if (isCurrentlyActive) {
                    currentItem.classList.remove("active");
                    if (currentAnswer) currentAnswer.style.display = "none";
                } else {
                    currentItem.classList.add("active");
                    if (currentAnswer) currentAnswer.style.display = "block";
                }
            });
        });
    }
});