"use client";

import React, { ButtonHTMLAttributes } from 'react';

interface ButtonProps extends ButtonHTMLAttributes<HTMLButtonElement> {
  variant?: 'primary' | 'danger' | 'secondary';
  size?: 'md' | 'lg';
}

export function Button({ 
  children, 
  variant = 'primary', 
  size = 'md', 
  className = '', 
  ...props 
}: ButtonProps) {
  const baseClasses = 'inline-flex items-center justify-center font-bold rounded-lg transition-transform transition-colors outline-none focus:ring-2 disabled:opacity-50 disabled:cursor-not-allowed';
  
  const variants = {
    primary: 'bg-[var(--accent)] text-[var(--bg-app)] hover:bg-[var(--accent-hover)] focus:ring-[var(--accent)]',
    danger: 'bg-[var(--danger)] text-white hover:opacity-90 focus:ring-[var(--danger)]',
    secondary: 'bg-[var(--bg-surface)] text-[var(--text-primary)] border border-gray-600 hover:bg-gray-800 focus:ring-gray-600'
  };
  
  const sizes = {
    md: 'px-6 py-3 text-lg shadow-sm',
    lg: 'px-8 py-4 text-xl shadow-md uppercase tracking-wider'
  };

  const classes = `${baseClasses} ${variants[variant]} ${sizes[size]} ${className}`;

  return (
    <button className={classes} {...props}>
      {children}
    </button>
  );
}
