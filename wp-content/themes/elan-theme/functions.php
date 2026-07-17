<?php
/**
 * Élan Theme Functions and Definitions
 */

// =========================================================================
// DYNAMIC ENVIRONMENT DETECTOR (Localhost vs Production Domain)
// =========================================================================
if ( isset( $_SERVER['HTTP_HOST'] ) && ( strpos( $_SERVER['HTTP_HOST'], 'localhost' ) !== false || strpos( $_SERVER['HTTP_HOST'], '127.0.0.1' ) !== false ) ) {
    // 1. LOCAL ENVIRONMENT SETUP
    update_option( 'siteurl', 'http://0.0.0.0:8080' );
    update_option( 'home', 'http://0.0.0.0:8080' );
} else {
    // 2. PRODUCTION ENVIRONMENT SETUP (élan.store / Punycode: xn--lan-9la.store)
    update_option( 'siteurl', 'https://xn--lan-9la.store' );
    update_option( 'home', 'https://xn--lan-9la.store' );
}

// Ensure SSL is detected correctly when behind Nginx Reverse Proxy on VPS
if ( isset( $_SERVER['HTTP_X_FORWARDED_PROTO'] ) && $_SERVER['HTTP_X_FORWARDED_PROTO'] === 'https' ) {
    $_SERVER['HTTPS'] = 'on';
}
// =========================================================================

function elan_enqueue_styles() {
   $theme_version = wp_get_theme()->get('Version');

if (WP_DEBUG) {
    $theme_version = time();
}

    // 1. Load Global Reset & Variables (MAPPED TO: assets/css/global.css)
    wp_enqueue_style( 'elan-global-style', get_template_directory_uri() . '/assets/css/global.css', array(), $theme_version );



wp_enqueue_style(
    'elan-footer-style',
    get_template_directory_uri() . '/assets/css/footer.css',
    array('elan-global-style'),
    $theme_version
);

wp_enqueue_style(
    'font-awesome',
    'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css',
    array(),
    '6.7.2'
);

  // 2. Load Home page CSS
if ( is_front_page() || is_page_template( 'front-page.php' ) ) {

    // Desktop / Main CSS
    wp_enqueue_style(
        'elan-home-style',
        get_template_directory_uri() . '/assets/css/home-page.css',
        array(),
        $theme_version
    );

    // Mobile CSS
    wp_enqueue_style(
        'elan-mobile-home-style',
        get_template_directory_uri() . '/assets/css/mobile-css/mobile-home-page.css',
        array( 'elan-home-style' ),
        $theme_version
    );

    // Front Page JS
    wp_enqueue_script(
        'elan-front-page-script',
        get_template_directory_uri() . '/assets/js/front-page.js',
        array(),
        $theme_version,
        true
    );
}

    
        

    // 3. Load Kids Page CSS (MAPPED TO: templates/page-kids.php and assets/css/kids-page.css)
    if ( is_page_template( 'templates/page-kids.php' ) ) {
        wp_enqueue_style( 'elan-kids-style', get_template_directory_uri() . '/assets/css/kids-page.css', array(), $theme_version );
    }

    // 4. Load About Page CSS (MAPPED TO: templates/page-about.php and assets/css/about-page.css)
    if ( is_page_template( 'templates/page-about.php' ) ) {
        wp_enqueue_style( 'elan-about-style', get_template_directory_uri() . '/assets/css/about-page.css', array(), $theme_version );
    }

    // 5. Load Category Page CSS (MAPPED TO: templates/page-category.php and assets/css/category-page.css)
    if ( is_page_template( 'templates/page-category.php' ) ) {
        wp_enqueue_style( 'elan-category-style', get_template_directory_uri() . '/assets/css/category-page.css', array(), $theme_version );
    }

      // 6. Load Men's Page CSS & JS (MAPPED TO: templates/page-men.php)
    if ( is_page_template( 'templates/page-men.php' ) ) {
        // Enqueue CSS for Men's page
        wp_enqueue_style( 'elan-men-style', get_template_directory_uri() . '/assets/css/mens-page.css', array(), $theme_version );
        
        // Enqueue JS for Men's page animation
        wp_enqueue_script( 'elan-men-script', get_template_directory_uri() . '/assets/js/mens-page.js', array(), $theme_version, true );
    }

    // 7 footer 


    // Enqueue Common JS (MAPPED TO: assets/js/)
    wp_enqueue_script( 'elan-theme-scripts', get_template_directory_uri() . '/assets/js/theme-scripts.js', array(), $theme_version, true );
}
add_action( 'wp_enqueue_scripts', 'elan_enqueue_styles' );
