<?php
/**
 * The default template for the front page / home page
 */

get_header(); ?>

<!-- 1. Stitch Fix Hero Banner Section -->
<section class="elan-hero-section" style="background-image: url('<?php echo get_template_directory_uri(); ?>/assets/images/gateway_d_hero3.png');">
    <div class="elan-hero-overlay"></div>
    <div class="elan-hero-container">
        <div class="elan-hero-card">
            <h1 class="elan-hero-title">“Why can’t I find jeans that fit?”</h1>
            <p class="elan-hero-subtext">Your Stylist sends pieces in your size, style and budget. Easy.</p>
            <a href="<?php echo esc_url(site_url('/style-quiz')); ?>" class="elan-hero-btn">
                Take the quiz, get $20 off
            </a>
        </div>
    </div>
</section>

<!-- 2. "How it Works" Section -->
<section class="how-it-works-section">
    <h2 class="section-title">How it Works</h2>
    
    <div class="steps-grid">
        <div class="step-card">
            <div class="step-icon-wrapper">
                <span class="step-number">1</span>
            </div>
            <h3 class="step-heading">Share your style</h3>
            <p class="step-desc">Take a quick style quiz to share your size, fit, and budget preferences with your personal stylist.</p>
        </div>

        <div class="step-card">
            <div class="step-icon-wrapper">
                <span class="step-number">2</span>
            </div>
            <h3 class="step-heading">Try on at home</h3>
            <p class="step-desc">Try on 5 hand-selected items in the comfort of your home. We only send clothes tailored just for you.</p>
        </div>

        <div class="step-card">
            <div class="step-icon-wrapper">
                <span class="step-number">3</span>
            </div>
            <h3 class="step-heading">Keep what you love</h3>
            <p class="step-desc">Keep your favorites and send back the rest in our prepaid envelope. Shipping and returns are always free.</p>
        </div>
    </div>
</section>

<section class="hp-banner">
<div class="hp-banner-main">
    <div class="hp-banner-content">

        <h2 class="hp-banner-title">
            Your best style journey starts here.
        </h2>

        <p class="hp-banner-text">
            Discover personalized looks for men & women,
            curated to match your style.
        </p>

        <a href="<?php echo home_url('/style-quiz'); ?>" class="hp-banner-btn">
            Take your style quiz
        </a>
</div>
    </div>

</section>

<?php get_footer(); ?>