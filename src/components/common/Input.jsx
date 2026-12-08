import React from 'react';

const Input = ({
  label,
  error,
  icon: Icon,
  type = 'text',
  placeholder = '',
  value,
  onChange,
  disabled = false,
  required = false,
  className = '',
  ...props
}) => {
  return (
    <div className={`w-full flex flex-col gap-1.5 ${className}`}>
      {/* Label */}
      {label && (
        <label className="text-xs font-medium text-brand-muted flex items-center justify-between">
          <span>
            {label} {required && <span className="text-brand-orange">*</span>}
          </span>
        </label>
      )}

      {/* Input Box with Icon */}
      <div className="relative flex items-center">
        {Icon && (
          <div className="absolute left-3.5 text-brand-muted pointer-events-none">
            <Icon className="w-4 h-4" />
          </div>
        )}
        <input
          type={type}
          value={value}
          onChange={onChange}
          disabled={disabled}
          placeholder={placeholder}
          className={`w-full bg-brand-surface text-brand-text placeholder-brand-muted text-sm rounded-xl py-2.5 transition-colors duration-200 border 
            ${Icon ? 'pl-10 pr-4' : 'px-4'}
            ${error ? 'border-brand-error focus:ring-1 focus:ring-brand-error' : 'border-neutral-800 focus:border-brand-orange focus:ring-1 focus:ring-brand-orange'}
            disabled:opacity-50 disabled:cursor-not-allowed outline-none`}
          {...props}
        />
      </div>

      {/* Error Message */}
      {error && (
        <span className="text-xs text-brand-error mt-0.5">{error}</span>
      )}
    </div>
  );
};

export default Input;