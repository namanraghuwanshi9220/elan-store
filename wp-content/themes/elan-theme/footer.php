<?php
/**
 * The template for displaying the footer
 *
 * @package ELAN
 */
?>

</main>

<footer class="elan-footer">

    <!-- ===========================
         TOP BENEFITS BAR
    ============================ -->

    <div class="footer-benefits">

        <div class="benefits-container">

            <div class="benefit-item">

                <i class="fa-solid fa-truck"></i>

                <span>Free shipping & returns</span>

            </div>

            <div class="benefit-divider"></div>

            <div class="benefit-item">

                <i class="fa-solid fa-house"></i>

                <span>Try at home</span>

            </div>

            <div class="benefit-divider"></div>

            <div class="benefit-item">

                <i class="fa-regular fa-heart"></i>

                <span>Only pay for what you keep</span>

            </div>

        </div>

    </div>


    <!-- ===========================
         MAIN FOOTER
    ============================ -->

    <div class="footer-main">

        <div class="footer-container">

            <!-- Brand -->

            <div class="footer-brand">

                <a href="<?php echo esc_url(home_url('/')); ?>" class="footer-logo">

                    ÉLAN

                </a>

                <p>

                    Personalised style,<br>
                    Curated by real people.

                </p>

            </div>



            <!-- Shop -->

            <div class="footer-column">

                <h4>Shop</h4>

                <ul>

                    <li>
                        <a href="<?php echo esc_url(home_url('/mens')); ?>">
                            Men's
                        </a>
                    </li>

                    <li>
                        <a href="<?php echo esc_url(home_url('/womens')); ?>">
                            Women's
                        </a>
                    </li>

                    <li>
                        <a href="<?php echo esc_url(home_url('/kids')); ?>">
                            Kid's
                        </a>
                    </li>

                </ul>

            </div>



            <!-- Company -->

            <div class="footer-column">

                <h4>Company</h4>

                <ul>

                    <li><a href="#">About Us</a></li>

                    <li><a href="#">Careers</a></li>

                    <li><a href="#">Press</a></li>

                </ul>

            </div>



            <!-- Help -->

            <div class="footer-column">

                <h4>Help</h4>

                <ul>

                    <li><a href="#">Help Center</a></li>

                    <li><a href="#">Returns</a></li>

                    <li><a href="#">Contact Us</a></li>

                </ul>

            </div>



            <!-- Legal -->

            <div class="footer-column">

                <h4>Legal</h4>

                <ul>

                    <li><a href="#">Terms</a></li>

                    <li><a href="#">Privacy</a></li>

                    <li><a href="#">Accessibility</a></li>

                </ul>

            </div>



            <!-- Follow -->

            <div class="footer-column footer-follow">

                <h4>Follow us</h4>

                <div class="social-icons">

                    <a href="#" aria-label="Instagram">
                        <i class="fab fa-instagram"></i>
                    </a>

                    <a href="#" aria-label="Facebook">
                        <i class="fab fa-facebook"></i>
                    </a>

                    <a href="#" aria-label="Pinterest">
                        <i class="fab fa-pinterest-p"></i>
                    </a>

                    <a href="#" aria-label="YouTube">
                        <i class="fab fa-youtube"></i>
                    </a>

                </div>

            </div>

        </div>

    </div>



    <!-- ===========================
         COPYRIGHT
    ============================ -->

    <div class="footer-bottom">

        <p>

            © <?php echo date('Y'); ?>

            ÉLAN Styling, Inc.

            All rights reserved.

        </p>

    </div>

</footer>

<?php wp_footer(); ?>

</body>
</html>