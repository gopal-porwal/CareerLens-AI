import React, { forwardRef } from 'react';

const Input = forwardRef(({ label, error, className = '', ...props }, ref) => {
  return (
    <div className="flex flex-col w-full mb-5">
      {label && (
        <label className="mb-2 text-sm font-semibold text-slate-700 tracking-wide">
          {label}
        </label>
      )}
      <div className="relative">
        <input
          ref={ref}
          className={`w-full px-4 py-3 rounded-xl border bg-slate-50/50 text-slate-900 placeholder:text-slate-400 transition-all duration-200 focus:outline-none focus:bg-white focus:ring-4 ${
            error 
              ? 'border-red-300 focus:ring-red-500/20 focus:border-red-500' 
              : 'border-slate-200 focus:ring-primary-500/20 focus:border-primary-500 hover:border-slate-300'
          } ${className}`}
          {...props}
        />
      </div>
      {error && <span className="mt-1.5 text-sm font-medium text-red-500 flex items-center gap-1">
        <svg className="w-4 h-4" viewBox="0 0 20 20" fill="currentColor"><path fillRule="evenodd" d="M18 10a8 8 0 11-16 0 8 8 0 0116 0zm-7 4a1 1 0 11-2 0 1 1 0 012 0zm-1-9a1 1 0 00-1 1v4a1 1 0 102 0V6a1 1 0 00-1-1z" clipRule="evenodd" /></svg>
        {error}
      </span>}
    </div>
  );
});

Input.displayName = 'Input';

export default Input;
