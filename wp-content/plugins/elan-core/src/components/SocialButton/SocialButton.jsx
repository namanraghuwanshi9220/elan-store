import React from 'react';
import './SocialButton.css';

const SocialButton = ({ icon, children, onClick, disabled = false }) => {
    return (
        <button
            type="button"
            onClick={onClick}
            disabled={disabled}
            className="elan-social-btn"
        >
            {icon && <span className="elan-social-btn-icon">{icon}</span>}
            {children}
        </button>
    );
};

export default SocialButton;