import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Input from '../../components/Input/Input';
import SocialButton from '../../components/SocialButton/SocialButton';
import './Login.css';

const Login = () => {
    const { login } = useAuth();
    const navigate = useNavigate();

    // Form states
    const [formData, setFormData] = useState({ email: '', password: '' });
    const [errors, setErrors] = useState({});
    const [apiError, setApiError] = useState('');
    const [isSubmitting, setIsSubmitting] = useState(false);
    const [showPassword, setShowPassword] = useState(false);

    const handleInputChange = (e) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
        if (errors[name]) setErrors(prev => ({ ...prev, [name]: '' }));
        if (apiError) setApiError('');
    };

    const handleFormSubmit = async (e) => {
        e.preventDefault();
        
        const tempErrors = {};
        if (!formData.email) tempErrors.email = 'Enter your email address';
        if (!formData.password) tempErrors.password = 'Enter your password';
        
        if (Object.keys(tempErrors).length > 0) {
            setErrors(tempErrors);
            return;
        }

        setIsSubmitting(true);
        try {
            await login(formData);
            navigate('/dashboard', { replace: true });
        } catch (err) {
            setApiError(err.message || 'Invalid email or password.');
        } finally {
            setIsSubmitting(false);
        }
    };

    return (
        <div className="elan-login-layout">
            
            {/* Left Column: Cover Image & Value Props */}
            <div className="elan-login-hero-side">
                {/* Top Section Logo */}
                <div className="elan-login-hero-top">
                    <h3>É L Â N</h3>
                    <span className="brand-subtag">Luxury Curation</span>
                    <div className="hero-divider-line" />
                </div>

                {/* Center Heading Section */}
                <div className="elan-login-hero-middle">
                    <h1>Elevate Your Style.</h1>
                    <p>
                        Sign in to access your curated wardrobe, personalised recommendations and exclusive collections.
                    </p>
                </div>

                {/* Bottom Value Props Grid */}
                <div className="elan-login-hero-bottom">
                    
                    {/* Item 1 */}
                    <div className="elan-login-prop-item">
                        <div className="elan-login-prop-item-header">
                            <svg viewBox="0 0 24 24">
                                <path d="M15 3H9L7.5 5.5H4v4h2v11.5h12V9.5h2v-4h-3.5L15 3z" />
                            </svg>
                            <span>Curated for You</span>
                        </div>
                        <p>Expert stylists handpick every piece.</p>
                    </div>

                    {/* Item 2 */}
                    <div className="elan-login-prop-item">
                        <div className="elan-login-prop-item-header">
                            <svg viewBox="0 0 24 24">
                                <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                            </svg>
                            <span>Premium Brands</span>
                        </div>
                        <p>Access 2000+ luxury and global brands.</p>
                    </div>

                    {/* Item 3 */}
                    <div className="elan-login-prop-item">
                        <div className="elan-login-prop-item-header">
                            <svg viewBox="0 0 24 24">
                                <path d="M12 3l8 4v10l-8 4-8-4V7l8-4z" />
                                <path d="M12 3v18M12 12l8-4M12 12l-8-4" />
                            </svg>
                            <span>Exclusive Perks</span>
                        </div>
                        <p>Members enjoy special offers and early access.</p>
                    </div>

                </div>
            </div>

            {/* Right Side: Sign-In Container */}
            <div className="elan-login-form-side">
                
                {/* Login Form Container Card */}
                <div className="elan-auth-card">
                    <div className="elan-auth-card-header">
                        <h2>Welcome Back </h2>
                        <p>
                            Sign in to access your curated wardrobe, stylist recommendations and exclusive collections.
                        </p>
                        <div className="elan-form-accent-line" />
                    </div>

                    {apiError && (
                        <div className="elan-api-error">
                            {apiError}
                        </div>
                    )}

                    <form onSubmit={handleFormSubmit} noValidate>
                        {/* Email Input with SVG Envelope Icon */}
                        <Input
                            type="email"
                            label="Email Address"
                            placeholder="Enter your email"
                            name="email"
                            value={formData.email}
                            onChange={handleInputChange}
                            error={errors.email}
                            disabled={isSubmitting}
                            leftIcon={
                                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                                    <polyline points="22,6 12,13 2,6" />
                                </svg>
                            }
                            required
                        />

                        {/* Password Input with Lock Icon and SHOW/HIDE Text */}
                        <Input
                            type={showPassword ? "text" : "password"}
                            label="Password"
                            placeholder="Enter your password"
                            name="password"
                            value={formData.password}
                            onChange={handleInputChange}
                            error={errors.password}
                            disabled={isSubmitting}
                            leftIcon={
                                <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                                    <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                                    <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                                </svg>
                            }
                          rightIcon={
    <button
        type="button"
        onClick={() => setShowPassword(!showPassword)}
        className="show-password"
        aria-label={showPassword ? "Hide password" : "Show password"}
    >
        {showPassword ? (
            // Eye Off
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M17.94 17.94A10.94 10.94 0 0 1 12 20C7 20 2.73 16.89 1 12c.73-2.06 2-3.86 3.6-5.23" />
                <path d="M9.9 4.24A10.94 10.94 0 0 1 12 4c5 0 9.27 3.11 11 8a11.82 11.82 0 0 1-1.67 2.68" />
                <path d="M1 1l22 22" />
                <path d="M14.12 14.12A3 3 0 1 1 9.88 9.88" />
            </svg>
        ) : (
            // Eye
            <svg
                xmlns="http://www.w3.org/2000/svg"
                width="20"
                height="20"
                viewBox="0 0 24 24"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
            >
                <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8S1 12 1 12z" />
                <circle cx="12" cy="12" r="3" />
            </svg>
        )}
    </button>
}
                            required
                        />

                        {/* Options: Remember me & Forgot Link */}
                        <div className="elan-password-options">
                            <label className="elan-remember-me-label">
                                <input type="checkbox" className="elan-remember-me-checkbox" />
                                <span>Remember me</span>
                            </label>
                            <Link to="/forgot-password" className="elan-forgot-password-link">
                                Forgot Password?
                            </Link>
                        </div>

                        {/* CTA Button */}
                        <button type="submit" disabled={isSubmitting} className="elan-btn-submit">
                            {isSubmitting ? (
                                <svg className="elan-loader-spin" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                </svg>
                            ) : (
                                <>
                                    Sign In <span>→</span>
                                </>
                            )}
                        </button>
                    </form>

                    {/* OR Separator */}
                    <div className="elan-or-separator">
                        <div className="elan-or-line"></div>
                        <span className="elan-or-text">OR</span>
                    </div>

                    {/* Social Logins */}
                    <div className="elan-social-grid">
                        <SocialButton icon={
                            <svg viewBox="0 0 24 24" style={{ width: '100%', height: '100%' }}>
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" />
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z" />
                            </svg>
                        }>
                            Continue with Google
                        </SocialButton>
                        <SocialButton icon={
                            <svg viewBox="0 0 24 24" style={{ width: '100%', height: '100%' }} fill="currentColor">
                                <path d="M18.71 19.5c-.83 1.24-1.71 2.45-3.05 2.47-1.34.03-1.77-.79-3.29-.79-1.53 0-2 .77-3.27.82-1.31.05-2.3-1.32-3.14-2.53C4.25 17 2.94 12.45 4.7 9.39c.87-1.52 2.43-2.48 4.12-2.51 1.28-.02 2.5.87 3.29.87.78 0 2.26-1.07 3.81-.91.65.07 2.47.3 3.64 2.98-.09.06-2.17 1.28-2.15 3.81.03 3.02 2.65 4.03 2.68 4.04-.03.07-.42.14-1.38 1.83M15.97 4.17c.66-.81 1.11-1.93.99-3.06-.96.05-2.13.65-2.82 1.46-.59.69-1.11 1.83-1.01 2.95 1.07.08 2.18-.54 2.84-1.35z" />
                            </svg>
                        }>
                            Continue with Apple
                        </SocialButton>
                    </div>

                    {/* Signup Redirection */}
                    <div className="signup-text">
                        New to ÉLAN?
                        <Link to="/signup">Create an account</Link>
                    </div>
                </div>

            </div>

        </div>
    );
};

export default Login;