import React from 'react';

const Badge = ({
  children,
  variant = 'default', // 'default' | 'success' | 'warning' | 'danger' | 'orange'
  size = 'md',         // 'sm' | 'md'
  className = '',
}) => {
  const variants = {
    default: 'bg-brand-surface text-brand-muted border-neutral-700',
    success: 'bg-brand-success/10 text-brand-success border-brand-success/30',
    warning: 'bg-yellow-500/10 text-yellow-500 border-yellow-500/30',
    danger: 'bg-brand-error/10 text-brand-error border-brand-error/30',
    orange: 'bg-brand-orange/10 text-brand-orange border-brand-orange/30',
  };

  const sizes = {
    sm: 'text-[10px] px-2 py-0.5',
    md: 'text-xs px-2.5 py-1',
  };

  return (
    <span
      className={`inline-flex items-center justify-center font-medium rounded-full border ${variants[variant] || variants.default} ${sizes[size] || sizes.md} ${className}`}
    >
      {children}
    </span>
  );
};

export default Badge;