<?php
/**
 * The default template for the front page / home page
 */

get_header(); ?>

<!-- 1. Stitch Fix Hero Banner Section -->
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
         <div class="steps-slider-mobile">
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
        </div>

    </div>
</section>

<!-- =========================================
WHY ELAN SECTION
========================================= -->


<section class="elan-why-section">
    <div class="elan-container">

        <!-- Section Header -->
        <div class="elan-heading">
            <span class="elan-subtitle">WHY ÉLAN?</span>
            <h2 class="elan-title">Real People. Real Style.</h2>
        </div>

        <!-- 4-Column Grid -->
        <div class="elan-features">
            
            <!-- FEATURE 1 -->
            <div class="elan-feature">
                <div class="elan-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                        <circle cx="12" cy="7" r="4"></circle>
                        <path d="M5.5 21c0-4 3.5-7 6.5-7s6.5 3 6.5 7"></path>
                    </svg>
                </div>
                <h4>Real Human Stylists</h4>
                <p>Work with expert Stylists who understand you.</p>
            </div>

            <!-- FEATURE 2 -->
            <div class="elan-feature">
                <div class="elan-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M15 3H9L7.5 5.5H4v4h2v11.5h12V9.5h2v-4h-3.5L15 3z"></path>
                    </svg>
                </div>
                <h4>Handpicked for You</h4>
                <p>Pieces chosen just for your style, fit & preferences.</p>
            </div>

            <!-- FEATURE 3 -->
            <div class="elan-feature">
                <div class="elan-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                        <path d="M21 8v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V8"></path>
                        <path d="M12 2v6"></path>
                        <path d="m21 8-5-4H8L3 8"></path>
                        <path d="M10 12h4"></path>
                    </svg>
                </div>
                <h4>Try at Home</h4>
                <p>Try everything at home. Keep what you love.</p>
            </div>

            <!-- FEATURE 4 -->
            <div class="elan-feature">
                <div class="elan-icon">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                        <rect x="3" y="4" width="18" height="16" rx="2" ry="2"></rect>
                        <line x1="16" y1="2" x2="16" y2="6"></line>
                        <line x1="8" y1="2" x2="8" y2="6"></line>
                        <line x1="3" y1="10" x2="21" y2="10"></line>
                        <rect x="7" y="13" width="2" height="2"></rect>
                        <rect x="11" y="13" width="2" height="2"></rect>
                        <rect x="15" y="13" width="2" height="2"></rect>
                    </svg>
                </div>
                <h4>Only Pay for What You Keep</h4>
                <p>Free returns. No hidden charges.</p>
            </div>

        </div>

    </div>
</section>

<!-- why section end here------------------------------------------------------- -->


<!-- Ai Recommandation section----------------------------------------------------- -->

<section class="elan-ai-section">
    <div class="elan-container">

        <div class="elan-ai-box">
            
            <!-- Left: Mobile Phone Image -->
            <div class="elan-left">
                <img
                    src="https://res.cloudinary.com/nyvax6v5/image/upload/v1783431632/mobile-style_nzf3hz.png"
                    alt="AI Personal Styling">
            </div>

            <!-- Center: Text Content & Button -->
            <div class="elan-right">
                <span class="elan-small-title">
                    POWERED BY AI. PERFECTED BY HUMANS.
                </span>
                <h2>
                    Better Recommendations.<br>
                    Every Time.
                </h2>
                <p>
                    Our AI gets to know your style.<br>
                    Our Stylists perfect it for you.
                </p>
                <a href="<?php echo esc_url(site_url('/style-quiz')); ?>" class="elan-btn">
                    Take your style quiz
                </a>
            </div>

            <!-- Right: Accurate Checklist with unique Icons -->
            <div class="elan-list">
                
                <!-- Item 1: Learns your style -->
                <div class="elan-list-item">
                    <span class="elan-check">
                        <!-- AI Style Clover / Intersecting Loops SVG -->
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M12 12c-2-2-4-3-6-3s-4 1-4 3 2 5 4 5 4-1 6-3z"/>
                            <path d="M12 12c2-2 3-4 3-6s-1-4-3-4-5 2-5 4 1 4 3 6z"/>
                            <path d="M12 12c2 2 4 3 6 3s4-1 4-3-2-5-4-5-4 1-6 3z"/>
                        </svg>
                    </span>
                    <span>Learns your style</span>
                </div>

                <!-- Item 2: Remembers your preferences -->
                <div class="elan-list-item">
                    <span class="elan-check">
                        <!-- Closet Hanger inside Rounded Badge SVG -->
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                            <rect x="4" y="4" width="16" height="16" rx="3"></rect>
                            <path d="M12 8a1.5 1.5 0 0 1 1.5 1.5c0 .5-.3.9-.7 1.2L12 11.5l-.8-.8c-.4-.3-.7-.7-.7-1.2A1.5 1.5 0 0 1 12 8z"></path>
                            <path d="M8 15h8c1 0 1-.5.5-.8l-4-2.4a1 1 0 0 0-1 0l-4 2.4c-.5.3-.5.8.5.8z"></path>
                        </svg>
                    </span>
                    <span>Remembers your preferences</span>
                </div>

                <!-- Item 3: Improves every time -->
                <div class="elan-list-item">
                    <span class="elan-check">
                        <!-- Sparkling Magic Gesture SVG -->
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                            <path d="M14 9V5a3 3 0 0 0-3-3l-4 9v11h11.28a2 2 0 0 0 2-1.7l1.38-9a2 2 0 0 0-2-2.3zM7 22H4a2 2 0 0 1-2-2v-7a2 2 0 0 1 2-2h3"></path>
                            <path d="M21 3l1 2 2 1-2 1-1 2-1-2-2-1 2-1z"></path>
                        </svg>
                    </span>
                    <span>Improves every time</span>
                </div>

                <!-- Item 4: Saves you time & effort -->
                <div class="elan-list-item">
                    <span class="elan-check">
                        <!-- Clipboard Checklist SVG -->
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-linecap="round" stroke-linejoin="round">
                            <rect x="5" y="4" width="14" height="16" rx="2"></rect>
                            <path d="M9 2h6"></path>
                            <path d="M9 12l2 2 4-4"></path>
                        </svg>
                    </span>
                    <span>Saves you time &amp; effort</span>
                </div>

            </div>

        </div>

    </div>
</section>

<!-- ai recomandetion section end here ------------------------------------------------------------ -->



<?php
/**
 * The default template for the front page / home page
 */

get_header(); ?>



<!-- ==========================================
        LOVED BY THOUSANDS
========================================== -->

<!-- ==========================================================
                    TESTIMONIALS SECTION
========================================================== -->

<section class="testimonials-section">

    <div class="testimonials-container">

        <div class="testimonials-header">

            <span class="testimonials-tag">
                REAL PEOPLE. REAL STYLE.
            </span>

            <h2 class="testimonials-title">
                Loved by Thousands
            </h2>

            <p class="testimonials-subtitle">
                Discover why thousands trust Élan to simplify shopping and
                elevate their personal style.
            </p>

        </div>

        <div class="testimonials-grid">

            <!-- ================= Card 1 ================= -->

            <div class="testimonial-card">

                <img
                    src="https://res.cloudinary.com/gfxwo70i/image/upload/v1783710732/ChatGPT_Image_Jul_11_2026_12_40_21_AM_vkkbrj.png"
                    alt="Aarav Sharma"
                    class="testimonial-avatar"
                >

                <div class="testimonial-content">

                    <div class="review-stars">

                        <span class="filled">★</span>
                        <span class="filled">★</span>
                        <span class="filled">★</span>
                        <span class="filled">★</span>
                        <span class="empty">★</span>

                    </div>

                    <h3 class="customer-name">
                        Aarav Sharma
                    </h3>

                    <p class="testimonial-text">
                        "Élan completely changed the way I shop. The recommendations felt personal and helped me discover styles I never would have picked myself."
                    </p>

                </div>

            </div>

            <!-- ================= Card 2 ================= -->

            <div class="testimonial-card">

                <img
                    src="https://res.cloudinary.com/gfxwo70i/image/upload/v1783711250/ChatGPT_Image_Jul_11_2026_12_50_09_AM_v1mpdy.png"
                    alt="Priya Mehta"
                    class="testimonial-avatar"
                >

                <div class="testimonial-content">

                    <div class="review-stars">

                        <span class="filled">★</span>
                        <span class="filled">★</span>
                        <span class="filled">★</span>
                        <span class="filled">★</span>
                        <span class="filled">★</span>

                    </div>

                    <h3 class="customer-name">
                        Priya Mehta
                    </h3>

                    <p class="testimonial-text">
                        "It genuinely feels like having a personal stylist. Every recommendation matched my personality and lifestyle perfectly."
                    </p>

                </div>

            </div>

            <!-- ================= Card 3 ================= -->

            <div class="testimonial-card">

                <img
                    src="https://res.cloudinary.com/gfxwo70i/image/upload/v1783711118/ChatGPT_Image_Jul_11_2026_12_47_53_AM_xhiycd.png"
                    alt="Rohan Verma"
                    class="testimonial-avatar"
                >

                <div class="testimonial-content">

                    <div class="review-stars">

                        <span class="filled">★</span>
                        <span class="filled">★</span>
                        <span class="filled">★</span>
                        <span class="empty">★</span>
                        <span class="empty">★</span>

                    </div>

                    <h3 class="customer-name">
                        Rohan Verma
                    </h3>

                    <p class="testimonial-text">
                        "Great experience overall. I liked that the suggestions matched my budget while still helping me look more confident."
                    </p>

                </div>

            </div>

            <!-- ================= Card 4 ================= -->

            <div class="testimonial-card">

                <img
                    src="https://res.cloudinary.com/gfxwo70i/image/upload/v1783711764/ChatGPT_Image_Jul_11_2026_12_59_01_AM_rtfals.png"
                    alt="Ananya Kapoor"
                    class="testimonial-avatar"
                >

                <div class="testimonial-content">

                    <div class="review-stars">

                        <span class="filled">★</span>
                        <span class="filled">★</span>
                        <span class="filled">★</span>
                        <span class="filled">★</span>
                        <span class="empty">★</span>

                    </div>

                    <h3 class="customer-name">
                        Ananya Kapoor
                    </h3>

                    <p class="testimonial-text">
                        "Shopping has become effortless. Élan helped me discover outfits that actually suit my body type and preferences."
                    </p>

                </div>

            </div>

        </div>

    </div>

</section>
<!-- ==========================================================
                        FAQ SECTION
========================================================== -->



<section class="faq-section">

    <div class="faq-container">

        <div class="faq-header">

            <span class="faq-tag">
                QUESTIONS?
            </span>

            <h2 class="faq-title">
                FAQs
            </h2>

        </div>

        <div class="faq-grid">

            <!-- LEFT COLUMN -->

            <div class="faq-column">

                <!-- FAQ 1 -->
                <div class="faq-item">
                    <button class="faq-question">
                        <span>What is Élan?</span>
                        <span class="faq-icon">&#9662;</span>
                    </button>

                    <div class="faq-answer">
                        <p>
                            Élan is a personalized styling platform that helps you discover clothes that suit your body type, skin tone, personality, lifestyle, and budget.
                        </p>
                    </div>
                </div>

                <!-- FAQ 2 -->
                <div class="faq-item">
                    <button class="faq-question">
                        <span>How does it work?</span>
                        <span class="faq-icon">&#9662;</span>
                    </button>

                    <div class="faq-answer">
                        <p>
                            Simply answer a few questions about your style, body measurements, preferences, and budget. Our styling system creates personalized recommendations just for you.
                        </p>
                    </div>
                </div>

                <!-- FAQ 3 -->
                <div class="faq-item">
                    <button class="faq-question">
                        <span>Is this service available across India?</span>
                        <span class="faq-icon">&#9662;</span>
                    </button>

                    <div class="faq-answer">
                        <p>
                            Yes. You can use Élan from anywhere in India.
                        </p>
                    </div>
                </div>

                <!-- FAQ 4 -->
                <div class="faq-item">
                    <button class="faq-question">
                        <span>Do I need to know my exact measurements?</span>
                        <span class="faq-icon">&#9662;</span>
                    </button>

                    <div class="faq-answer">
                        <p>
                            No. Basic information like your height, weight, and usual clothing size is enough to get started. If needed, we'll guide you through taking more accurate measurements.
                        </p>
                    </div>
                </div>

                <!-- FAQ 5 -->
                <div class="faq-item">
                    <button class="faq-question">
                        <span>Will you recommend clothes within my budget?</span>
                        <span class="faq-icon">&#9662;</span>
                    </button>

                    <div class="faq-answer">
                        <p>
                            Absolutely. Whether your budget is ₹1,000 or ₹50,000, recommendations are tailored to what you're comfortable spending.
                        </p>
                    </div>
                </div>

                <!-- FAQ 6 -->
                <div class="faq-item">
                    <button class="faq-question">
                        <span>Do you recommend Indian as well as international brands?</span>
                        <span class="faq-icon">&#9662;</span>
                    </button>

                    <div class="faq-answer">
                        <p>
                            Yes. We recommend a mix of trusted Indian and international brands based on your style, budget, and availability.
                        </p>
                    </div>
                </div>

                <!-- FAQ 7 -->
                <div class="faq-item">
                    <button class="faq-question">
                        <span>Can I use Élan if I have never cared about fashion before?</span>
                        <span class="faq-icon">&#9662;</span>
                    </button>

                    <div class="faq-answer">
                        <p>
                            Definitely. Élan is designed for everyone—from complete beginners to fashion enthusiasts.
                        </p>
                    </div>
                </div>

                <!-- FAQ 8 -->
                <div class="faq-item">
                    <button class="faq-question">
                        <span>Will I have to buy clothes through Élan?</span>
                        <span class="faq-icon">&#9662;</span>
                    </button>

                    <div class="faq-answer">
                        <p>
                            No. You're free to buy the recommended items from any retailer or shopping platform.
                        </p>
                    </div>
                </div>

            </div>

            <!-- RIGHT COLUMN -->

            <div class="faq-column">

                <!-- FAQ 9 -->
                <div class="faq-item">
                    <button class="faq-question">
                        <span>How accurate are the recommendations?</span>
                        <span class="faq-icon">&#9662;</span>
                    </button>

                    <div class="faq-answer">
                        <p>
                            Recommendations are based on the information you provide and are personalized to help you look and feel your best.
                        </p>
                    </div>
                </div>

                <!-- FAQ 10 -->
                <div class="faq-item">
                    <button class="faq-question">
                        <span>Can I get styling advice for weddings, interviews, dates or festivals?</span>
                        <span class="faq-icon">&#9662;</span>
                    </button>

                    <div class="faq-answer">
                        <p>
                            Yes. We offer recommendations for weddings, interviews, parties, festivals, vacations and many other occasions.
                        </p>
                    </div>
                </div>

                <!-- FAQ 11 -->
                <div class="faq-item">
                    <button class="faq-question">
                        <span>Is my personal information safe?</span>
                        <span class="faq-icon">&#9662;</span>
                    </button>

                    <div class="faq-answer">
                        <p>
                            Yes. Your data is secure and used only to personalize your styling experience.
                        </p>
                    </div>
                </div>

                <!-- FAQ 12 -->
                <div class="faq-item">
                    <button class="faq-question">
                        <span>Can I update my style preferences later?</span>
                        <span class="faq-icon">&#9662;</span>
                    </button>

                    <div class="faq-answer">
                        <p>
                            Of course. Your style evolves, and so can your profile. Update it anytime.
                        </p>
                    </div>
                </div>

                <!-- FAQ 13 -->
                <div class="faq-item">
                    <button class="faq-question">
                        <span>Do you offer styling for both men and women?</span>
                        <span class="faq-icon">&#9662;</span>
                    </button>

                    <div class="faq-answer">
                        <p>
                            Yes. We are building personalized styling experiences for everyone.
                        </p>
                    </div>
                </div>

                <!-- FAQ 14 -->
                <div class="faq-item">
                    <button class="faq-question">
                        <span>How much does Élan cost?</span>
                        <span class="faq-icon">&#9662;</span>
                    </button>

                    <div class="faq-answer">
                        <p>
                            You can explore basic features for free. Premium styling services may have separate pricing.
                        </p>
                    </div>
                </div>

                <!-- FAQ 15 -->
                <div class="faq-item">
                    <button class="faq-question">
                        <span>How can I contact support?</span>
                        <span class="faq-icon">&#9662;</span>
                    </button>

                    <div class="faq-answer">
                        <p>
                            Reach us through email, WhatsApp or the contact form on our website. We're always happy to help.
                        </p>
                    </div>
                </div>

            </div>

        </div>

    </div>

</section>

<!-------------------- Loved by Thousend and Faq Section end here ---------------->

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