import React, { useEffect, useRef } from 'react';
import { Toaster } from 'react-hot-toast';
import { NavLink } from 'react-router-dom';

export const GameLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
    // Basic "Starfield" or particle system
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;
        const ctx = canvas.getContext('2d');
        if (!ctx) return;

        let width = window.innerWidth;
        let height = window.innerHeight;
        canvas.width = width;
        canvas.height = height;

        const stars = Array.from({ length: 150 }).map(() => ({
            x: Math.random() * width,
            y: Math.random() * height,
            size: Math.random() * 2,
            speed: Math.random() * 0.2 + 0.05,
            opacity: Math.random()
        }));

        let animationId: number;

        const render = () => {
            ctx.clearRect(0, 0, width, height);

            // Draw Stars
            ctx.fillStyle = "#ffffff";
            stars.forEach(star => {
                ctx.globalAlpha = star.opacity;
                ctx.beginPath();
                ctx.arc(star.x, star.y, star.size, 0, Math.PI * 2);
                ctx.fill();

                // Move
                star.y -= star.speed;
                if (star.y < 0) star.y = height;
            });

            // Subtle nebulas (static for now, could animate)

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
            <canvas ref={canvasRef} className="absolute inset-0 z-0 opacity-40 pointer-events-none" />

            <div className="absolute inset-0 z-0 bg-gradient-radial from-transparent via-[#0a0a0f]/80 to-[#000000] pointer-events-none" />

            {/* Ambient light glow */}
            <div className="absolute top-[-20%] left-[20%] w-[60%] h-[60%] bg-accent-purple/5 blur-[150px] rounded-full animate-float pointer-events-none" />

            {/* Main Content Area - Fixed Viewport */}
            <main className="relative z-10 w-full h-full flex flex-col">
                {/* Minimal "Game Hud" Header */}
                <header className="absolute top-0 left-0 w-full p-6 flex justify-between items-start pointer-events-none z-50">
                    <div className="pointer-events-auto">
                        {/* Pause/Menu Button */}
                        <NavLink to="/" className="text-accent-gold/50 hover:text-accent-gold transition-colors text-xs tracking-[0.3em] font-semibold uppercase opacity-70 hover:opacity-100 flex items-center gap-2">
                            <span>✦</span> The Grimoire
                        </NavLink>
                    </div>

                    {/* Right Side Icons (Settings, Sound?) */}
                    <div className="pointer-events-auto flex gap-6">
                        <NavLink to="/history" className="text-text-muted hover:text-accent-gold transition-colors">
                            <span className="sr-only">History</span>
                            ⏳
                        </NavLink>
                        <NavLink to="/journal" className="text-text-muted hover:text-accent-gold transition-colors">
                            <span className="sr-only">Journal</span>
                            📖
                        </NavLink>
                    </div>
                </header>

                {/* Content Container - Centered and confined */}
                <div className="flex-1 flex items-center justify-center p-8 overflow-hidden relative">
                    {children}
                </div>
            </main>

            <Toaster position="bottom-center" toastOptions={{
                style: {
                    background: 'rgba(20, 20, 28, 0.9)',
                    backdropFilter: 'blur(10px)',
                    color: '#e8e6e3',
                    border: '1px solid rgba(201, 162, 39, 0.3)',
                    fontFamily: '"Cormorant Garamond", serif',
                    padding: '16px 24px',
                }
            }} />
        </div>
    );
};
