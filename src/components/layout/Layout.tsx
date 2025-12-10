
import React, { useEffect, useRef } from 'react';
import { Toaster } from 'react-hot-toast';
import { NavLink, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const location = useLocation();

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = window.innerWidth;
        let height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;

        const stars = Array.from({ length: 100 }).map(() => ({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 1.5,
            speed: Math.random() * 0.1 + 0.02,
            opacity: Math.random() * 0.5 + 0.1
        }));

        let animationId: number;

        const render = () => {
            ctx.clearRect(0, 0, width, height);

            ctx.fillStyle = "#ffffff";
            stars.forEach(star => {
                ctx.globalAlpha = star.opacity;
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
                ctx.fill();
                star.y -= star.speed;
                if (star.y < 0) star.y = height;
            });

            animationId = requestAnimationFrame(render);
        };

        render();

        const handleResize = () => {
            width = window.innerWidth;
            height = window.innerHeight;
            canvas.width = width;
            canvas.height = height;
        };

        window.addEventListener('resize', handleResize);
        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener('resize', handleResize);
        };
    }, []);

    return (
        <div className="relative w-screen h-screen overflow-hidden bg-[#050508] text-text-primary font-serif cursor-default select-none">
            {/* Immersive Background */}
            <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-30 pointer-events-none" />
            <div className="absolute inset-0 z-0 bg-gradient-radial from-transparent via-[#0a0a0f]/80 to-[#000000] pointer-events-none" />
            <div className="absolute top-[-20%] left-[20%] w-[60%] h-[60%] bg-accent-purple/5 blur-[150px] rounded-full animate-float pointer-events-none" />

            {/* Main Content Area */}
            <main className="relative z-10 w-full h-full flex flex-col">
                <header className="absolute top-0 left-0 w-full p-8 flex justify-between items-start pointer-events-none z-50">
                    <div className="pointer-events-auto">
                        <NavLink to="/" className="group flex items-center gap-3">
                            <div className="w-10 h-10 rounded-full bg-accent-gold/10 flex items-center justify-center border border-accent-gold/20 group-hover:border-accent-gold/50 transition-colors">
                                <span className="text-accent-gold">✦</span>
                            </div>
                            <span className="text-accent-gold/70 group-hover:text-accent-gold transition-colors text-xs tracking-[0.2em] font-semibold uppercase">
                                The Grimoire
                            </span>
                        </NavLink>
                    </div>

                    <nav className="pointer-events-auto flex items-center gap-8">
                        {[
                            { path: '/history', label: 'History', icon: '⏳' },
                            { path: '/journal', label: 'Journal', icon: '📖' },
                            { path: '/settings', label: 'Settings', icon: '⚙️' }
                        ].map(link => (
                            <NavLink
                                key={link.path}
                                to={link.path}
                                className={({ isActive }) => `
                                    flex flex-col items-center gap-1 group transition-colors
                                    ${isActive ? 'text-accent-gold' : 'text-text-muted hover:text-text-primary'}
                                `}
                            >
                                <span className="text-xl group-hover:scale-110 transition-transform duration-300">{link.icon}</span>
                                <span className="text-[10px] tracking-widest uppercase opacity-0 group-hover:opacity-100 transition-opacity absolute top-full mt-2">
                                    {link.label}
                                </span>
                            </NavLink>
                        ))}
                    </nav>
                </header>

                <div className="flex-1 w-full h-full relative overflow-hidden">
                    <AnimatePresence mode="wait">
                        <motion.div
                            key={location.pathname}
                            initial={{ opacity: 0, scale: 0.95, filter: 'blur(10px)' }}
                            animate={{ opacity: 1, scale: 1, filter: 'blur(0px)' }}
                            exit={{ opacity: 0, scale: 1.05, filter: 'blur(20px)' }}
                            transition={{ duration: 0.5, ease: "circOut" }}
                            className="w-full h-full flex items-center justify-center p-8"
                        >
                            {children}
                        </motion.div>
                    </AnimatePresence>
                </div>
            </main>

            <Toaster position="bottom-center" toastOptions={{
                style: {
                    background: 'rgba(20, 20, 28, 0.9)',
                    backdropFilter: 'blur(10px)',
                    color: '#e8e6e3',
                    border: '1px solid rgba(201, 162, 39, 0.3)',
                    fontFamily: '"Cormorant Garamond", serif',
                }
            }} />
        </div>
    );
};
