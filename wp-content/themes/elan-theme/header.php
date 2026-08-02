<!DOCTYPE html>
<html <?php language_attributes(); ?>>
<head>
    <meta charset="<?php bloginfo( 'charset' ); ?>">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title><?php wp_title('|', true, 'right'); bloginfo('name'); ?></title>
    <?php wp_head(); ?>
    <link rel="stylesheet" href="<?php echo get_stylesheet_uri(); ?>">
    <!-- Google Font for clean serif/sans-serif look -->
    <link href="https://fonts.googleapis.com/css2?family=Playfair+Display:ital,wght@0,700;1,700&family=Plus+Jakarta+Sans:wght@400;500;600;700&display=swap" rel="stylesheet">
</head>
<body <?php body_class(); ?>>
<?php wp_body_open(); ?>

<header class="site-header">
    <!-- 1. Top Announcement Bar (Mint Green Promo Bar) -->
    <!-- <div class="promo-bar">
        <div class="promo-content">
            <span class="promo-icon">🎁</span> 
            First Fix offer! $20 off + waived styling fee. 
            <a href="#" class="promo-link">See details</a>
        </div>
        <button class="promo-close" onclick="this.parentElement.style.display='none'">×</button>
    </div> -->

    <!-- kkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkkk -->

    <!-- 2. Main Navigation Bar -->
    <nav class="main-navbar">
        <!-- Left Side: Category Links -->
        <div class="nav-left">
             <button class="mobile-menu-btn" id="mobileMenuBtn">
        ☰
    </button>
            <!-- Future dynamic links for Women and Men -->
            <a href="<?php echo esc_url( home_url( '/womens' ) ); ?>" class="nav-item">Women</a>
            <a href="<?php echo esc_url( home_url( '/mens' ) ); ?>" class="nav-item">Men's</a>
            <!-- UPDATED: Kids link is now dynamic -->
            <a href="<?php echo esc_url( home_url( '/kids' ) ); ?>" class="nav-item">Kid's</a>
        </div>

        <!-- Center: Brand Logo (ÉLAN) -->
        <div class="nav-center">
            <a href="<?php echo esc_url( home_url( '/' ) ); ?>" class="brand-logo">
                É L A N
            </a>
        </div>

        <!-- Right Side: Utility Links & CTA -->
           <div class="nav-right">
            <a href="#" class="nav-utility-item">Help</a>
            <a href="#" class="nav-utility-item">Gift cards</a>
            
            <!-- NAMESPACED SECURE LOGIN LINK -->
            <a href="<?php echo esc_url( home_url( '/app/login' ) ); ?>" class="nav-utility-item sign-in-link">Sign In</a>
            
            <!-- NAMESPACED SECURE QUIZ LINK -->
            <a href="<?php echo esc_url( home_url( '/app/quiz' ) ); ?>" class="cta-quiz-btn">Take your style quiz</a>
        </div>
    </nav>
</header>
<main id="main-content"> 
