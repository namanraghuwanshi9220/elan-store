<?php
/*
Template Name: Men's Page
*/

get_header();
?>

<section class="elan-editorial-hero">

    <!-- Background Slider -->
    <div class="hero-slider">

        <div class="hero-slide active">

            <img
                id="dynamic-image"
                src="https://res.cloudinary.com/nyvax6v5/image/upload/v1782889128/ChatGPT_Image_Jul_1_2026_12_24_41_PM_rkoas5.png"
                alt="ELAN Men"
                loading="eager"
                fetchpriority="high">

        </div>

    </div>

    <!-- Dark Overlay -->

    <div class="hero-overlay"></div>

    <!-- Hero Content -->

    <div class="hero-content">

        <span class="hero-label">
            ELAN MEN
        </span>

        <h1
            id="dynamic-quote"
            class="hero-title">
            I never have time to shop
        </h1>

        <p
            id="dynamic-subtext"
            class="hero-description">

            Your stylist handpicks outfits based on your size,
            lifestyle and budget.

        </p>

        <div class="hero-buttons">

            <a
                href="<?php echo esc_url(site_url('/style-quiz')); ?>"
                class="hero-btn">

                Take The Quiz

                <span>

                    →

                </span>

            </a>

        </div>

    </div>

    <!-- Slider Navigation -->

    <div class="hero-navigation">

        <span class="hero-dot active"></span>

        <span class="hero-dot"></span>

        <span class="hero-dot"></span>

        <span class="hero-dot"></span>

    </div>

    <!-- Scroll Down -->

    <div class="scroll-indicator">

        <span></span>

    </div>

</section>

<!-- Optional Categories -->

<section class="hero-categories">

    <div class="category-card">

        <h3>Casual</h3>

    </div>

    <div class="category-card">

        <h3>Business</h3>

    </div>

    <div class="category-card">

        <h3>Weekend</h3>

    </div>

    <div class="category-card">

        <h3>Accessories</h3>

    </div>

</section>

<?php get_footer(); ?>