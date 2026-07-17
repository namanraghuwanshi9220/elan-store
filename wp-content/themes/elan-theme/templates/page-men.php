<?php
/*
Template Name: Men's Page
*/

get_header();

// =========================================================================
// 1. CONFIGURE YOUR MEN'S PAGE SLIDES HERE
// =========================================================================
$men_slides = [
    [
        "title"       => "I never have time to shop",
        "description" => "Your stylist handpicks outfits based on your size, lifestyle and budget.",
        "image"       => "https://res.cloudinary.com/nyvax6v5/image/upload/v1782889128/ChatGPT_Image_Jul_1_2026_12_24_41_PM_rkoas5.png"
    ],
    [
        "title"       => "Upgrade Your Activewear",
        "description" => "Performance styles curated just for you.",
        "image"       => "https://res.cloudinary.com/nyvax6v5/image/upload/v1782889126/12_24_47_PM_izsexz.png"
    ],
    [
        "title"       => "Meeting Ready Style",
        "description" => "Professional tailoring delivered to your door.",
        "image"       => "https://res.cloudinary.com/nyvax6v5/image/upload/v1782889112/ChatGPT_Image_Jul_1_2026_12_24_54_PM_h6v9br.png"
    ],
    [
        "title"       => "Weekend Style Made Effortless",
        "description" => "Relaxed fits designed for comfort and confidence.",
        "image"       => "https://res.cloudinary.com/nyvax6v5/image/upload/v1782889109/ChatGPT_Image_Jul_1_2026_12_24_59_PM_fon2yq.png"
    ]
];
?>

<!-- 2. INJECT THE SLIDES DATA INTO THE MAIN SECTION CONTAINER -->
<section class="elan-editorial-hero" data-slides="<?php echo esc_attr( json_encode( $men_slides ) ); ?>">

    <!-- Background Slider -->
    <div class="hero-slider">
        <div class="hero-slide active">
            <!-- First slide image as initial fallback -->
            <img
                id="dynamic-image"
                src="<?php echo esc_url( $men_slides[0]['image'] ); ?>"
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

        <!-- First slide title as initial fallback -->
        <h1 id="dynamic-quote" class="hero-title">
            <?php echo esc_html( $men_slides[0]['title'] ); ?>
        </h1>

        <!-- First slide description as initial fallback -->
        <p id="dynamic-subtext" class="hero-description">
            <?php echo esc_html( $men_slides[0]['description'] ); ?>
        </p>

        <div class="hero-buttons">
            <a href="<?php echo esc_url(site_url('/style-quiz')); ?>" class="hero-btn">
                Take The Quiz
                <span>→</span>
            </a>
        </div>
    </div>

    <!-- 3. RENDER SLIDER DOTS DYNAMICALLY BASED ON ARRAY SIZE -->
    <div class="hero-navigation">
        <?php foreach ( $men_slides as $index => $slide ) : ?>
            <span class="hero-dot <?php echo $index === 0 ? 'active' : ''; ?>"></span>
        <?php endforeach; ?>
    </div>

    <!-- Scroll Down -->
    <div class="scroll-indicator">
        <span></span>
    </div>

</section>

<!-- ==========================================================================
     SECTION 2: HOW IT WORKS (ELAN LUXURY CURATION)
     ========================================================================== -->
<section class="elan-how-it-works">
    <div class="elan-container">
        
        <!-- Editorial Section Header -->
        <div class="works-header">
            <span class="works-tag">The Experience</span>
            <h2 class="works-title">How It Works</h2>
            <p class="works-subtitle">Personalized style, powered by <span class="accent-text">real humans</span> and AI.</p>
            <div class="works-accent-line"></div>
            <h3 class="works-promo">Try for free before you buy</h3>
        </div>

        <!-- 3-Column Luxury Steps Grid -->
        <div class="steps-grid">
            
            <!-- STEP 1 CARD -->
            <div class="step-card">
                <div class="step-media-container">
                    <span class="step-number">01</span>
                    <img 
                        class="step-main-img" 
                        src="https://res.cloudinary.com/nyvax6v5/image/upload/v1782972858/2_2026_11_40_58AM_fn8hhd.png" 
                        alt="ELAN Style Quiz Experience" 
                        loading="lazy">
                </div>
                
                <div class="step-footer">
                    <div class="step-icon">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                            <path d="M16 4h2a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V6a2 2 0 0 1 2-2h2"></path>
                            <rect x="8" y="2" width="8" height="4" rx="1" ry="1"></rect>
                            <path d="M9 12h6M9 16h6"></path>
                        </svg>
                    </div>
                    <div class="step-text">
                        <h4>Take your style quiz</h4>
                        <p>Share your style, fit & budget in just a few minutes.</p>
                    </div>
                </div>
            </div>

            <!-- STEP 2 CARD -->
            <div class="step-card">
                <div class="step-media-container">
                    <span class="step-number">02</span>
                    <img 
                        class="step-main-img" 
                        src="https://res.cloudinary.com/nyvax6v5/image/upload/v1782972862/l2_2026_11_41_10AM_z3xv9r.png" 
                        alt="ELAN Expert Stylists" 
                        loading="lazy">
                    
                    <div class="curator-floating-badge">
                        <span class="badge-spark">✦</span>
                        <p>Your Stylist is curating your Fix</p>
                        <span class="heart-icon">♥</span>
                    </div>
                </div>
                
                <div class="step-footer">
                    <div class="step-icon">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                            <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path>
                            <circle cx="12" cy="7" r="4"></circle>
                        </svg>
                    </div>
                    <div class="step-text">
                        <h4>Match with your (Human!) Stylist</h4>
                        <p>Get pieces selected just for you by an expert who gets your style.</p>
                    </div>
                </div>
            </div>

            <!-- STEP 3 CARD -->
            <div class="step-card">
                <div class="step-media-container">
                    <span class="step-number">03</span>
                    <img 
                        class="step-main-img" 
                        src="https://res.cloudinary.com/nyvax6v5/image/upload/v1782972865/2_202611_41_22AM_mujpop.png" 
                        alt="ELAN Premium Benefit" 
                        loading="lazy">
                    
                    <div class="discount-floating-badge">
                        <span class="benefit-label">Your Style. Delivered.</span>
                        <h5>$20 OFF</h5>
                        <p>your first Fix</p>
                    </div>
                </div>
                
                <div class="step-footer">
                    <div class="step-icon">
                        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                            <path d="M20.59 13.41l-7.17 7.17a2 2 0 0 1-2.83 0L2 12V2h10l8.59 8.59a2 2 0 0 1 0 2.82z"></path>
                            <line x1="7" y1="7" x2="7.01" y2="7"></line>
                        </svg>
                    </div>
                    <div class="step-text">
                        <h4>Get $20 off your first Fix</h4>
                        <p>Try everything on at home. Keep what you love, return the rest.</p>
                    </div>
                </div>
            </div>

        </div>

    </div>
</section>

<!-- ELAN WHAT YOU GET SECTION START -------------------------------->

<section class="elan-what-you-get-section">
    <div class="elan-container">

        <!-- Top Value Props Bar -->
        <div class="elan-props-bar">
            <div class="elan-prop-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="1" y="3" width="15" height="13" rx="2" ry="2"></rect>
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                    <circle cx="5.5" cy="18.5" r="2.5"></circle>
                    <circle cx="18.5" cy="18.5" r="2.5"></circle>
                </svg>
                <span>Free shipping &amp; returns</span>
            </div>
            <div class="elan-prop-divider"></div>
            <div class="elan-prop-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                    <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
                <span>Try at home</span>
            </div>
            <div class="elan-prop-divider"></div>
            <div class="elan-prop-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
                <span>Only pay for what you keep</span>
            </div>
        </div>

        <!-- Main Content Split Grid -->
        <div class="elan-why-grid">
            
            <!-- Left Info Block -->
            <div class="elan-why-info">
                <span class="elan-why-tag">Curated For You</span>
                <h2 class="elan-why-title">What You Get</h2>
                <p class="elan-why-desc">Handpicked pieces. Perfect fits. Personalized for your life.</p>
                <a href="<?php echo esc_url(site_url('/style-quiz')); ?>" class="elan-why-btn">Take your style quiz</a>
            </div>

            <!-- Right 4-Column Grid -->
            <div class="elan-why-items">
                
                <!-- Item 1 -->
                <div class="elan-get-item">
                    <div class="elan-get-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="12" cy="7" r="4"></circle>
                            <path d="M5.5 21c0-4 3.5-7 6.5-7s6.5 3 6.5 7"></path>
                        </svg>
                    </div>
                    <h4 class="elan-get-item-title">Handpicked Outfits</h4>
                    <p class="elan-get-item-text">Pieces chosen just for your style, fit &amp; preferences.</p>
                </div>

                <!-- Item 2 -->
                <div class="elan-get-item">
                    <div class="elan-get-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M15 3H9L7.5 5.5H4v4h2v11.5h12V9.5h2v-4h-3.5L15 3z"></path>
                        </svg>
                    </div>
                    <h4 class="elan-get-item-title">Perfect Fit</h4>
                    <p class="elan-get-item-text">Sizes and fits selected that actually work for you.</p>
                </div>

                <!-- Item 3 -->
                <div class="elan-get-item">
                    <div class="elan-get-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                            <rect x="3" y="4" width="18" height="16" rx="2" ry="2"></rect>
                            <line x1="16" y1="2" x2="16" y2="6"></line>
                            <line x1="8" y1="2" x2="8" y2="6"></line>
                            <line x1="3" y1="10" x2="21" y2="10"></line>
                        </svg>
                    </div>
                    <h4 class="elan-get-item-title">Try at Home</h4>
                    <p class="elan-get-item-text">Try everything at home. Keep what you love.</p>
                </div>

                <!-- Item 4 -->
                <div class="elan-get-item">
                    <div class="elan-get-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M3 12a9 9 0 0 1 15-6.7L18 8"></path>
                            <path d="M16 3h4v4"></path>
                            <path d="M21 12a9 9 0 0 1-15 6.7L6 16"></path>
                            <path d="M8 21H4v-4"></path>
                        </svg>
                    </div>
                    <h4 class="elan-get-item-title">Easy Returns</h4>
                    <p class="elan-get-item-text">Free returns. No hassle, no hidden fees.</p>
                </div>

            </div>

        </div>

    </div>
</section>
<?php get_template_part('templates/template-parts/faq'); ?>
<?php get_footer(); ?>