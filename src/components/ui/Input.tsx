import React from 'react';

interface InputProps extends React.InputHTMLAttributes<HTMLInputElement> {
    label?: string;
    error?: string;
}

export const Input = React.forwardRef<HTMLInputElement, InputProps>(
    ({ label, error, className = '', ...props }, ref) => {
        return (
            <div className="w-full">
                {label && (
                    <label className="block text-sm font-medium text-text-secondary mb-1">
                        {label}
                    </label>
                )}
                <input
                    ref={ref}
                    className={`
            w-full bg-bg-elevated/30 backdrop-blur-md border border-border-subtle rounded-lg px-4 py-3
            text-text-primary placeholder-text-muted transition-all duration-300
            focus:border-accent-gold focus:ring-1 focus:ring-accent-gold/50 focus:shadow-[0_0_15px_rgba(201,162,39,0.15)] outline-none
            disabled:opacity-50 disabled:cursor-not-allowed
            ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/50' : ''}
            ${className}
          `}
                    {...props}
                />
                {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
            </div>
        );
    }
);
Input.displayName = 'Input';

interface TextAreaProps extends React.TextareaHTMLAttributes<HTMLTextAreaElement> {
    label?: string;
    error?: string;
}

export const TextArea = React.forwardRef<HTMLTextAreaElement, TextAreaProps>(
    ({ label, error, className = '', ...props }, ref) => {
        return (
            <div className="w-full">
                {label && (
                    <label className="block text-sm font-medium text-text-secondary mb-1">
                        {label}
                    </label>
                )}
                <textarea
                    ref={ref}
                    className={`
            w-full bg-bg-elevated/30 backdrop-blur-md border border-border-subtle rounded-lg px-4 py-3
            text-text-primary placeholder-text-muted transition-all duration-300
            focus:border-accent-gold focus:ring-1 focus:ring-accent-gold/50 focus:shadow-[0_0_15px_rgba(201,162,39,0.15)] outline-none
            disabled:opacity-50 disabled:cursor-not-allowed resize-none
            ${error ? 'border-red-500 focus:border-red-500 focus:ring-red-500/50' : ''}
            ${className}
          `}
                    {...props}
                />
                {error && <p className="mt-1 text-sm text-red-500">{error}</p>}
            </div>
        );
    }
);
TextArea.displayName = 'TextArea';
