<?php
/**
 * Élan Theme Functions and Definitions
 */

// =========================================================================
// DYNAMIC ENVIRONMENT DETECTOR (Localhost vs Production Domain)
// =========================================================================
if ( isset( $_SERVER['HTTP_HOST'] ) ) {
    $current_host = $_SERVER['HTTP_HOST']; // Automatically captures host + port (e.g. localhost:8080 or 127.0.0.1:8080)

    // Check if the current host points to a local system
    if ( strpos( $current_host, 'localhost' ) !== false || 
         strpos( $current_host, '127.0.0.1' ) !== false || 
         strpos( $current_host, '0.0.0.0' ) !== false ) {
        
        // Dynamically build the local URL using the actual browser port
        $local_url = 'http://' . $current_host;
        update_option( 'siteurl', $local_url );
        update_option( 'home', $local_url );
    } else {
        // Production environment
        update_option( 'siteurl', 'https://xn--lan-9la.store' );
        update_option( 'home', 'https://xn--lan-9la.store' );
    }
}

// Ensure SSL is detected correctly when behind Nginx Reverse Proxy on VPS
if ( isset( $_SERVER['HTTP_X_FORWARDED_PROTO'] ) && $_SERVER['HTTP_X_FORWARDED_PROTO'] === 'https' ) {
    $_SERVER['HTTPS'] = 'on';
}
// =========================================================================
// =========================================================================


// =========================================================================
// ENQUEUE SCRIPTS AND STYLES
// =========================================================================
function elan_enqueue_styles() {
    $theme_version = wp_get_theme()->get('Version');

    if (WP_DEBUG) {
        $theme_version = time(); // Generates a dynamic version timestamp to bypass cache during development
    }

    // =========================================================================
    // GLOBAL STYLES
    // =========================================================================

    // Global Reset & Variables
    wp_enqueue_style(
        'elan-global-style',
        get_template_directory_uri() . '/assets/css/global.css',
        array(),
        $theme_version
    );

    // Footer
    wp_enqueue_style(
        'elan-footer-style',
        get_template_directory_uri() . '/assets/css/footer.css',
        array('elan-global-style'),
        $theme_version
    );

    // FAQ (Available on Home, Men, Women & Kids)
    wp_enqueue_style(
        'elan-faq-style',
        get_template_directory_uri() . '/assets/css/faq.css',
        array('elan-global-style'),
        $theme_version
    );

    wp_enqueue_script(
        'elan-faq-script',
        get_template_directory_uri() . '/assets/js/faq.js',
        array(),
        $theme_version,
        true
    );

    // Font Awesome
    wp_enqueue_style(
        'font-awesome',
        'https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css',
        array(),
        '6.7.2'
    );

    // =========================================================================
    // HOME PAGE
    // =========================================================================

    if ( is_front_page() || is_page_template( 'front-page.php' ) ) {

        // Desktop CSS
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
            array('elan-home-style'),
            $theme_version
        );

        // Home JS
        wp_enqueue_script(
            'elan-front-page-script',
            get_template_directory_uri() . '/assets/js/front-page.js',
            array(),
            $theme_version,
            true
        );
    }

    // =========================================================================
    // MEN / WOMEN / KIDS
    // =========================================================================

    if ( is_page_template( array(
        'templates/page-men.php',
        'templates/page-women.php',
        'templates/page-kids.php'
    ) ) ) {

        // Shared CSS
        wp_enqueue_style(
            'elan-common-page-style',
            get_template_directory_uri() . '/assets/css/common-page.css',
            array('elan-global-style'),
            $theme_version
        );

        // Shared JS
        wp_enqueue_script(
            'elan-common-page-script',
            get_template_directory_uri() . '/assets/js/common-page.js',
            array(),
            $theme_version,
            true
        );
    }

    // =========================================================================
    // ABOUT PAGE
    // =========================================================================

    if ( is_page_template( 'templates/page-about.php' ) ) {

        wp_enqueue_style(
            'elan-about-style',
            get_template_directory_uri() . '/assets/css/about-page.css',
            array(),
            $theme_version
        );
    }

    // =========================================================================
    // CATEGORY PAGE
    // =========================================================================

    if ( is_page_template( 'templates/page-category.php' ) ) {

        wp_enqueue_style(
            'elan-category-style',
            get_template_directory_uri() . '/assets/css/category-page.css',
            array(),
            $theme_version
        );
    }

    // =========================================================================
    // COMMON THEME JS
    // =========================================================================

    wp_enqueue_script(
        'elan-theme-scripts',
        get_template_directory_uri() . '/assets/js/theme-scripts.js',
        array(),
        $theme_version,
        true
    );
}
add_action( 'wp_enqueue_scripts', 'elan_enqueue_styles' );


// =========================================================================
// BODY CLASSES
// =========================================================================

function elan_add_body_classes( $classes ) {

    if ( is_page_template( 'templates/page-men.php' ) ) {
        $classes[] = 'page-men';

    } elseif ( is_page_template( 'templates/page-women.php' ) ) {
        $classes[] = 'page-women';

    } elseif ( is_page_template( 'templates/page-kids.php' ) ) {
        $classes[] = 'page-kids';
    }

    return $classes;
}
add_filter( 'body_class', 'elan_add_body_classes' );