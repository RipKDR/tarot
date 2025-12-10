import { motion, useAnimation, type PanInfo } from 'framer-motion';
import { useState } from 'react';

interface DraggableCardProps {
    cardId: number | string;
    onDrop: (id: number | string) => void;
    isRevealed?: boolean;
    disabled?: boolean;
}

export const DraggableCard = ({ cardId, onDrop, isRevealed = false, disabled = false }: DraggableCardProps) => {
    const controls = useAnimation();
    const [isDragging, setIsDragging] = useState(false);

    const handleDragEnd = (_: unknown, info: PanInfo) => {
        setIsDragging(false);
        // If dropped far enough, trigger drop.
        if (Math.abs(info.offset.y) > 100 || Math.abs(info.offset.x) > 100) {
            onDrop(cardId);
        } else {
            controls.start({ x: 0, y: 0 });
        }
    };

    return (
        <motion.div
            drag={!disabled && !isRevealed}
            dragConstraints={{ left: 0, right: 0, top: 0, bottom: 0 }}
            dragElastic={0.2}
            onDragStart={() => setIsDragging(true)}
            onDragEnd={handleDragEnd}
            animate={controls}
            whileHover={{ scale: 1.05, y: -5, zIndex: 50 }}
            whileDrag={{ scale: 1.1, zIndex: 100, cursor: 'grabbing', rotate: 5 }}
            className={`w-[120px] h-[200px] cursor-grab relative ${disabled ? 'opacity-50 cursor-not-allowed' : ''}`}
        >
            {/* High-Fidelity Card Back (Geometric) */}
            <div className={`
                absolute inset-0 rounded-2xl overflow-hidden
                bg-[#1a1a24] border-2 border-accent-gold/40 shadow-xl
                flex items-center justify-center
                transition-all duration-500
                ${isDragging ? 'shadow-[0_0_30px_rgba(201,162,39,0.5)] border-accent-gold' : ''}
            `}>
                {/* Pattern Background */}
                <div className="absolute inset-0 opacity-30"
                    style={{
                        backgroundImage: `radial-gradient(circle at 50% 50%, #c9a227 1px, transparent 1px)`,
                        backgroundSize: '16px 16px'
                    }}
                />

                {/* Inner Frame */}
                <div className="absolute inset-1.5 border border-accent-gold/30 rounded-xl flex items-center justify-center">
                    {/* Central Sigil */}
                    <div className="w-16 h-16 border border-accent-gold/20 rotate-45 flex items-center justify-center animate-pulse-slow">
                        <div className="w-10 h-10 border border-accent-gold/10 rotate-45" />
                    </div>
                </div>

                {/* Mystic Gradient Overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-bg-primary via-transparent to-transparent opacity-60" />
            </div>

        </motion.div>
    );
};
