import React from 'react';

const Card = ({
  children,
  className = '',
  onClick,
  hoverable = false,
  ...props
}) => {
  return (
    <div
      onClick={onClick}
      className={`bg-brand-card border border-neutral-800/80 rounded-2xl p-4 transition-all duration-200 
        ${hoverable ? 'hover:border-neutral-700 hover:shadow-lg hover:shadow-black/50 cursor-pointer active:scale-[0.99]' : ''} 
        ${className}`}
      {...props}
    >
      {children}
    </div>
  );
};

export default Card;