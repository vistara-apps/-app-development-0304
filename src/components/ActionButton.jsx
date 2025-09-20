import React from 'react';

const ActionButton = ({ 
  children, 
  variant = 'primary', 
  onClick, 
  disabled = false, 
  className = '',
  ...props 
}) => {
  const getVariantClasses = () => {
    switch (variant) {
      case 'primary':
        return 'bg-primary text-white hover:bg-primary/90 focus:ring-primary/50';
      case 'secondary':
        return 'bg-gray-100 text-gray-700 hover:bg-gray-200 focus:ring-gray-300';
      case 'destructive':
        return 'bg-red-500 text-white hover:bg-red-600 focus:ring-red-300';
      default:
        return 'bg-primary text-white hover:bg-primary/90 focus:ring-primary/50';
    }
  };

  return (
    <button
      onClick={onClick}
      disabled={disabled}
      className={`
        px-4 py-2 rounded-md font-medium transition-all duration-150
        focus:outline-none focus:ring-2 focus:ring-offset-2
        disabled:opacity-50 disabled:cursor-not-allowed
        ${getVariantClasses()}
        ${className}
      `}
      {...props}
    >
      {children}
    </button>
  );
};

export default ActionButton;