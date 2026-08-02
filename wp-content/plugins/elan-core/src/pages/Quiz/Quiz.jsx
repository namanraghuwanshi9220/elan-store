import React from 'react';
import './Quiz.css';

const Quiz = () => {
    
    const handleQuizRedirect = () => {
        // Redirect to step-1 of the styling questionnaire engine
        window.location.href = '#/step-1';
    };

    return (
        <div className="elan-quiz-layout animate-fade-up">
            
            {/* Left Column: Cover Image Side */}
            <div className="elan-quiz-hero-side">
                {/* Top Section Logo */}
                <div className="elan-quiz-hero-top">
                    <h3>É L Â N</h3>
                    <span className="brand-subtag">Luxury Curation</span>
                    <div className="hero-divider-line" />
                </div>
            </div>

            {/* Right Column: Interactive Entry Information */}
            <div className="elan-quiz-info-side">
                <h1 className="elan-quiz-title">Discover<br />Your Personal Style</h1>
                
                <p className="elan-quiz-desc">
                    Takes only 2 Minutes
                </p>

                {/* Checklist Props */}
                <div className="elan-quiz-props-list">
                    
                    {/* Prop 1 */}
                    <div className="elan-quiz-prop-item">
                        <div className="elan-quiz-prop-icon">
                            <svg viewBox="0 0 24 24">
                                <circle cx="12" cy="7" r="4" />
                                <path d="M5.5 21c0-4 3.5-7 6.5-7s6.5 3 6.5 7" />
                            </svg>
                        </div>
                        <div className="elan-quiz-prop-text">
                            <h4>AI + Human Stylist Expertise</h4>
                        </div>
                    </div>

                    {/* Prop 2 */}
                    <div className="elan-quiz-prop-item">
                        <div className="elan-quiz-prop-icon">
                            <svg viewBox="0 0 24 24">
                                <rect x="3" y="4" width="18" height="16" rx="2" ry="2" />
                                <line x1="16" y1="2" x2="16" y2="6" />
                                <line x1="8" y1="2" x2="8" y2="6" />
                                <line x1="3" y1="10" x2="21" y2="10" />
                            </svg>
                        </div>
                        <div className="elan-quiz-prop-text">
                            <h4>2000+ Luxury &amp; Global Brands</h4>
                        </div>
                    </div>

                    {/* Prop 3 */}
                    <div className="elan-quiz-prop-item">
                        <div className="elan-quiz-prop-icon">
                            <svg viewBox="0 0 24 24">
                                <path d="M15 3H9L7.5 5.5H4v4h2v11.5h12V9.5h2v-4h-3.5L15 3z" />
                            </svg>
                        </div>
                        <div className="elan-quiz-prop-text">
                            <h4>Personalized Picks Just For You</h4>
                        </div>
                    </div>

                </div>

                {/* Call To Action Buttons */}
                <div className="elan-quiz-btn-container">
                    <button 
                        type="button" 
                        onClick={handleQuizRedirect} 
                        className="elan-quiz-btn"
                    >
                        Start My Style Quiz <span>→</span>
                    </button>
                    <span className="elan-quiz-timer-footnote">
                        No commitment. Just better style.
                    </span>
                </div>
            </div>

            {/* Floating Value Props Footer Bar */}
            <div className="elan-quiz-floating-footer">
                
                {/* Foot Item 1 */}
                <div className="elan-quiz-foot-item">
                    <div className="elan-quiz-foot-icon">
                        <svg viewBox="0 0 24 24">
                            <circle cx="12" cy="7" r="4" />
                            <path d="M5.5 21c0-4 3.5-7 6.5-7s6.5 3 6.5 7" />
                        </svg>
                    </div>
                    <div className="elan-quiz-foot-text">
                        <h5>Curated for You</h5>
                        <p>Handpicked by expert stylists</p>
                    </div>
                </div>

                {/* Foot Item 2 */}
                <div className="elan-quiz-foot-item">
                    <div className="elan-quiz-foot-icon">
                        <svg viewBox="0 0 24 24">
                            <path d="M6 3h12l4 6-10 12L2 9z" />
                        </svg>
                    </div>
                    <div className="elan-quiz-foot-text">
                        <h5>Premium Brands</h5>
                        <p>Access 2000+ luxury brands</p>
                    </div>
                </div>

                {/* Foot Item 3 */}
                <div className="elan-quiz-foot-item">
                    <div className="elan-quiz-foot-icon">
                        <svg viewBox="0 0 24 24">
                            <path d="M6 3h12l4 6-10 12L2 9z" />
                        </svg>
                    </div>
                    <div className="elan-quiz-foot-text">
                        <h5>Exclusive Perks</h5>
                        <p>Members enjoy special offers</p>
                    </div>
                </div>

            </div>

        </div>
    );
};

export default Quiz;