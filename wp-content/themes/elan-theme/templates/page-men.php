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
                    
                    <!-- 📸 CLOUDINARY IMAGE PLACEHOLDER FOR STEP 1 -->
                    <!-- Apni Cloudinary Image URL niche src="" ke andar lagayein -->
                    <img 
                        class="step-main-img" 
                        src="https://res.cloudinary.com/nyvax6v5/image/upload/v1782972858/2_2026_11_40_58AM_fn8hhd.png" 
                        alt="ELAN Style Quiz Experience" 
                        loading="lazy">
                </div>
                
                <div class="step-footer">
                    <div class="step-icon">
                        <!-- Premium Minimalist SVG Clipboard Icon -->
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
                    
                    <!-- 📸 CLOUDINARY IMAGE PLACEHOLDER FOR STEP 2 -->
                    <!-- Apni Cloudinary Image URL niche src="" ke andar lagayein -->
                    <img 
                        class="step-main-img" 
                        src="https://res.cloudinary.com/nyvax6v5/image/upload/v1782972862/l2_2026_11_41_10AM_z3xv9r.png" 
                        alt="ELAN Expert Stylists" 
                        loading="lazy">
                    
                    <!-- Floating Luxury Glassmorphism Badge -->
                    <div class="curator-floating-badge">
                        <span class="badge-spark">✦</span>
                        <p>Your Stylist is curating your Fix</p>
                        <span class="heart-icon">♥</span>
                    </div>
                </div>
                
                <div class="step-footer">
                    <div class="step-icon">
                        <!-- Premium Minimalist SVG User Icon -->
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
                    
                    <!-- 📸 CLOUDINARY IMAGE PLACEHOLDER FOR STEP 3 -->
                    <!-- Apni Cloudinary Image URL niche src="" ke andar lagayein -->
                    <img 
                        class="step-main-img" 
                        src="https://res.cloudinary.com/nyvax6v5/image/upload/v1782972865/2_202611_41_22AM_mujpop.png" 
                        alt="ELAN Premium Benefit" 
                        loading="lazy">
                    
                    <!-- Floating Luxury Discount Card Overlay -->
                    <div class="discount-floating-badge">
                        <span class="benefit-label">Your Style. Delivered.</span>
                        <h5>$20 OFF</h5>
                        <p>your first Fix</p>
                    </div>
                </div>
                
                <div class="step-footer">
                    <div class="step-icon">
                        <!-- Premium Minimalist SVG Tag Icon -->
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

        <!-- Luxury Value Props Footer Bar -->
        <div class="value-props-bar">
            <div class="prop-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <rect x="1" y="3" width="15" height="13" rx="2" ry="2"></rect>
                    <polygon points="16 8 20 8 23 11 23 16 16 16 16 8"></polygon>
                    <circle cx="5.5" cy="18.5" r="2.5"></circle>
                    <circle cx="18.5" cy="18.5" r="2.5"></circle>
                </svg>
                <span>Free shipping & returns</span>
            </div>
            
            <div class="prop-divider"></div>
            
            <div class="prop-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z"></path>
                    <polyline points="9 22 9 12 15 12 15 22"></polyline>
                </svg>
                <span>Try at home</span>
            </div>
            
            <div class="prop-divider"></div>
            
            <div class="prop-item">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                    <path d="M20.84 4.61a5.5 5.5 0 0 0-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 0 0-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 0 0 0-7.78z"></path>
                </svg>
                <span>Only pay for what you keep</span>
            </div>
        </div>

    </div>
</section>

<?php get_footer(); ?>