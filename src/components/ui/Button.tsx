import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends HTMLMotionProps<"button"> {
    variant?: 'primary' | 'secondary' | 'ghost' | 'mystic';
    isLoading?: boolean;
    icon?: React.ReactNode;
    children?: React.ReactNode;
    className?: string; // Explicitly adding, though HTMLMotionProps should have it
}

export const Button = React.forwardRef<HTMLButtonElement, ButtonProps>(
    ({ className = '', variant = 'primary', isLoading, icon, children, ...props }, ref) => {

        const baseStyles = "inline-flex items-center justify-center px-6 py-3 rounded-lg font-medium transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed";

        const variants = {
            primary: "group relative bg-accent-gold text-bg-primary font-semibold shadow-[0_0_20px_rgba(201,162,39,0.3)] hover:shadow-[0_0_30px_rgba(201,162,39,0.5)] hover:bg-accent-gold-dim border border-accent-gold/50",
            secondary: "bg-bg-elevated/50 backdrop-blur-sm text-text-primary border border-border-subtle hover:border-accent-gold/50 hover:bg-bg-elevated hover:shadow-[0_0_20px_rgba(201,162,39,0.1)]",
            ghost: "bg-transparent text-text-secondary hover:text-text-primary hover:bg-white/5",
            mystic: "bg-gradient-mystic text-text-primary border border-accent-purple/30 shadow-[0_0_20px_rgba(107,76,154,0.3)] hover:shadow-[0_0_30px_rgba(107,76,154,0.5)] hover:border-accent-purple/50"
        };

        return (
            <motion.button
                ref={ref}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className={`${baseStyles} ${variants[variant]} ${className}`}
                disabled={isLoading || props.disabled}
                {...props}
            >
                {isLoading ? (
                    <span className="w-5 h-5 border-2 border-current border-t-transparent rounded-full animate-spin mr-2" />
                ) : icon ? (
                    <span className="mr-2">{icon as React.ReactNode}</span>
                ) : null}
                <span className="relative z-10 flex items-center gap-2">{children}</span>
                {variant === 'primary' && (
                    <div className="absolute inset-0 rounded-lg bg-accent-gold/20 blur-md opacity-0 transition-opacity duration-300 group-hover:opacity-100" />
                )}
            </motion.button>
        );
    }
);

Button.displayName = 'Button';
