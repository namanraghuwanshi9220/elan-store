<?php
/**
 * Élan Theme Functions and Definitions
 */

// Force site URL to prevent redirect loops
update_option( 'siteurl', 'http://localhost:8080' );
update_option( 'home', 'http://localhost:8080' );

function elan_enqueue_styles() {
    $theme_version = '1.0.0';

    // 1. Load Global Reset & Variables (MAPPED TO: assets/css/global.css)
    wp_enqueue_style( 'elan-global-style', get_template_directory_uri() . '/assets/css/global.css', array(), $theme_version );

    // 2. Load Home page CSS (MAPPED TO: assets/css/home-page.css)
    if ( is_front_page() || is_page_template( 'front-page.php' ) ) {
        wp_enqueue_style( 'elan-home-style', get_template_directory_uri() . '/assets/css/home-page.css', array(), $theme_version );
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

    // Enqueue Common JS (MAPPED TO: assets/js/)
    wp_enqueue_script( 'elan-theme-scripts', get_template_directory_uri() . '/assets/js/theme-scripts.js', array(), $theme_version, true );
}
add_action( 'wp_enqueue_scripts', 'elan_enqueue_styles' );