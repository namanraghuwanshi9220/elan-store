import React from 'react';

const Button = ({
    children,
    type = 'button',
    onClick,
    loading = false,
    disabled = false,
    variant = 'primary', // 'primary' | 'secondary'
    className = '',
    ...rest
}) => {
    const baseStyle = "relative flex items-center justify-center w-full h-[58px] px-10 text-sm font-semibold tracking-widest uppercase transition-all duration-300 rounded-sm overflow-hidden border";
    
    const variants = {
        primary: "bg-elan-noir text-elan-white border-elan-noir hover:bg-elan-charcoal hover:border-elan-charcoal disabled:bg-elan-muted disabled:border-elan-muted",
        secondary: "bg-transparent text-elan-noir border-elan-border-light hover:border-elan-noir disabled:border-elan-border-light disabled:text-elan-muted"
    };

    return (
        <button
            type={type}
            onClick={onClick}
            disabled={disabled || loading}
            className={`${baseStyle} ${variants[variant]} ${className} elan-hover-scale`}
            {...rest}
        >
            {loading ? (
                <div className="flex items-center gap-3">
                    <svg className="animate-spin h-5 w-5 text-current" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                    </svg>
                    <span>Processing</span>
                </div>
            ) : (
                children
            )}
        </button>
    );
};

export default Button;