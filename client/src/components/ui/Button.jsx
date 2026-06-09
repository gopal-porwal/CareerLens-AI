import React from 'react';
import { Loader2 } from 'lucide-react';

const Button = ({ children, variant = 'primary', isLoading = false, className = '', ...props }) => {
  const baseStyle = "relative flex justify-center items-center px-5 py-2.5 rounded-xl font-medium transition-all duration-300 active:scale-[0.98] disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100 disabled:hover:translate-y-0 focus:outline-none focus:ring-2 focus:ring-offset-2 overflow-hidden group";
  
  const variants = {
    primary: "bg-primary-600 text-white shadow-sm hover:shadow-glow hover:-translate-y-0.5 hover:bg-primary-700 focus:ring-primary-500",
    secondary: "bg-white text-slate-700 border border-slate-200 shadow-sm hover:bg-slate-50 hover:border-slate-300 hover:-translate-y-0.5 focus:ring-slate-200",
    ghost: "bg-transparent text-slate-600 hover:bg-slate-100 hover:text-slate-900 focus:ring-slate-200",
    danger: "bg-red-600 text-white shadow-sm hover:bg-red-700 hover:-translate-y-0.5 hover:shadow-lg focus:ring-red-500"
  };

  return (
    <button 
      className={`${baseStyle} ${variants[variant]} ${className}`}
      disabled={isLoading || props.disabled}
      {...props}
    >
      {/* Shine effect on hover for primary variant */}
      {variant === 'primary' && !isLoading && !props.disabled && (
        <div className="absolute inset-0 -translate-x-full group-hover:animate-[shimmer_1.5s_infinite] bg-gradient-to-r from-transparent via-white/20 to-transparent skew-x-12"></div>
      )}
      
      <div className="flex items-center gap-2 relative z-10">
        {isLoading && <Loader2 className="w-4 h-4 animate-spin" />}
        {children}
      </div>
    </button>
  );
};

export default Button;
