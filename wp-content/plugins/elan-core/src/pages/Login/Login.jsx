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
                <div className="elan-login-hero-top">
                    <h3 className="brand-subtag">ÉLAN LUXURY CURATION</h3>
                </div>

                <div className="elan-login-hero-middle">
                    <h1>Your Style.<br />Personalized.<br />Effortless.</h1>
                    <p>Personal styling, premium brands, delivered to your door.</p>
                </div>

                <div className="elan-login-hero-bottom">
                    <div className="elan-login-prop-item">
                        <svg viewBox="0 0 24 24">
                            <path d="M15 3H9L7.5 5.5H4v4h2v11.5h12V9.5h2v-4h-3.5L15 3z" />
                        </svg>
                        <span>Handpicked<br />Just For You</span>
                    </div>
                    <div className="elan-login-prop-item">
                        <svg viewBox="0 0 24 24">
                            <path d="M6 3h12l4 6-10 12L2 9z" />
                        </svg>
                        <span>Premium Brands<br />& Quality</span>
                    </div>
                    <div className="elan-login-prop-item">
                        <svg viewBox="0 0 24 24">
                            <rect x="2" y="3" width="20" height="14" rx="2" ry="2" />
                            <path d="M8 21h8M12 17v4" />
                        </svg>
                        <span>Try. Love. Only<br />Then You Pay.</span>
                    </div>
                </div>
            </div>

            {/* Right Column: Security Login Form */}
            <div className="elan-login-form-side">
                <div className="elan-login-form-top-link">
                    <span>Don’t have an account?</span>
                    <Link to="/signup">Sign up</Link>
                </div>

                <div className="elan-auth-card">
                    <div className="elan-auth-card-header">
                        <h2>Welcome Back</h2>
                        <p>Log in to continue your style journey with Élan.</p>
                        <div className="elan-form-accent-line" />
                    </div>

                    {apiError && <div className="elan-api-error">{apiError}</div>}

                    <form onSubmit={handleFormSubmit} noValidate>
                        <Input
                            type="email"
                            label="Email Address"
                            placeholder="Enter your email address"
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
                                <button type="button" onClick={() => setShowPassword(!showPassword)} className="focus:outline-none" style={{ background: 'none', border: 'none', padding: 0 }}>
                                    {showPassword ? (
                                        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                                            <path d="M17.94 17.94A10.07 10.07 0 0 1 12 20c-7 0-11-8-11-8a18.45 18.45 0 0 1 5.06-5.94M9.9 4.24A9.12 9.12 0 0 1 12 4c7 0 11 8 11 8a18.5 18.45 0 0 1-2.16 3.19m-6.72-1.07a3 3 0 1 1-4.24-4.24" />
                                            <line x1="1" y1="1" x2="23" y2="23" />
                                        </svg>
                                    ) : (
                                        <svg width="18" height="18" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24">
                                            <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
                                            <circle cx="12" cy="12" r="3" />
                                        </svg>
                                    )}
                                </button>
                            }
                            required
                        />

                        <div className="elan-password-options">
                            <label className="elan-remember-me-label">
                                <input type="checkbox" className="elan-remember-me-checkbox" />
                                <span>Remember me</span>
                            </label>
                            <Link to="/forgot-password" className="elan-forgot-password-link">
                                Forgot password?
                            </Link>
                        </div>

                        <button type="submit" disabled={isSubmitting} className="elan-btn-submit">
                            {isSubmitting ? (
                                <svg className="elan-loader-spin" fill="none" viewBox="0 0 24 24">
                                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                                </svg>
                            ) : (
                                "Log In"
                            )}
                        </button>
                    </form>

                    <div className="elan-or-separator">
                        <div className="elan-or-line"></div>
                        <span className="elan-or-text">OR</span>
                    </div>

                    <div className="elan-social-grid">
                        <SocialButton icon={
                            <svg viewBox="0 0 24 24" style={{ width: '100%', height: '100%' }}>
                                <path fill="#4285F4" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                                <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                                <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.06H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.94l3.66-2.85z" />
                                <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.47 2.18 7.06l3.66 2.85c.87-2.6 3.3-4.53 6.16-4.53z" />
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
                </div>

                <div className="elan-secure-foot">
                    <svg viewBox="0 0 24 24">
                        <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                        <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                    </svg>
                    <span>Your data is secure and encrypted.</span>
                </div>
            </div>
        </div>
    );
};

export default Login;