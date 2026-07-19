import React from 'react';
import './Input.css';

const Input = ({
    type = 'text',
    label,
    placeholder,
    name,
    value,
    onChange,
    error,
    required = false,
    disabled = false,
    leftIcon,
    rightIcon,
    ...rest
}) => {
    return (
        <div className="elan-input-group">
            {label && (
                <label htmlFor={name} className="elan-input-label">
                    {label} {required && <span className="elan-input-label-required">*</span>}
                </label>
            )}
            <div className="elan-input-wrapper">
                {leftIcon && (
                    <div className="elan-input-icon-left">
                        {leftIcon}
                    </div>
                )}
                
                <input
                    type={type}
                    id={name}
                    name={name}
                    value={value}
                    onChange={onChange}
                    placeholder={placeholder}
                    required={required}
                    disabled={disabled}
                    className={`elan-input-field ${error ? 'elan-input-error' : ''} ${
                        leftIcon ? 'has-left-icon' : 'no-left-icon'
                    } ${rightIcon ? 'has-right-icon' : 'no-right-icon'}`}
                    {...rest}
                />

                {rightIcon && (
                    <div className="elan-input-icon-right">
                        {rightIcon}
                    </div>
                )}
            </div>
            {error && (
                <span className="elan-input-error-text">
                    {error}
                </span>
            )}
        </div>
    );
};

export default Input;