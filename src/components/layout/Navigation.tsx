import React from 'react';
import { NavLink } from 'react-router-dom';
import { motion } from 'framer-motion';

export const Navigation = () => {
    const [isMobileMenuOpen, setIsMobileMenuOpen] = React.useState(false);
    const links = [
        { to: '/', label: 'Sanctuary' },
        { to: '/reading', label: 'Reading' },
        { to: '/journal', label: 'Journal' },
        { to: '/history', label: 'Grimoire' },
        { to: '/settings', label: 'Settings' }
    ];

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-bg-primary/60 backdrop-blur-xl border-b border-border-subtle h-16 transition-all duration-300">
            <div className="max-w-7xl mx-auto px-6 h-full flex items-center justify-between">
                <div className="text-2xl font-serif text-accent-gold tracking-wider font-bold drop-shadow-[0_0_10px_rgba(201,162,39,0.3)]">
                    MYSTIC MIRROR
                </div>

                {/* Desktop Navigation */}
                <div className="hidden md:flex gap-8">
                    {links.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            className={({ isActive }) => `
                relative px-2 py-1 text-sm tracking-wide transition-colors
                ${isActive ? 'text-accent-gold font-medium' : 'text-text-secondary hover:text-text-primary'}
              `}
                        >
                            {({ isActive }) => (
                                <>
                                    {link.label}
                                    {isActive && (
                                        <motion.div
                                            layoutId="navbar-indicator"
                                            className="absolute -bottom-5 left-0 right-0 h-0.5 bg-accent-gold shadow-[0_0_10px_var(--accent-gold)]"
                                        />
                                    )}
                                </>
                            )}
                        </NavLink>
                    ))}
                </div>

                {/* Mobile Menu Button */}
                <button
                    className="md:hidden p-2 text-text-secondary hover:text-accent-gold"
                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                >
                    <div className="w-6 flex flex-col gap-1.5">
                        <span className={`block w-full h-0.5 bg-current transition-transform ${isMobileMenuOpen ? 'rotate-45 translate-y-2' : ''}`} />
                        <span className={`block w-full h-0.5 bg-current transition-opacity ${isMobileMenuOpen ? 'opacity-0' : ''}`} />
                        <span className={`block w-full h-0.5 bg-current transition-transform ${isMobileMenuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
                    </div>
                </button>
            </div>

            {/* Mobile Menu Grid */}
            <motion.div
                initial={false}
                animate={{ height: isMobileMenuOpen ? 'auto' : 0, opacity: isMobileMenuOpen ? 1 : 0 }}
                className="md:hidden overflow-hidden bg-bg-elevated/95 backdrop-blur-xl border-b border-border-subtle"
            >
                <div className="p-6 flex flex-col gap-4">
                    {links.map((link) => (
                        <NavLink
                            key={link.to}
                            to={link.to}
                            onClick={() => setIsMobileMenuOpen(false)}
                            className={({ isActive }) => `
                text-lg font-serif tracking-wide
                ${isActive ? 'text-accent-gold' : 'text-text-secondary'}
              `}
                        >
                            {link.label}
                        </NavLink>
                    ))}
                </div>
            </motion.div>
        </nav>
    );
};
