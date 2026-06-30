<?php
/**
 * Plugin Name: Élan Core (React Engine)
 * Description: Custom hybrid engine for élan.store. Handles Style Quiz, Styling Subscriptions and custom user portal.
 * Version: 1.0.0
 * Author: Élan Dev Team
 * License: GPL2
 */

if ( ! defined( 'ABSPATH' ) ) {
    exit; // Exit if accessed directly.
}

// Enqueue React Scripts
function elan_enqueue_react_assets() {
    // Vite build handles JS/CSS files in dist/ folder
    if ( file_exists( plugin_dir_path( __FILE__ ) . 'dist/assets/index.js' ) ) {
        wp_enqueue_script( 'elan-react-js', plugin_dir_url( __FILE__ ) . 'dist/assets/index.js', array(), '1.0.0', true );
        wp_enqueue_style( 'elan-react-css', plugin_dir_url( __FILE__ ) . 'dist/assets/index.css', array(), '1.0.0' );
    }
}
add_action( 'wp_enqueue_scripts', 'elan_enqueue_react_assets' );
