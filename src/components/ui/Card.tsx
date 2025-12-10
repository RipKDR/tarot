import React from 'react';
import { motion, type HTMLMotionProps } from 'framer-motion';

interface CardProps extends HTMLMotionProps<"div"> {
    children: React.ReactNode;
    className?: string;
    hoverEffect?: boolean;
}

export const Card = React.forwardRef<HTMLDivElement, CardProps>(
    ({ children, className = '', hoverEffect = false, ...props }, ref) => {
        return (
            <motion.div
                ref={ref}
                className={`
                    relative overflow-hidden
                    bg-bg-card/30 backdrop-blur-xl 
                    border border-white/5 rounded-[2rem]
                    p-8 
                    transition-all duration-500
                    ${hoverEffect ? 'hover:border-accent-gold/20 hover:bg-bg-card/50 hover:shadow-[0_0_40px_rgba(201,162,39,0.1)] group' : ''}
                    ${className}
                `}
                {...props}
            >
                {/* Organic Glass Shine */}
                <div className="absolute top-0 left-0 w-full h-1/2 bg-gradient-to-b from-white/5 to-transparent pointer-events-none" />

                {hoverEffect && (
                    <div className="absolute inset-0 bg-gradient-to-br from-accent-gold/5 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none" />
                )}

                <div className="relative z-10 text-pretty">
                    {children}
                </div>
            </motion.div>
        );
    }
);

Card.displayName = 'Card';
