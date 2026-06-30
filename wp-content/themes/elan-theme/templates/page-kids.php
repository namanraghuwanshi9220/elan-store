<?php
/**
 * Template Name: Kids Style Page
 */

get_header(); ?>

<!-- 1. Playful Kids Hero Section -->
<section class="kids-hero-section">
    <div class="kids-hero-container">
        <div class="kids-hero-card">
            <span class="kids-badge">SIZES 2T–18</span>
            <h1 class="kids-hero-title">Kids clothes, hand-selected by their own Stylist. v1</h1>
            <p class="kids-hero-subtext">No subscription required. Try on at home, keep only what you love. Items start at just $10.</p>
            <a href="<?php echo esc_url(site_url('/style-quiz')); ?>" class="kids-hero-btn">Get started</a>
        </div>
        <div class="kids-hero-image-placeholder">
            <!-- Agar aapke pass kids hero image hai toh use yahan reference karein -->
            <img src="<?php echo get_template_directory_uri(); ?>/assets/images/kids-hero-placeholder.jpg" alt="Kids Styling" class="kids-main-img" onerror="this.style.display='none'">
        </div>
    </div>
</section>

<!-- 2. Parents Benefits Grid (3 Columns) -->
<section class="kids-benefits-section">
    <h2 class="kids-section-title">Why parents love Élan Kids</h2>
    <div class="kids-benefits-grid">
        <div class="benefit-card">
            <span class="benefit-icon">🏷️</span>
            <h3>Budget-friendly</h3>
            <p>High-quality, durable everyday pieces starting at just $10. No subscription fees.</p>
        </div>
        <div class="benefit-card">
            <span class="benefit-icon">📦</span>
            <h3>Convenience of home</h3>
            <p>Skip the store lines. Let them try on clothes in the comfort of home. Free shipping both ways.</p>
        </div>
        <div class="benefit-card">
            <span class="benefit-icon">✨</span>
            <h3>Styles they love</h3>
            <p>We carry standard brands parents trust, styled uniquely for your kid's personality.</p>
        </div>
    </div>
</section>

<!-- 3. Gender Navigation Cards -->
<section class="kids-gender-section">
    <div class="gender-grid">
        <!-- Girls Section -->
        <div class="gender-card girls-card">
            <div class="gender-overlay">
                <h2>Girls Styling</h2>
                <p>Sizes 2T-18</p>
                <a href="<?php echo esc_url(site_url('/style-quiz')); ?>" class="gender-btn">Style for Girls</a>
            </div>
        </div>
        <!-- Boys Section -->
        <div class="gender-card boys-card">
            <div class="gender-overlay">
                <h2>Boys Styling</h2>
                <p>Sizes 2T-18</p>
                <a href="<?php echo esc_url(site_url('/style-quiz')); ?>" class="gender-btn">Style for Boys</a>
            </div>
        </div>
    </div>
</section>

<?php get_footer(); ?>
