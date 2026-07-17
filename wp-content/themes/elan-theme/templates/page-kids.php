<?php
/**
 * Template Name: Kids Style Page
 */

get_header(); 

// =========================================================================
// 1. CONFIGURE YOUR KIDS' PAGE SLIDES HERE
// =========================================================================
$kids_slides = [
    [
        "title"       => "Smart outfits, suggested .",
        "description" => "Our designers and advanced AI analyze fit and style data to suggest the perfect outfits for your kid. No subscription required.",
        "image"       => get_template_directory_uri() . '/assets/css/images/kid-image-1.png'
    ],
    [
        "title"       => "Playproof styles.",
        "description" => "Skip the dressing rooms. Get custom styling recommendations tailored uniquely to your kid's active lifestyle and growth.",
        "image"       => get_template_directory_uri() . '/assets/css/images/kid-image-2.png'
    ],
    [
        "title"       => "The easy way to style.",
        "description" => "We use real designer insights and smart data to suggest durable, everyday essentials starting at just $10.",
        "image"       => get_template_directory_uri() . '/assets/css/images/kid-image-3.png'
    ]
];
?>

<!-- 2. INJECT THE SLIDES DATA INTO THE MAIN SECTION CONTAINER -->
<section class="elan-editorial-hero" data-slides="<?php echo esc_attr( json_encode( $kids_slides ) ); ?>">

    <!-- Background Slider -->
    <div class="hero-slider">
        <div class="hero-slide active">
            <!-- First slide image as initial fallback -->
            <img
                id="dynamic-image"
                src="<?php echo esc_url( $kids_slides[0]['image'] ); ?>"
                alt="ELAN Kids"
                loading="eager"
                fetchpriority="high">
        </div>
    </div>

    <!-- Dark Overlay -->
    <div class="hero-overlay"></div>

<div class="hero-watermark">ÉLAN</div>
    <!-- Hero Content -->
    <div class="hero-content">
        <span class="hero-label">
            ELAN Kid's
        </span>

        <!-- First slide title as initial fallback -->
        <h1 id="dynamic-quote" class="hero-title">
            <?php echo esc_html( $kids_slides[0]['title'] ); ?>
        </h1>

        <!-- First slide description as initial fallback -->
        <p id="dynamic-subtext" class="hero-description">
            <?php echo esc_html( $kids_slides[0]['description'] ); ?>
        </p>

        <div class="hero-buttons">
            <a href="<?php echo esc_url(site_url('/style-quiz')); ?>" class="hero-btn">
                Get Started
                <span>→</span>
            </a>
        </div>
    </div>

    <!-- 3. RENDER SLIDER DOTS DYNAMICALLY BASED ON ARRAY SIZE -->
    <div class="hero-navigation">
        <?php foreach ( $kids_slides as $index => $slide ) : ?>
            <span class="hero-dot <?php echo $index === 0 ? 'active' : ''; ?>"></span>
        <?php endforeach; ?>
    </div>

    <!-- Scroll Down -->
    <div class="scroll-indicator">
        <span></span>
    </div>

</section>

<!-- ==========================================================================
     SECTION 2: KIDS GENDER NAVIGATION CARDS
     ========================================================================== -->
<section class="kids-gender-section" style="padding: 90px 8%; background: #fff;">
    <div class="elan-container">
        <div class="works-header" style="margin-bottom: 50px; text-align: center;">
            <span class="works-tag">Shop By Category</span>
            <h2 class="works-title" style="font-size: clamp(32px, 4vw, 48px);">Styles For Everyone</h2>
            <div class="works-accent-line"></div>
        </div>
        
        <div class="gender-grid" style="display: grid; grid-template-columns: repeat(2, 1fr); gap: 30px;">
            <!-- Girls Section -->
            <div class="gender-card girls-card" style="position: relative; overflow: hidden; border-radius: 28px; height: 350px; background: #FAF8F5; border: 1px solid rgba(0,0,0,0.05); display: flex; align-items: flex-end; padding: 40px; box-shadow: 0 10px 30px rgba(0,0,0,0.02);">
                <div class="gender-overlay">
                    <h3 style="font-family: 'Playfair Display', serif; font-size: 32px; color: var(--black); margin-bottom: 8px;">Girls Styling</h3>
                    <p style="font-size: 14px; color: #555; margin-bottom: 24px; font-weight: 600;">Sizes 2T-18</p>
                    <a href="<?php echo esc_url(site_url('/style-quiz')); ?>" class="hero-btn" style="padding: 14px 28px; font-size: 14px; background: var(--black); color: #fff;">Style for Girls</a>
                </div>
            </div>
            
            <!-- Boys Section -->
            <div class="gender-card boys-card" style="position: relative; overflow: hidden; border-radius: 28px; height: 350px; background: #FAF8F5; border: 1px solid rgba(0,0,0,0.05); display: flex; align-items: flex-end; padding: 40px; box-shadow: 0 10px 30px rgba(0,0,0,0.02);">
                <div class="gender-overlay">
                    <h3 style="font-family: 'Playfair Display', serif; font-size: 32px; color: var(--black); margin-bottom: 8px;">Boys Styling</h3>
                    <p style="font-size: 14px; color: #555; margin-bottom: 24px; font-weight: 600;">Sizes 2T-18</p>
                    <a href="<?php echo esc_url(site_url('/style-quiz')); ?>" class="hero-btn" style="padding: 14px 28px; font-size: 14px; background: var(--black); color: #fff;">Style for Boys</a>
                </div>
            </div>
        </div>
    </div>
</section>

<!-- ==========================================================================
     SECTION 3: HOW IT WORKS (KIDS EDITION)
     ========================================================================== -->
<section class="elan-how-it-works">
    <div class="elan-container">
        
        <div class="works-header">
            <span class="works-tag">The Experience</span>
            <h2 class="works-title">How It Works</h2>
            <p class="works-subtitle">Personalized style, powered by <span class="accent-text">real humans</span> and AI.</p>
            <div class="works-accent-line"></div>
            <h3 class="works-promo">Try for free before you buy</h3>
        </div>

        <div class="steps-grid">
            
            <!-- STEP 1 CARD -->
            <div class="step-card">
                <div class="step-media-container">
                    <span class="step-number">01</span>
                    <img 
                        class="step-main-img" 
                        src="https://res.cloudinary.com/nyvax6v5/image/upload/v1782972858/2_2026_11_40_58AM_fn8hhd.png" 
                        alt="ELAN Kids Style Quiz" 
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
                        <h4>Take the Kids style quiz</h4>
                        <p>Share their sizes, style preferences, and budget in just a few minutes.</p>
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
                        alt="ELAN Expert Stylists for Kids" 
                        loading="lazy">
                    
                    <div class="curator-floating-badge">
                        <span class="badge-spark">✦</span>
                        <p>Curating their personalized box</p>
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
                        <h4>Matched with their Stylist</h4>
                        <p>Get durable, everyday pieces selected specifically for your kid's personality.</p>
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
                        alt="ELAN Kids Premium Benefit" 
                        loading="lazy">
                    
                    <div class="discount-floating-badge">
                        <span class="benefit-label">Home Try-On</span>
                        <h5>$20 OFF</h5>
                        <p>your first Kids Fix</p>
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
                        <h4>Try on comfortably at home</h4>
                        <p>Skip the store lines. Keep only what they love, and easily send the rest back.</p>
                    </div>
                </div>
            </div>

        </div>

    </div>
</section>

<!-- ==========================================================================
     SECTION 4: WHAT YOU GET SECTION (KIDS EDITION)
     ========================================================================== -->
<section class="elan-what-you-get-section">
    <div class="elan-container">

        <!-- Value Props Bar -->
        <div class="elan-props-bar">
            <div class="elan-prop-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                    <rect x="1" y="3" width="15" height="13" rx="2" ry="2"></rect>
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                    <circle cx="5.5" cy="18.5" r="2.5"></circle>
                    <circle cx="18.5" cy="18.5" r="2.5"></circle>
                </svg>
                <span>Free shipping &amp; returns both ways</span>
            </div>
            <div class="elan-prop-divider"></div>
            <div class="elan-prop-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                    <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
                <span>No subscription fees</span>
            </div>
            <div class="elan-prop-divider"></div>
            <div class="elan-prop-item">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
                <span>High-quality, everyday pieces from $10</span>
            </div>
        </div>

        <div class="elan-why-grid">
            
            <div class="elan-why-info">
                <span class="elan-why-tag">Why Parents Love Us</span>
                <h2 class="elan-why-title">What You Get</h2>
                <p class="elan-why-desc">Budget-friendly styling. Built for active play. Selected by experts parents trust.</p>
                <a href="<?php echo esc_url(site_url('/style-quiz')); ?>" class="elan-why-btn">Take your style quiz</a>
            </div>

            <div class="elan-why-items">
                
                <!-- Item 1 -->
                <div class="elan-get-item">
                    <div class="elan-get-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                            <circle cx="12" cy="7" r="4"></circle>
                            <path d="M5.5 21c0-4 3.5-7 6.5-7s6.5 3 6.5 7"></path>
                        </svg>
                    </div>
                    <h4 class="elan-get-item-title">Custom Styling</h4>
                    <p class="elan-get-item-text">Pieces chosen for your kid's sizing and unique personality.</p>
                </div>

                <!-- Item 2 -->
                <div class="elan-get-item">
                    <div class="elan-get-icon">
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M15 3H9L7.5 5.5H4v4h2v11.5h12V9.5h2v-4h-3.5L15 3z"></path>
                        </svg>
                    </div>
                    <h4 class="elan-get-item-title">Durable &amp; Soft</h4>
                    <p class="elan-get-item-text">High-quality fabrics designed to survive playtime and laundry day.</p>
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
                    <h4 class="elan-get-item-title">Convenience of Home</h4>
                    <p class="elan-get-item-text">Avoid store tantrums. Let them try on fits in their own space.</p>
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
                    <h4 class="elan-get-item-title">Zero Hidden Fees</h4>
                    <p class="elan-get-item-text">Free shipping and prepaid return envelopes included in every box.</p>
                </div>

            </div>

        </div>

    </div>
</section>
<?php get_template_part('templates/template-parts/faq'); ?>

<?php get_footer(); ?>