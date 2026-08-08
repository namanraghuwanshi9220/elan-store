import React, { useState } from 'react';
import { useSearchParams } from 'react-router-dom';
import './Quiz.css';

const Quiz = () => {
    // 1. URL Search Parameter Sync (Fixes Browser Reload Reset Issue)
    const [searchParams, setSearchParams] = useSearchParams();
    const step = parseInt(searchParams.get('step') || '0', 10);
    
    // 2. Centralized State Container for All Answers
    const [quizAnswers, setQuizAnswers] = useState({
        shoppingFor: '',      // Step 1: "myself" | "partner" | "child" | "gift"
        gender: '',           // Step 2: "women" | "men" | "kids"
        ageGroup: '',         // Step 3: "18-24" | "25-34" | "35-44" | "45+"
        bodyType: '',         // Step 4: "rectangle" | "pear" | "apple" | "hourglass" | "athletic"
        stylePreferences: [], // Step 5: Array of active preferences, max 3 choices
        // Skeletons ready for upcoming steps:
        sizes: {},
        styleProfile: [],
        budgetRange: ''
    });

    // Helper functions for state and URL navigation
    const goToStep = (targetStep) => {
        if (targetStep < 0) return;
        setSearchParams({ step: targetStep.toString() });
    };

    const handleSelect = (key, value) => {
        setQuizAnswers(prev => ({
            ...prev,
            [key]: value
        }));
    };

    // Multi-Select Style Handler (Enforces a max limit of 3 choices)
    const handleStyleToggle = (styleValue) => {
        setQuizAnswers(prev => {
            const currentSelection = prev.stylePreferences || [];
            if (currentSelection.includes(styleValue)) {
                return {
                    ...prev,
                    stylePreferences: currentSelection.filter(item => item !== styleValue)
                };
            } else {
                if (currentSelection.length < 3) {
                    return {
                        ...prev,
                        stylePreferences: [...currentSelection, styleValue]
                    };
                }
                return prev; // Ignore choice if 3 items are already selected
            }
        });
    };

    // =========================================================================
    // STEP 0: LANDING PAGE
    // =========================================================================
    if (step === 0) {
        return (
            <div className="elan-quiz-layout animate-fade-up">
                {/* Left Column: Cover Image */}
                <div className="elan-quiz-hero-side">
                    <div className="elan-quiz-hero-top">
                        <h3>É L Â N</h3>
                        <span className="brand-subtag">Luxury Curation</span>
                        <div className="hero-divider-line" />
                    </div>
                </div>

                {/* Right Column: Information Side */}
                <div className="elan-quiz-info-side">
                    <h1 className="elan-quiz-title">Discover<br />Your Personal Style</h1>
                    <p className="elan-quiz-desc">Takes only 2 Minutes</p>

                    <div className="elan-quiz-props-list">
                        <div className="elan-quiz-prop-item">
                            <div className="elan-quiz-prop-icon">
                                <svg viewBox="0 0 24 24"><circle cx="12" cy="7" r="4" /><path d="M5.5 21c0-4 3.5-7 6.5-7s6.5 3 6.5 7" /></svg>
                            </div>
                            <div className="elan-quiz-prop-text">
                                <h4>AI + Human Stylist Expertise</h4>
                            </div>
                        </div>

                        <div className="elan-quiz-prop-item">
                            <div className="elan-quiz-prop-icon">
                                <svg viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2" ry="2" /><line x1="16" y1="2" x2="16" y2="6" /><line x1="8" y1="2" x2="8" y2="6" /><line x1="3" y1="10" x2="21" y2="10" /></svg>
                            </div>
                            <div className="elan-quiz-prop-text">
                                <h4>2000+ Luxury &amp; Global Brands</h4>
                            </div>
                        </div>

                        <div className="elan-quiz-prop-item">
                            <div className="elan-quiz-prop-icon">
                                <svg viewBox="0 0 24 24"><path d="M15 3H9L7.5 5.5H4v4h2v11.5h12V9.5h2v-4h-3.5L15 3z" /></svg>
                            </div>
                            <div className="elan-quiz-prop-text">
                                <h4>Personalized Picks Just For You</h4>
                            </div>
                        </div>
                    </div>

                    <div className="elan-quiz-btn-container">
                        <button type="button" onClick={() => goToStep(1)} className="elan-quiz-btn">
                            Start My Style Quiz <span>→</span>
                        </button>
                        <span className="elan-quiz-timer-footnote">No commitment. Just better style.</span>
                    </div>
                </div>

                {/* Floating Value Props Footer Bar */}
                <div className="elan-quiz-floating-footer">
                    <div className="elan-quiz-foot-item">
                        <div className="elan-quiz-foot-icon"><svg viewBox="0 0 24 24"><circle cx="12" cy="7" r="4" /><path d="M5.5 21c0-4 3.5-7 6.5-7s6.5 3 6.5 7" /></svg></div>
                        <div className="elan-quiz-foot-text"><h5>Curated for You</h5><p>Handpicked by expert stylists</p></div>
                    </div>
                    <div className="elan-quiz-foot-item">
                        <div className="elan-quiz-foot-icon"><svg viewBox="0 0 24 24"><path d="M6 3h12l4 6-10 12L2 9z" /></svg></div>
                        <div className="elan-quiz-foot-text"><h5>Premium Brands</h5><p>Access 2000+ luxury brands</p></div>
                    </div>
                    <div className="elan-quiz-foot-item">
                        <div className="elan-quiz-foot-icon"><svg viewBox="0 0 24 24"><path d="M6 3h12l4 6-10 12L2 9z" /></svg></div>
                        <div className="elan-quiz-foot-text"><h5>Exclusive Perks</h5><p>Members enjoy special offers</p></div>
                    </div>
                </div>
            </div>
        );
    }

    // =========================================================================
    // STEP 1: WHO ARE YOU SHOPPING FOR?
    // =========================================================================
    if (step === 1) {
        return (
            <div className="elan-quiz-step-page animate-fade-up">
                <header className="elan-quiz-step-header">
                    <div className="elan-quiz-step-header-top">
                        <button type="button" onClick={() => goToStep(0)} className="elan-quiz-step-header-back-trigger" aria-label="Go Back">
                            <svg viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
                        </button>
                        <span className="elan-quiz-step-header-logo">Q U I Z</span>
                        <div style={{ width: '34px' }} />
                    </div>

                    <div className="elan-quiz-progress-wrapper">
                        <div className="elan-quiz-progress-track">
                            <div className="elan-quiz-progress-bar" style={{ width: '10%' }} />
                        </div>
                        <span className="elan-quiz-progress-counter">1 / 10</span>
                    </div>
                </header>

                <section className="elan-quiz-step-content">
                    <h2 className="elan-quiz-question-title">Who are you<br />shopping for?</h2>

                    <div className="elan-quiz-options-grid">
                        <div 
                            className={`elan-quiz-option-card ${quizAnswers.shoppingFor === 'myself' ? 'selected' : ''}`}
                            onClick={() => handleSelect('shoppingFor', 'myself')}
                        >
                            {quizAnswers.shoppingFor === 'myself' && (
                                <div className="elan-quiz-option-badge-selected"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg></div>
                            )}
                            <div className="elan-quiz-option-card-icon">
                                <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="4" /><path d="M5.5 21c0-4 3.5-7 6.5-7s6.5 3 6.5 7" /></svg>
                            </div>
                            <span className="elan-quiz-option-card-text">Myself</span>
                        </div>

                        <div 
                            className={`elan-quiz-option-card ${quizAnswers.shoppingFor === 'partner' ? 'selected' : ''}`}
                            onClick={() => handleSelect('shoppingFor', 'partner')}
                        >
                            {quizAnswers.shoppingFor === 'partner' && (
                                <div className="elan-quiz-option-badge-selected"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg></div>
                            )}
                            <div className="elan-quiz-option-card-icon">
                                <svg viewBox="0 0 24 24"><path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" /><circle cx="9" cy="7" r="4" /><path d="M23 21v-2a4 4 0 0 0-3-3.87" /><path d="M16 3.13a4 4 0 0 1 0 7.75" /></svg>
                            </div>
                            <span className="elan-quiz-option-card-text">My Partner</span>
                        </div>

                        <div 
                            className={`elan-quiz-option-card ${quizAnswers.shoppingFor === 'child' ? 'selected' : ''}`}
                            onClick={() => handleSelect('shoppingFor', 'child')}
                        >
                            {quizAnswers.shoppingFor === 'child' && (
                                <div className="elan-quiz-option-badge-selected"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg></div>
                            )}
                            <div className="elan-quiz-option-card-icon">
                                <svg viewBox="0 0 24 24"><circle cx="12" cy="8" r="3" /><path d="M6 19c0-3 3-5 6-5s6 2 6 5v2H6v-2z" /></svg>
                            </div>
                            <span className="elan-quiz-option-card-text">My Child</span>
                        </div>

                        <div 
                            className={`elan-quiz-option-card ${quizAnswers.shoppingFor === 'gift' ? 'selected' : ''}`}
                            onClick={() => handleSelect('shoppingFor', 'gift')}
                        >
                            {quizAnswers.shoppingFor === 'gift' && (
                                <div className="elan-quiz-option-badge-selected"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg></div>
                            )}
                            <div className="elan-quiz-option-card-icon">
                                <svg viewBox="0 0 24 24"><rect x="3" y="8" width="18" height="13" rx="2" ry="2" /><path d="M12 8V3M12 8h-4a2 2 0 0 1-2-2v0a2 2 0 0 1 2-2h4M12 8h4a2 2 0 0 1 2-2v0a2 2 0 0 0-2-2h-4" /><line x1="12" y1="8" x2="12" y2="21" /></svg>
                            </div>
                            <span className="elan-quiz-option-card-text">Gift for Someone</span>
                        </div>
                    </div>
                </section>

                <footer className="elan-quiz-step-footer">
                    <button type="button" onClick={() => goToStep(0)} className="elan-quiz-step-btn-back" aria-label="Go Back">
                        <svg viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
                    </button>
                    <button type="button" onClick={() => goToStep(2)} disabled={!quizAnswers.shoppingFor} className="elan-quiz-step-btn-next">
                        Next <span>→</span>
                    </button>
                </footer>
            </div>
        );
    }

    // =========================================================================
    // STEP 2: WHAT IS YOUR GENDER?
    // =========================================================================
    if (step === 2) {
        return (
            <div className="elan-quiz-step-page animate-fade-up">
                <header className="elan-quiz-step-header">
                    <div className="elan-quiz-step-header-top">
                        <button type="button" onClick={() => goToStep(1)} className="elan-quiz-step-header-back-trigger" aria-label="Go Back">
                            <svg viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
                        </button>
                        <span className="elan-quiz-step-header-logo">Q U I Z</span>
                        <div style={{ width: '34px' }} />
                    </div>

                    <div className="elan-quiz-progress-wrapper">
                        <div className="elan-quiz-progress-track">
                            <div className="elan-quiz-progress-bar" style={{ width: '20%' }} />
                        </div>
                        <span className="elan-quiz-progress-counter">2 / 10</span>
                    </div>
                </header>

                <section className="elan-quiz-step-content">
                    <h2 className="elan-quiz-question-title">What is your gender?</h2>

                    <div className="elan-quiz-gender-grid">
                        {/* Women */}
                        <div 
                            className={`elan-quiz-gender-card ${quizAnswers.gender === 'women' ? 'selected' : ''}`}
                            onClick={() => handleSelect('gender', 'women')}
                        >
                            {quizAnswers.gender === 'women' && (
                                <div className="elan-quiz-option-badge-selected"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg></div>
                            )}
                            <div className="elan-quiz-gender-image-wrapper">
                                <img src="https://res.cloudinary.com/nyvax6v5/image/upload/v1782889128/ChatGPT_Image_Jul_1_2026_12_24_41_PM_rkoas5.png" alt="Women Styling" />
                            </div>
                            <div className="elan-quiz-gender-label-bar">
                                <span>Women</span>
                            </div>
                        </div>

                        {/* Men */}
                        <div 
                            className={`elan-quiz-gender-card ${quizAnswers.gender === 'men' ? 'selected' : ''}`}
                            onClick={() => handleSelect('gender', 'men')}
                        >
                            {quizAnswers.gender === 'men' && (
                                <div className="elan-quiz-option-badge-selected"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg></div>
                            )}
                            <div className="elan-quiz-gender-image-wrapper">
                                <img src="https://res.cloudinary.com/nyvax6v5/image/upload/v1782889112/ChatGPT_Image_Jul_1_2026_12_24_54_PM_h6v9br.png" alt="Men Styling" />
                            </div>
                            <div className="elan-quiz-gender-label-bar">
                                <span>Men</span>
                            </div>
                        </div>

                        {/* Kids */}
                        <div 
                            className={`elan-quiz-gender-card ${quizAnswers.gender === 'kids' ? 'selected' : ''}`}
                            onClick={() => handleSelect('gender', 'kids')}
                        >
                            {quizAnswers.gender === 'kids' && (
                                <div className="elan-quiz-option-badge-selected"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg></div>
                            )}
                            <div className="elan-quiz-gender-image-wrapper">
                                <img src="https://res.cloudinary.com/nyvax6v5/image/upload/v1782972858/2_2026_11_40_58AM_fn8hhd.png" alt="Kids Styling" />
                            </div>
                            <div className="elan-quiz-gender-label-bar">
                                <span>Kids</span>
                            </div>
                        </div>
                    </div>
                </section>

                <footer className="elan-quiz-step-footer">
                    <button type="button" onClick={() => goToStep(1)} className="elan-quiz-step-btn-back" aria-label="Go Back">
                        <svg viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
                    </button>
                    <button type="button" onClick={() => goToStep(3)} disabled={!quizAnswers.gender} className="elan-quiz-step-btn-next">
                        Next <span>→</span>
                    </button>
                </footer>
            </div>
        );
    }

    // =========================================================================
    // STEP 3: WHAT IS YOUR AGE?
    // =========================================================================
    if (step === 3) {
        return (
            <div className="elan-quiz-step-page animate-fade-up">
                <header className="elan-quiz-step-header">
                    <div className="elan-quiz-step-header-top">
                        <button type="button" onClick={() => goToStep(2)} className="elan-quiz-step-header-back-trigger" aria-label="Go Back">
                            <svg viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
                        </button>
                        <span className="elan-quiz-step-header-logo">Q U I Z</span>
                        <div style={{ width: '34px' }} />
                    </div>

                    <div className="elan-quiz-progress-wrapper">
                        <div className="elan-quiz-progress-track">
                            <div className="elan-quiz-progress-bar" style={{ width: '30%' }} />
                        </div>
                        <span className="elan-quiz-progress-counter">3 / 10</span>
                    </div>
                </header>

                <section className="elan-quiz-step-content">
                    <h2 className="elan-quiz-question-title">What is your age?</h2>

                    <div className="elan-quiz-options-grid">
                        {/* 18 - 24 */}
                        <div 
                            className={`elan-quiz-option-card ${quizAnswers.ageGroup === '18-24' ? 'selected' : ''}`}
                            onClick={() => handleSelect('ageGroup', '18-24')}
                        >
                            {quizAnswers.ageGroup === '18-24' && (
                                <div className="elan-quiz-option-badge-selected"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg></div>
                            )}
                            <div className="elan-quiz-option-card-icon">
                                <svg viewBox="0 0 24 24">
                                    <path d="M12 14c-4 0-6 2-6 5v2h12v-2c0-3-2-5-6-5z" />
                                    <circle cx="12" cy="7" r="3" />
                                    <path d="M10 4.5l2-1.5 2 1.5M10 4h4" />
                                </svg>
                            </div>
                            <span className="elan-quiz-option-card-text">18 - 24</span>
                            <span style={{ fontSize: '11px', color: 'var(--elan-muted)', fontWeight: '600', textTransform: 'uppercase', marginTop: '2px' }}>years</span>
                        </div>

                        {/* 25 - 34 */}
                        <div 
                            className={`elan-quiz-option-card ${quizAnswers.ageGroup === '25-34' ? 'selected' : ''}`}
                            onClick={() => handleSelect('ageGroup', '25-34')}
                        >
                            {quizAnswers.ageGroup === '25-34' && (
                                <div className="elan-quiz-option-badge-selected"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg></div>
                            )}
                            <div className="elan-quiz-option-card-icon">
                                <svg viewBox="0 0 24 24">
                                    <path d="M12 14c-4 0-6 2-6 5v2h12v-2c0-3-2-5-6-5z" />
                                    <circle cx="12" cy="7" r="3" />
                                    <path d="M11 9.5a1.5 1.5 0 0 1 2 0" />
                                </svg>
                            </div>
                            <span className="elan-quiz-option-card-text">25 - 34</span>
                            <span style={{ fontSize: '11px', color: 'var(--elan-muted)', fontWeight: '600', textTransform: 'uppercase', marginTop: '2px' }}>years</span>
                        </div>

                        {/* 35 - 44 */}
                        <div 
                            className={`elan-quiz-option-card ${quizAnswers.ageGroup === '35-44' ? 'selected' : ''}`}
                            onClick={() => handleSelect('ageGroup', '35-44')}
                        >
                            {quizAnswers.ageGroup === '35-44' && (
                                <div className="elan-quiz-option-badge-selected"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg></div>
                            )}
                            <div className="elan-quiz-option-card-icon">
                                <svg viewBox="0 0 24 24">
                                    <path d="M12 14c-4 0-6 2-6 5v2h12v-2c0-3-2-5-6-5z" />
                                    <circle cx="12" cy="7" r="3" />
                                    <path d="M9 5a3 3 0 0 1 6 0" />
                                </svg>
                            </div>
                            <span className="elan-quiz-option-card-text">35 - 44</span>
                            <span style={{ fontSize: '11px', color: 'var(--elan-muted)', fontWeight: '600', textTransform: 'uppercase', marginTop: '2px' }}>years</span>
                        </div>

                        {/* 45+ */}
                        <div 
                            className={`elan-quiz-option-card ${quizAnswers.ageGroup === '45+' ? 'selected' : ''}`}
                            onClick={() => handleSelect('ageGroup', '45+')}
                        >
                            {quizAnswers.ageGroup === '45+' && (
                                <div className="elan-quiz-option-badge-selected"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg></div>
                            )}
                            <div className="elan-quiz-option-card-icon">
                                <svg viewBox="0 0 24 24">
                                    <path d="M12 14c-4 0-6 2-6 5v2h12v-2c0-3-2-5-6-5z" />
                                    <circle cx="12" cy="7" r="3" />
                                    <path d="M10 6.5h4" />
                                    <circle cx="10" cy="7.5" r="1" />
                                    <circle cx="14" cy="7.5" r="1" />
                                </svg>
                            </div>
                            <span className="elan-quiz-option-card-text">45+</span>
                            <span style={{ fontSize: '11px', color: 'var(--elan-muted)', fontWeight: '600', textTransform: 'uppercase', marginTop: '2px' }}>years</span>
                        </div>
                    </div>
                </section>

                <footer className="elan-quiz-step-footer">
                    <button type="button" onClick={() => goToStep(2)} className="elan-quiz-step-btn-back" aria-label="Go Back">
                        <svg viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
                    </button>
                    <button type="button" onClick={() => goToStep(4)} disabled={!quizAnswers.ageGroup} className="elan-quiz-step-btn-next">
                        Next <span>→</span>
                    </button>
                </footer>
            </div>
        );
    }

    // =========================================================================
    // STEP 4: WHAT IS YOUR BODY TYPE? (UNIVERSAL MINIMAL TAILOR MANNEQUINS)
    // =========================================================================
    if (step === 4) {
        return (
            <div className="elan-quiz-step-page animate-fade-up">
                <header className="elan-quiz-step-header">
                    <div className="elan-quiz-step-header-top">
                        <button type="button" onClick={() => goToStep(3)} className="elan-quiz-step-header-back-trigger" aria-label="Go Back">
                            <svg viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
                        </button>
                        <span className="elan-quiz-step-header-logo">Q U I Z</span>
                        <div style={{ width: '34px' }} />
                    </div>

                    <div className="elan-quiz-progress-wrapper">
                        <div className="elan-quiz-progress-track">
                            <div className="elan-quiz-progress-bar" style={{ width: '40%' }} />
                        </div>
                        <span className="elan-quiz-progress-counter">4 / 10</span>
                    </div>
                </header>

                <section className="elan-quiz-step-content">
                    <h2 className="elan-quiz-question-title">What is your body type?</h2>

                    <div className="elan-quiz-body-type-grid">
                        
                        {/* Option 1: Rectangle */}
                        <div 
                            className={`elan-quiz-body-card ${quizAnswers.bodyType === 'rectangle' ? 'selected' : ''}`}
                            onClick={() => handleSelect('bodyType', 'rectangle')}
                        >
                            {quizAnswers.bodyType === 'rectangle' && (
                                <div className="elan-quiz-option-badge-selected"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg></div>
                            )}
                            <div className="elan-quiz-body-image-wrapper">
                                <svg viewBox="0 0 100 150" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                                    <path d="M35 30h30v80H35z" />
                                    <line x1="50" y1="110" x2="50" y2="140" />
                                    <path d="M35 140h30" />
                                    <circle cx="50" cy="18" r="4" />
                                </svg>
                            </div>
                            <div className="elan-quiz-body-label-bar">
                                <span>Rectangle</span>
                            </div>
                        </div>

                        {/* Option 2: Pear */}
                        <div 
                            className={`elan-quiz-body-card ${quizAnswers.bodyType === 'pear' ? 'selected' : ''}`}
                            onClick={() => handleSelect('bodyType', 'pear')}
                        >
                            {quizAnswers.bodyType === 'pear' && (
                                <div className="elan-quiz-option-badge-selected"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg></div>
                            )}
                            <div className="elan-quiz-body-image-wrapper">
                                <svg viewBox="0 0 100 150" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                                    <path d="M42 30h16l10 80H32l10-80z" />
                                    <line x1="50" y1="110" x2="50" y2="140" />
                                    <path d="M35 140h30" />
                                    <circle cx="50" cy="18" r="4" />
                                </svg>
                            </div>
                            <div className="elan-quiz-body-label-bar">
                                <span>Pear</span>
                            </div>
                        </div>

                        {/* Option 3: Apple */}
                        <div 
                            className={`elan-quiz-body-card ${quizAnswers.bodyType === 'apple' ? 'selected' : ''}`}
                            onClick={() => handleSelect('bodyType', 'apple')}
                        >
                            {quizAnswers.bodyType === 'apple' && (
                                <div className="elan-quiz-option-badge-selected"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg></div>
                            )}
                            <div className="elan-quiz-body-image-wrapper">
                                <svg viewBox="0 0 100 150" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                                    <path d="M42 30h16c6 10 8 40 0 80H42c-8-40-6-70 0-80z" />
                                    <line x1="50" y1="110" x2="50" y2="140" />
                                    <path d="M35 140h30" />
                                    <circle cx="50" cy="18" r="4" />
                                </svg>
                            </div>
                            <div className="elan-quiz-body-label-bar">
                                <span>Apple</span>
                            </div>
                        </div>

                        {/* Option 4: Hourglass */}
                        <div 
                            className={`elan-quiz-body-card ${quizAnswers.bodyType === 'hourglass' ? 'selected' : ''}`}
                            onClick={() => handleSelect('bodyType', 'hourglass')}
                        >
                            {quizAnswers.bodyType === 'hourglass' && (
                                <div className="elan-quiz-option-badge-selected"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg></div>
                            )}
                            <div className="elan-quiz-body-image-wrapper">
                                <svg viewBox="0 0 100 150" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                                    <path d="M35 30h30c-4 25-4 55 0 80H35c4-25 4-55 0-80z" />
                                    <line x1="50" y1="110" x2="50" y2="140" />
                                    <path d="M35 140h30" />
                                    <circle cx="50" cy="18" r="4" />
                                </svg>
                            </div>
                            <div className="elan-quiz-body-label-bar">
                                <span>Hourglass</span>
                            </div>
                        </div>

                        {/* Option 5: Athletic */}
                        <div 
                            className={`elan-quiz-body-card ${quizAnswers.bodyType === 'athletic' ? 'selected' : ''}`}
                            onClick={() => handleSelect('bodyType', 'athletic')}
                        >
                            {quizAnswers.bodyType === 'athletic' && (
                                <div className="elan-quiz-option-badge-selected"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg></div>
                            )}
                            <div className="elan-quiz-body-image-wrapper">
                                <svg viewBox="0 0 100 150" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
                                    <path d="M32 30h36l-10 80H42l-10-80z" />
                                    <line x1="50" y1="110" x2="50" y2="140" />
                                    <path d="M35 140h30" />
                                    <circle cx="50" cy="18" r="4" />
                                </svg>
                            </div>
                            <div className="elan-quiz-body-label-bar">
                                <span>Athletic</span>
                            </div>
                        </div>

                    </div>
                </section>

                <footer className="elan-quiz-step-footer">
                    <button type="button" onClick={() => goToStep(3)} className="elan-quiz-step-btn-back" aria-label="Go Back">
                        <svg viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
                    </button>
                    <button type="button" onClick={() => goToStep(5)} disabled={!quizAnswers.bodyType} className="elan-quiz-step-btn-next">
                        Next <span>→</span>
                    </button>
                </footer>
            </div>
        );
    }

    // =========================================================================
    // STEP 5: WHAT ARE YOUR STYLE PREFERENCES? (4X2 COMPACT GRID)
    // =========================================================================
    if (step === 5) {
        return (
            <div className="elan-quiz-step-page animate-fade-up">
                <header className="elan-quiz-step-header">
                    <div className="elan-quiz-step-header-top">
                        <button type="button" onClick={() => goToStep(4)} className="elan-quiz-step-header-back-trigger" aria-label="Go Back">
                            <svg viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
                        </button>
                        <span className="elan-quiz-step-header-logo">Q U I Z</span>
                        <div style={{ width: '34px' }} />
                    </div>

                    <div className="elan-quiz-progress-wrapper">
                        <div className="elan-quiz-progress-track">
                            <div className="elan-quiz-progress-bar" style={{ width: '50%' }} /> {/* Step 5 of 10 = 50% */}
                        </div>
                        <span className="elan-quiz-progress-counter">5 / 10</span>
                    </div>
                </header>

                <section className="elan-quiz-step-content">
                    <h2 className="elan-quiz-title">What are your style preferences?</h2>
                    <p className="elan-quiz-desc">(Choose up to 3)</p>

                    {/* 4x2 Spaced Grid */}
                    <div className="elan-quiz-preferences-grid">
                        
                        {/* Option 1: Minimal */}
                        <div 
                            className={`elan-quiz-pref-card ${quizAnswers.stylePreferences.includes('minimal') ? 'selected' : ''}`}
                            onClick={() => handleStyleToggle('minimal')}
                        >
                            {quizAnswers.stylePreferences.includes('minimal') && (
                                <div className="elan-quiz-option-badge-selected"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg></div>
                            )}
                            <div className="elan-quiz-pref-image-wrapper">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <circle cx="12" cy="12" r="8" />
                                    <line x1="12" y1="4" x2="12" y2="20" />
                                </svg>
                            </div>
                            <div className="elan-quiz-pref-label-bar">
                                <span>Minimal</span>
                            </div>
                        </div>

                        {/* Option 2: Classic */}
                        <div 
                            className={`elan-quiz-pref-card ${quizAnswers.stylePreferences.includes('classic') ? 'selected' : ''}`}
                            onClick={() => handleStyleToggle('classic')}
                        >
                            {quizAnswers.stylePreferences.includes('classic') && (
                                <div className="elan-quiz-option-badge-selected"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg></div>
                            )}
                            <div className="elan-quiz-pref-image-wrapper">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <circle cx="12" cy="12" r="8" />
                                    <polyline points="12 6 12 12 16 14" />
                                </svg>
                            </div>
                            <div className="elan-quiz-pref-label-bar">
                                <span>Classic</span>
                            </div>
                        </div>

                        {/* Option 3: Streetwear */}
                        <div 
                            className={`elan-quiz-pref-card ${quizAnswers.stylePreferences.includes('streetwear') ? 'selected' : ''}`}
                            onClick={() => handleStyleToggle('streetwear')}
                        >
                            {quizAnswers.stylePreferences.includes('streetwear') && (
                                <div className="elan-quiz-option-badge-selected"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg></div>
                            )}
                            <div className="elan-quiz-pref-image-wrapper">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5">
                                    <path d="M12 2L2 7l10 5 10-5-10-5zM2 17l10 5 10-5M2 12l10 5 10-5" />
                                </svg>
                            </div>
                            <div className="elan-quiz-pref-label-bar">
                                <span>Streetwear</span>
                            </div>
                        </div>

                        {/* Option 4: Luxury */}
                        <div 
                            className={`elan-quiz-pref-card ${quizAnswers.stylePreferences.includes('luxury') ? 'selected' : ''}`}
                            onClick={() => handleStyleToggle('luxury')}
                        >
                            {quizAnswers.stylePreferences.includes('luxury') && (
                                <div className="elan-quiz-option-badge-selected"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg></div>
                            )}
                            <div className="elan-quiz-pref-image-wrapper">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                                    <path d="M6 3h12l4 6-10 12L2 9z" />
                                </svg>
                            </div>
                            <div className="elan-quiz-pref-label-bar">
                                <span>Luxury</span>
                            </div>
                        </div>

                        {/* Option 5: Boho */}
                        <div 
                            className={`elan-quiz-pref-card ${quizAnswers.stylePreferences.includes('boho') ? 'selected' : ''}`}
                            onClick={() => handleStyleToggle('boho')}
                        >
                            {quizAnswers.stylePreferences.includes('boho') && (
                                <div className="elan-quiz-option-badge-selected"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg></div>
                            )}
                            <div className="elan-quiz-pref-image-wrapper">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                                    <path d="M12 3a3 3 0 0 0-3 3c0 4 6 15 6 15s6-11 6-15a3 3 0 0 0-3-3z" />
                                    <circle cx="12" cy="6" r="1" />
                                </svg>
                            </div>
                            <div className="elan-quiz-pref-label-bar">
                                <span>Boho</span>
                            </div>
                        </div>

                        {/* Option 6: Formal */}
                        <div 
                            className={`elan-quiz-pref-card ${quizAnswers.stylePreferences.includes('formal') ? 'selected' : ''}`}
                            onClick={() => handleStyleToggle('formal')}
                        >
                            {quizAnswers.stylePreferences.includes('formal') && (
                                <div className="elan-quiz-option-badge-selected"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg></div>
                            )}
                            <div className="elan-quiz-pref-image-wrapper">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                                    <path d="M20 12h-4v4h4v-4zM8 12H4v4h4v-4z" />
                                    <circle cx="12" cy="14" r="2" />
                                </svg>
                            </div>
                            <div className="elan-quiz-pref-label-bar">
                                <span>Formal</span>
                            </div>
                        </div>

                        {/* Option 7: Casual */}
                        <div 
                            className={`elan-quiz-pref-card ${quizAnswers.stylePreferences.includes('casual') ? 'selected' : ''}`}
                            onClick={() => handleStyleToggle('casual')}
                        >
                            {quizAnswers.stylePreferences.includes('casual') && (
                                <div className="elan-quiz-option-badge-selected"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg></div>
                            )}
                            <div className="elan-quiz-pref-image-wrapper">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                                    <rect x="3" y="4" width="18" height="16" rx="2" ry="2" />
                                    <line x1="16" y1="2" x2="16" y2="6" />
                                    <line x1="8" y1="2" x2="8" y2="6" />
                                </svg>
                            </div>
                            <div className="elan-quiz-pref-label-bar">
                                <span>Casual</span>
                            </div>
                        </div>

                        {/* Option 8: Edgy */}
                        <div 
                            className={`elan-quiz-pref-card ${quizAnswers.stylePreferences.includes('edgy') ? 'selected' : ''}`}
                            onClick={() => handleStyleToggle('edgy')}
                        >
                            {quizAnswers.stylePreferences.includes('edgy') && (
                                <div className="elan-quiz-option-badge-selected"><svg viewBox="0 0 24 24"><polyline points="20 6 9 17 4 12" /></svg></div>
                            )}
                            <div className="elan-quiz-pref-image-wrapper">
                                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5">
                                    <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2" />
                                </svg>
                            </div>
                            <div className="elan-quiz-pref-label-bar">
                                <span>Edgy</span>
                            </div>
                        </div>

                    </div>
                </section>

                <footer className="elan-quiz-step-footer">
                    <button type="button" onClick={() => goToStep(4)} className="elan-quiz-step-btn-back" aria-label="Go Back">
                        <svg viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
                    </button>
                    <button 
                        type="button" 
                        onClick={() => goToStep(6)} 
                        disabled={!quizAnswers.stylePreferences || quizAnswers.stylePreferences.length === 0} 
                        className="elan-quiz-step-btn-next"
                    >
                        Next <span>→</span>
                    </button>
                </footer>
            </div>
        );
    }

    // Step 6+ Placeholder
    return (
        <div className="elan-quiz-step-page animate-fade-up">
            <header className="elan-quiz-step-header">
                <div className="elan-quiz-step-header-top">
                    <button type="button" onClick={() => goToStep(step - 1)} className="elan-quiz-step-header-back-trigger" aria-label="Go Back">
                        <svg viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
                    </button>
                    <span className="elan-quiz-step-header-logo">Q U I Z</span>
                    <div style={{ width: '34px' }} />
                </div>
                <div className="elan-quiz-progress-wrapper">
                    <div className="elan-quiz-progress-track">
                        <div className="elan-quiz-progress-bar" style={{ width: `${(step / 10) * 100}%` }} />
                    </div>
                    <span className="elan-quiz-progress-counter">{step} / 10</span>
                </div>
            </header>

            <section className="elan-quiz-step-content" style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '50vh' }}>
                <h2 className="elan-quiz-question-title" style={{ marginBottom: '16px' }}>Step {step} Questionnaire</h2>
                <p className="elan-quiz-desc">Ready for Step {step} question definitions.</p>
            </section>

            <footer className="elan-quiz-step-footer">
                <button type="button" onClick={() => goToStep(step - 1)} className="elan-quiz-step-btn-back" aria-label="Go Back">
                    <svg viewBox="0 0 24 24"><line x1="19" y1="12" x2="5" y2="12" /><polyline points="12 19 5 12 12 5" /></svg>
                </button>
                <button type="button" onClick={() => goToStep(step + 1)} className="elan-quiz-step-btn-next">
                    Next <span>→</span>
                </button>
            </footer>
        </div>
    );
};

export default Quiz;