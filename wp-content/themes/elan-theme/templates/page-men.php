<?php
/* Template Name: Men's Page */
get_header(); 
?>

<!-- Men's Hero Section -->
<section class="mens-hero-section">
    <div class="mens-hero-content">
        <!-- Left Side: Text & Quote -->
        <div class="text-container">
            <h1 id="hero-quote" class="fade-element">“I need to upgrade my activewear”</h1>
            <p id="hero-subtext" class="fade-element">Your Stylist sends pieces in your size, style and budget. Easy.</p>
            <a href="<?php echo esc_url(site_url('/style-quiz')); ?>" class="hero-btn">Take the quiz, get $20 off</a>
        </div>
        
        <!-- Right Side: Image -->
        <div class="image-container">
            <!-- Make sure to place an initial image in your assets folder -->
            <img id="hero-image" class="fade-element" src="<?php echo get_template_directory_uri(); ?>/assets/mens-activewear.jpg" alt="Men's Styling">
        </div>
    </div>
</section>

<?php get_footer(); ?>
