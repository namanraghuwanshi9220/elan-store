<?php
/**
 * The template for displaying the footer
 */
?>
    </main> <!-- Agar header mein <main> start kiya tha, toh yahan close hoga -->

    <!-- Basic Footer Layout -->
    <footer style="text-align: center; padding: 40px 20px; background-color: #f8f9fa; margin-top: 50px;">
        <p>&copy; <?php echo date('Y'); ?> Élan Store. All rights reserved.</p>
    </footer>

    <!-- SABSE IMPORTANT LINE: Yeh aapki JS files ko load karti hai -->
    <?php wp_footer(); ?> 

</body>
</html>