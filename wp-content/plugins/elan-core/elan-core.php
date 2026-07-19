<?php
/**
 * Plugin Name: Élan Core React Integration
 * Description: Wildcard catch-all routing for the /app/ namespace mounting the React client with HMR support.
 * Version: 1.0.0
 */

if ( ! defined( 'ABSPATH' ) ) exit;

// 1. Register dynamic query variable
function elan_register_query_vars( $vars ) {
    $vars[] = 'elan_app_route';
    return $vars;
}
add_filter( 'query_vars', 'elan_register_query_vars' );

// 2. Register wildcard rewrite rule for any path under /app/
function elan_register_react_rewrite_rules() {
    add_rewrite_rule( '^app(/(.*))?$', 'index.php?elan_app_route=true', 'top' );
}
add_action( 'init', 'elan_register_react_rewrite_rules' );

// 3. Intercept requests to /app/*, load assets, and mount the React container
function elan_render_react_app_template( $template ) {
    $is_app_route = get_query_var( 'elan_app_route' );

    if ( $is_app_route === 'true' || is_page('app') ) {
        // Enqueue dynamic production assets from Vite
        elan_enqueue_vite_production_assets();

        // Render header, mounting node, and footer
        get_header();
        echo '<div id="elan-react-root"></div>';
        get_footer();
        exit;
    }
    return $template;
}
add_filter( 'template_include', 'elan_render_react_app_template' );

// 4. Global helper function to test if Vite Dev Server is online
function elan_is_vite_dev_server_active() {
    static $vite_active = null;
    
    if ( $vite_active !== null ) {
        return $vite_active;
    }

    $vite_active = false;
    if ( isset($_SERVER['HTTP_HOST']) && (strpos($_SERVER['HTTP_HOST'], 'localhost') !== false || strpos($_SERVER['HTTP_HOST'], '127.0.0.1') !== false) ) {
        // Lightweight connection test (0.1s timeout prevents any visible performance lag)
        $connection = @fsockopen('localhost', 5173, $errno, $errstr, 0.1);
        if ( $connection ) {
            $vite_active = true;
            fclose($connection);
        }
    }
    return $vite_active;
}

// 5. Inject Vite React Preamble script block into WordPress <head> (Required for HMR)
function elan_inject_vite_react_preamble() {
    if ( elan_is_vite_dev_server_active() ) {
        ?>
        <!-- React Fast Refresh Preamble for Vite Dev Server -->
        <script type="module">
            import RefreshRuntime from 'http://localhost:5173/@react-refresh'
            RefreshRuntime.injectIntoGlobalHook(window)
            window.$RefreshReg$ = () => {}
            window.$RefreshSig$ = () => (type) => type
            window.__vite_plugin_react_preamble_installed__ = true
        </script>
        <?php
    }
}
// Attach to wp_head with high priority (1) so it runs before scripts are enqueued
add_action( 'wp_head', 'elan_inject_vite_react_preamble', 1 );

// 6. Dynamic Asset Loader
function elan_enqueue_vite_production_assets() {
    $plugin_dir_path = plugin_dir_path(__FILE__);
    $plugin_dir_url  = plugin_dir_url(__FILE__);
    
    // =========================================================================
    // DEVELOPMENT MODE: Load from active Vite Dev Server
    // =========================================================================
    if ( elan_is_vite_dev_server_active() ) {
        // Enqueue Vite client module
        wp_enqueue_script(
            'elan-vite-client',
            'http://localhost:5173/@vite/client',
            array(),
            null,
            true
        );

        // Enqueue active development main.jsx
        wp_enqueue_script(
            'elan-react-app-js',
            'http://localhost:5173/src/main.jsx',
            array('elan-vite-client'),
            null,
            true
        );
        return; 
    }

    // =========================================================================
    // PRODUCTION PREVIEW MODE: Fallback to compiled dist/ files
    // =========================================================================
    $manifest_path = $plugin_dir_path . 'dist/.vite/manifest.json';
    if ( ! file_exists($manifest_path) ) {
        $manifest_path = $plugin_dir_path . 'dist/manifest.json';
    }

    if ( file_exists($manifest_path) ) {
        $manifest = json_decode(file_get_contents($manifest_path), true);
        $entry_key = 'src/main.jsx';

        if ( isset($manifest[$entry_key]) ) {
            $js_file = $manifest[$entry_key]['file'];
            
            wp_enqueue_script(
                'elan-react-app-js',
                $plugin_dir_url . 'dist/' . $js_file,
                array(),
                null,
                true
            );

            if ( isset($manifest[$entry_key]['css']) ) {
                foreach ( $manifest[$entry_key]['css'] as $css_file ) {
                    wp_enqueue_style(
                        'elan-react-app-css',
                        $plugin_dir_url . 'dist/' . $css_file,
                        array(),
                        null
                    );
                }
            }
        }
    }
}

// 7. Force Enqueued Scripts to load as ES Modules
function elan_set_script_as_module( $tag, $handle, $src ) {
    $module_handles = array( 'elan-vite-client', 'elan-react-app-js' );

    if ( in_array( $handle, $module_handles ) ) {
        return '<script type="module" src="' . esc_url( $src ) . '"></script>' . "\n";
    }
    return $tag;
}
add_filter( 'script_loader_tag', 'elan_set_script_as_module', 10, 3 );